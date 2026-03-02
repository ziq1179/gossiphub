import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Chat, Message, TypingIndicator } from '../types';
import { useAuth } from './AuthContext';

interface ChatContextType {
  chats: Chat[];
  selectedChat: Chat | null;
  messages: Message[];
  typingUsers: TypingIndicator[];
  selectChat: (chat: Chat) => void;
  sendMessage: (content: string, type?: 'text' | 'image' | 'file', fileUrl?: string, fileName?: string) => Promise<void>;
  createChat: (userId: string) => Promise<void>;
  createGroupChat: (name: string, userIds: string[]) => Promise<void>;
  markAsRead: (messageId: string) => Promise<void>;
  setTyping: (chatId: string, isTyping: boolean) => void;
  uploadFile: (file: File) => Promise<string>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingIndicator[]>([]);

  useEffect(() => {
    if (user) {
      fetchChats();
      subscribeToChats();
    }
  }, [user]);

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat.id);
      subscribeToMessages(selectedChat.id);
      subscribeToTyping(selectedChat.id);
    }
  }, [selectedChat]);

  const fetchChats = async () => {
    if (!user) return;

    const { data: participantData } = await supabase
      .from('chat_participants')
      .select('chat_id')
      .eq('user_id', user.id);

    if (!participantData) return;

    const chatIds = participantData.map((p) => p.chat_id);

    const { data: chatsData } = await supabase
      .from('chats')
      .select(`
        *,
        messages (
          id,
          content,
          created_at,
          sender_id,
          message_type
        )
      `)
      .in('id', chatIds)
      .order('created_at', { ascending: false });

    if (chatsData) {
      const chatsWithLastMessage = chatsData.map((chat: any) => ({
        ...chat,
        last_message: chat.messages?.[0] || null,
      }));
      setChats(chatsWithLastMessage);
    }
  };

  const subscribeToChats = () => {
    if (!user) return;

    const subscription = supabase
      .channel('chats')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chats',
        },
        () => {
          fetchChats();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const fetchMessages = async (chatId: string) => {
    const { data } = await supabase
      .from('messages')
      .select(`
        *,
        sender:users!messages_sender_id_fkey (
          id,
          full_name,
          avatar_url
        )
      `)
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });

    if (data) {
      setMessages(data);
    }
  };

  const subscribeToMessages = (chatId: string) => {
    const subscription = supabase
      .channel(`messages:${chatId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `chat_id=eq.${chatId}`,
        },
        async (payload) => {
          const { data: senderData } = await supabase
            .from('users')
            .select('id, full_name, avatar_url')
            .eq('id', payload.new.sender_id)
            .single();

          setMessages((prev) => [...prev, { ...payload.new, sender: senderData } as Message]);
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const subscribeToTyping = (chatId: string) => {
    const subscription = supabase
      .channel(`typing:${chatId}`)
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        setTypingUsers((prev) => {
          const filtered = prev.filter((t) => t.user_id !== payload.user_id);
          if (payload.isTyping) {
            return [...filtered, payload];
          }
          return filtered;
        });
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const selectChat = (chat: Chat) => {
    setSelectedChat(chat);
    setMessages([]);
  };

  const sendMessage = async (
    content: string,
    type: 'text' | 'image' | 'file' = 'text',
    fileUrl?: string,
    fileName?: string
  ) => {
    if (!user || !selectedChat) return;

    const { error } = await supabase.from('messages').insert([
      {
        chat_id: selectedChat.id,
        sender_id: user.id,
        content,
        message_type: type,
        file_url: fileUrl,
        file_name: fileName,
        read_by: [user.id],
      },
    ]);

    if (error) throw error;

    await supabase
      .from('chats')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', selectedChat.id);
  };

  const createChat = async (userId: string) => {
    if (!user) return;

    const { data: existingChat } = await supabase
      .from('chat_participants')
      .select('chat_id')
      .eq('user_id', user.id);

    if (existingChat) {
      const { data: otherParticipant } = await supabase
        .from('chat_participants')
        .select('chat_id')
        .eq('user_id', userId);

      const commonChat = existingChat.find((c) =>
        otherParticipant?.some((o) => o.chat_id === c.chat_id)
      );

      if (commonChat) {
        const { data: chat } = await supabase
          .from('chats')
          .select('*')
          .eq('id', commonChat.chat_id)
          .single();

        if (chat) {
          setSelectedChat(chat);
          return;
        }
      }
    }

    const { data: newChat, error: chatError } = await supabase
      .from('chats')
      .insert([{ is_group: false }])
      .select()
      .single();

    if (chatError) throw chatError;

    const { error: participantsError } = await supabase
      .from('chat_participants')
      .insert([
        { chat_id: newChat.id, user_id: user.id },
        { chat_id: newChat.id, user_id: userId },
      ]);

    if (participantsError) throw participantsError;

    setSelectedChat(newChat);
    fetchChats();
  };

  const createGroupChat = async (name: string, userIds: string[]) => {
    if (!user) return;

    const { data: newChat, error: chatError } = await supabase
      .from('chats')
      .insert([{ is_group: true, name }])
      .select()
      .single();

    if (chatError) throw chatError;

    const participants = [user.id, ...userIds].map((userId) => ({
      chat_id: newChat.id,
      user_id: userId,
    }));

    const { error: participantsError } = await supabase
      .from('chat_participants')
      .insert(participants);

    if (participantsError) throw participantsError;

    fetchChats();
  };

  const markAsRead = async (messageId: string) => {
    if (!user) return;

    const { data: message } = await supabase
      .from('messages')
      .select('read_by')
      .eq('id', messageId)
      .single();

    if (message && !message.read_by.includes(user.id)) {
      await supabase
        .from('messages')
        .update({ read_by: [...message.read_by, user.id] })
        .eq('id', messageId);
    }
  };

  const setTyping = async (chatId: string, isTyping: boolean) => {
    if (!user) return;

    await supabase.channel(`typing:${chatId}`).send({
      type: 'broadcast',
      event: 'typing',
      payload: {
        user_id: user.id,
        user_name: user.full_name,
        chat_id: chatId,
        isTyping,
      },
    });
  };

  const uploadFile = async (file: File): Promise<string> => {
    if (!user) throw new Error('User not authenticated');

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('chat-files')
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('chat-files').getPublicUrl(fileName);

    return data.publicUrl;
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        selectedChat,
        messages,
        typingUsers,
        selectChat,
        sendMessage,
        createChat,
        createGroupChat,
        markAsRead,
        setTyping,
        uploadFile,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
