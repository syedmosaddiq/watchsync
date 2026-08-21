import React, { useEffect, useRef } from 'react';
import { Socket } from 'socket.io-client';

// Local types directly defined to remove @repo/types dependency error
export interface SyncActionPayload {
  action: 'PLAY' | 'PAUSE' | 'SEEK' | 'CHANGE_VIDEO';
  currentTime: number;
  timestamp: number;
  videoId?: string;
}

export interface RoomState {
  roomId: string;
  videoId: string;
  isPlaying: boolean;
  currentTime: number;
  lastUpdated: number;
}

// Threshold in seconds before forcing hard seek (0.5s = 500ms)
const DRIFT_THRESHOLD = 0.5;

export const useSyncPlayer = (
  socket: Socket | null,
  roomId: string,
  playerRef: React.MutableRefObject<any>
) => {
  const isLocalAction = useRef(false);

  useEffect(() => {
    if (!socket) return;

    // Initial state sync when joining room
    const handleInitialSync = (state: RoomState) => {
      if (!playerRef.current) return;

      const player = playerRef.current;
      const targetTime = state.currentTime;

      if (typeof player.seekTo === 'function') {
        player.seekTo(targetTime, true);
      }
      if (state.isPlaying && typeof player.playVideo === 'function') {
        player.playVideo();
      } else if (typeof player.pauseVideo === 'function') {
        player.pauseVideo();
      }
    };

    // Real-time remote actions (Play, Pause, Seek, Video Change)
    const handleSyncAction = (payload: SyncActionPayload) => {
      if (!playerRef.current) return;
      const player = playerRef.current;
      const currentLocalTime = typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0;

      isLocalAction.current = true;

      switch (payload.action) {
        case 'PLAY': {
          const drift = Math.abs(currentLocalTime - payload.currentTime);
          if (drift > DRIFT_THRESHOLD && typeof player.seekTo === 'function') {
            player.seekTo(payload.currentTime, true);
          }
          if (typeof player.playVideo === 'function') {
            player.playVideo();
          }
          break;
        }

        case 'PAUSE': {
          if (typeof player.pauseVideo === 'function') {
            player.pauseVideo();
          }
          const drift = Math.abs(currentLocalTime - payload.currentTime);
          if (drift > DRIFT_THRESHOLD && typeof player.seekTo === 'function') {
            player.seekTo(payload.currentTime, true);
          }
          break;
        }

        case 'SEEK': {
          if (typeof player.seekTo === 'function') {
            player.seekTo(payload.currentTime, true);
          }
          break;
        }

        case 'CHANGE_VIDEO': {
          if (payload.videoId && typeof player.loadVideoById === 'function') {
            player.loadVideoById(payload.videoId);
          }
          break;
        }
      }

      // Reset local action lock after event loop tick
      setTimeout(() => {
        isLocalAction.current = false;
      }, 500);
    };

    socket.on('initial-sync', handleInitialSync);
    socket.on('sync-action', handleSyncAction);

    return () => {
      socket.off('initial-sync', handleInitialSync);
      socket.off('sync-action', handleSyncAction);
    };
  }, [socket, playerRef]);

  // Function to emit local player actions to socket server
  const emitPlayerAction = (
    action: SyncActionPayload['action'],
    currentTime: number,
    videoId?: string
  ) => {
    if (!socket || isLocalAction.current) return;

    const payload: SyncActionPayload = {
      action,
      currentTime,
      timestamp: Date.now(),
      videoId,
    };

    socket.emit('sync-action', {
      roomId,
      payload,
    });
  };

  return { emitPlayerAction };
};