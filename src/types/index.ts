export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  status?: string;
  last_seen?: string;
  created_at: string;
}

export interface Chat {
  id: string;
  is_group: boolean;
  name?: string;
  avatar_url?: string;
  created_at: string;
  last_message?: Message;
  unread_count?: number;
}

export interface ChatParticipant {
  id: string;
  chat_id: string;
  user_id: string;
  joined_at: string;
  user?: User;
}

export interface Message {
  id: string;
  chat_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'file';
  file_url?: string;
  file_name?: string;
  created_at: string;
  read_by: string[];
  sender?: User;
}

export interface TypingIndicator {
  chat_id: string;
  user_id: string;
  user_name: string;
}
