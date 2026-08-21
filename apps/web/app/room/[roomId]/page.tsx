'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import YouTube, { YouTubeProps } from 'react-youtube';
import { io, Socket } from 'socket.io-client';
import Link from 'next/link';
import { Send, Copy, Check, ArrowLeft, Radio, Play, Pause, RotateCcw } from 'lucide-react';

export interface SyncActionPayload {
  action: 'PLAY' | 'PAUSE' | 'SEEK' | 'CHANGE_VIDEO';
  currentTime: number;
  timestamp: number;
  videoId?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: number;
}

export interface ReactionItem {
  id: string;
  emoji: string;
  sender: string;
}

export interface RoomState {
  roomId: string;
  videoId: string;
  isPlaying: boolean;
  currentTime: number;
  lastUpdated: number;
}

const SOCKET_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:5001';

export default function RoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [videoId, setVideoId] = useState<string>('dQw4w9WgXcQ');
  const [inputUrl, setInputUrl] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [reactions, setReactions] = useState<ReactionItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>('');

  const playerRef = useRef<any>(null);
  const isRemoteAction = useRef(false);

  useEffect(() => {
    const s = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
    });
    setSocket(s);

    // Generate unique random name for this session/tab
    const randomGuest = `Guest_${Math.floor(1000 + Math.random() * 9000)}`;
    setCurrentUser(randomGuest);

    s.on('connect', () => {
      setIsConnected(true);
      s.emit('join-room', { roomId, username: randomGuest });
    });

    s.on('disconnect', () => {
      setIsConnected(false);
    });

    s.on('initial-sync', (state: RoomState) => {
      if (state.videoId) setVideoId(state.videoId);
      if (playerRef.current) {
        playerRef.current.seekTo(state.currentTime, true);
        if (state.isPlaying) {
          playerRef.current.playVideo();
        }
      }
    });

    s.on('sync-action', (payload: SyncActionPayload) => {
      if (!playerRef.current) return;
      const player = playerRef.current;

      isRemoteAction.current = true;

      if (payload.action === 'PLAY') {
        player.seekTo(payload.currentTime, true);
        player.playVideo();
      } else if (payload.action === 'PAUSE') {
        player.seekTo(payload.currentTime, true);
        player.pauseVideo();
      } else if (payload.action === 'SEEK') {
        player.seekTo(payload.currentTime, true);
      } else if (payload.action === 'CHANGE_VIDEO' && payload.videoId) {
        setVideoId(payload.videoId);
        player.loadVideoById(payload.videoId);
      }

      setTimeout(() => {
        isRemoteAction.current = false;
      }, 800);
    });

    s.on('new-message', (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    s.on('new-reaction', (reaction: ReactionItem) => {
      setReactions((prev) => [...prev, reaction]);
      setTimeout(() => {
        setReactions((prev) => prev.filter((r) => r.id !== reaction.id));
      }, 2500);
    });

    return () => {
      s.disconnect();
    };
  }, [roomId]);

  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    playerRef.current = event.target;
  };

  const handleStateChange: YouTubeProps['onStateChange'] = (event) => {
    if (!playerRef.current || !socket || isRemoteAction.current) return;
    const currentTime = playerRef.current.getCurrentTime ? playerRef.current.getCurrentTime() : 0;

    if (event.data === 1) {
      socket.emit('sync-action', {
        roomId,
        payload: { action: 'PLAY', currentTime, timestamp: Date.now() },
      });
    } else if (event.data === 2) {
      socket.emit('sync-action', {
        roomId,
        payload: { action: 'PAUSE', currentTime, timestamp: Date.now() },
      });
    }
  };

  const handleMasterPlay = () => {
    if (!playerRef.current || !socket) return;
    playerRef.current.playVideo();
    const currentTime = playerRef.current.getCurrentTime() || 0;
    socket.emit('sync-action', {
      roomId,
      payload: { action: 'PLAY', currentTime, timestamp: Date.now() },
    });
  };

  const handleMasterPause = () => {
    if (!playerRef.current || !socket) return;
    playerRef.current.pauseVideo();
    const currentTime = playerRef.current.getCurrentTime() || 0;
    socket.emit('sync-action', {
      roomId,
      payload: { action: 'PAUSE', currentTime, timestamp: Date.now() },
    });
  };

  const handleMasterRestart = () => {
    if (!playerRef.current || !socket) return;
    playerRef.current.seekTo(0, true);
    playerRef.current.playVideo();
    socket.emit('sync-action', {
      roomId,
      payload: { action: 'PLAY', currentTime: 0, timestamp: Date.now() },
    });
  };

  const changeVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const match = inputUrl.match(/(?:v=|\/|embed\/|youtu.be\/)([0-9A-Za-z_-]{11})/);
    const newId = match ? match[1] : inputUrl.trim();

    if (newId && socket) {
      setVideoId(newId);
      if (playerRef.current?.loadVideoById) {
        playerRef.current.loadVideoById(newId);
      }
      socket.emit('sync-action', {
        roomId,
        payload: {
          action: 'CHANGE_VIDEO',
          videoId: newId,
          currentTime: 0,
          timestamp: Date.now(),
        },
      });
      setInputUrl('');
    }
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !socket) return;

    socket.emit('send-message', {
      roomId,
      message: {
        id: Math.random().toString(36),
        sender: currentUser,
        text: inputText,
        timestamp: Date.now(),
      },
    });
    setInputText('');
  };

  const sendReaction = (emoji: string) => {
    if (!socket) return;
    socket.emit('send-reaction', {
      roomId,
      reaction: {
        id: Math.random().toString(36),
        emoji,
        sender: currentUser,
      },
    });
  };

  const copyRoomLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-black text-neutral-100 font-sans selection:bg-neutral-800 selection:text-white overflow-hidden">
      {/* HEADER */}
      <header className="h-16 border-b border-neutral-800 px-6 md:px-12 flex items-center justify-between bg-black z-30 shrink-0">
        <div className="flex items-center gap-6">
          <Link
            href="/lobby"
            className="text-neutral-500 hover:text-white transition-colors flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
          >
            <ArrowLeft size={14} /> Lobby
          </Link>
          <div className="h-4 w-[1px] bg-neutral-800" />
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-red-500 animate-pulse" />
            <span className="font-serif text-lg tracking-tighter uppercase font-bold text-white">
              Lounge <span className="text-neutral-500 italic">///</span> {roomId}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-neutral-500 border border-neutral-800 px-3 py-1 bg-neutral-950">
            <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'}`} />
            <span>{isConnected ? `SYNCED (${currentUser})` : 'OFFLINE'}</span>
          </div>

          <button
            onClick={copyRoomLink}
            className="flex items-center gap-2 bg-white text-black font-sans text-xs uppercase tracking-[0.2em] font-bold px-4 py-2 hover:bg-neutral-200 transition-all active:scale-95 cursor-pointer"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Share ID'}</span>
          </button>
        </div>
      </header>

      {/* MAIN BODY */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Left: Video & Controls */}
        <div className="flex-1 flex flex-col p-6 bg-neutral-950/60 overflow-hidden">
          <form onSubmit={changeVideo} className="mb-4 flex gap-2">
            <input
              type="text"
              placeholder="PASTE YOUTUBE URL OR VIDEO ID..."
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="flex-1 bg-neutral-900/90 border border-neutral-800 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500"
            />
            <button
              type="submit"
              className="bg-white text-black px-6 py-2.5 text-xs font-sans uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition-all shrink-0 cursor-pointer"
            >
              Sync Video
            </button>
          </form>

          {/* Video Player */}
          <div className="flex-1 bg-black border border-neutral-800 relative overflow-hidden flex items-center justify-center min-h-[300px]">
            <YouTube
              videoId={videoId}
              className="w-full h-full"
              iframeClassName="w-full h-full"
              opts={{
                playerVars: {
                  autoplay: 0,
                  controls: 1,
                  rel: 0,
                  enablejsapi: 1,
                },
              }}
              onReady={onPlayerReady}
              onStateChange={handleStateChange}
            />

            {/* Reactions Overlay */}
            <div className="absolute bottom-6 right-6 pointer-events-none flex flex-col gap-3 items-end z-40">
              {reactions.map((r) => (
                <span key={r.id} className="text-4xl animate-bounce drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                  {r.emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Master Control Bar + Reactions */}
          <div className="mt-4 flex flex-wrap items-center justify-between border-t border-neutral-900 pt-3 gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handleMasterPlay}
                className="flex items-center gap-1.5 px-4 py-2 bg-white text-black text-xs uppercase font-mono font-bold hover:bg-neutral-200 transition active:scale-95 cursor-pointer"
              >
                <Play size={14} /> Master Play
              </button>
              <button
                onClick={handleMasterPause}
                className="flex items-center gap-1.5 px-4 py-2 bg-neutral-900 border border-neutral-800 text-white text-xs uppercase font-mono font-bold hover:bg-neutral-800 transition active:scale-95 cursor-pointer"
              >
                <Pause size={14} /> Master Pause
              </button>
              <button
                onClick={handleMasterRestart}
                className="p-2 bg-neutral-900 border border-neutral-800 text-white hover:bg-neutral-800 transition active:scale-95 cursor-pointer"
                title="Restart & Sync from 0s"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {['🔥', '❤️', '😂', '🎉', '🤯'].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => sendReaction(emoji)}
                  className="w-8 h-8 bg-neutral-900 border border-neutral-800 text-sm hover:border-neutral-500 transition active:scale-125 cursor-pointer flex items-center justify-center"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Chat Drawer */}
        <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-neutral-800 bg-black flex flex-col shrink-0">
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
            <span className="font-serif text-sm uppercase tracking-wider text-white font-bold">Live Room Log</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">WebSocket Channel</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                <span className="font-serif text-2xl text-neutral-700 italic">Silence</span>
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-600">
                  Broadcast the first message to the lounge.
                </p>
              </div>
            )}
            {messages.map((m) => {
              const isMe = m.sender === currentUser;
              return (
                <div
                  key={m.id}
                  className={`p-3 border text-xs ${
                    isMe
                      ? 'bg-neutral-900/90 border-neutral-700 ml-4'
                      : 'bg-neutral-950 border-neutral-900 mr-4'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                        isMe ? 'text-emerald-400' : 'text-neutral-400'
                      }`}
                    >
                      {isMe ? 'You' : m.sender}
                    </span>
                    <span className="font-mono text-[9px] text-neutral-600">
                      {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-neutral-200 leading-relaxed">{m.text}</p>
                </div>
              );
            })}
          </div>

          <form onSubmit={sendMessage} className="p-4 border-t border-neutral-800 flex gap-2 bg-neutral-950">
            <input
              type="text"
              placeholder="TYPE TRANSMISSION..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-800 px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500"
            />
            <button
              type="submit"
              className="px-4 bg-white text-black hover:bg-neutral-200 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}