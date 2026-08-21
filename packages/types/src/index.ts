export type SyncActionType = 'PLAY' | 'PAUSE' | 'SEEK' | 'CHANGE_VIDEO';

export interface RoomState {
  roomId: string;
  videoId: string;
  isPlaying: boolean;
  currentTime: number;
  lastUpdated: number;
  hostId: string;
}

export interface SyncPayload {
  action: SyncActionType;
  videoId?: string;
  currentTime: number;
  timestamp: number;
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