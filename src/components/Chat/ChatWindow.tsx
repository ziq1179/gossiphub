import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { Send, Paperclip, Smile, Search } from 'lucide-react';
import { format } from 'date-fns';
import type { Message } from '../../types';

export const ChatWindow = () => {
  const { user } = useAuth();
  const { selectedChat, messages, sendMessage, setTyping, typingUsers, uploadFile } = useChat();
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTyping = () => {
    if (!isTyping && selectedChat) {
      setIsTyping(true);
      setTyping(selectedChat.id, true);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      if (selectedChat) {
        setTyping(selectedChat.id, false);
      }
    }, 1000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    try {
      await sendMessage(messageText.trim());
      setMessageText('');
      setIsTyping(false);
      if (selectedChat) {
        setTyping(selectedChat.id, false);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const fileUrl = await uploadFile(file);
      const fileType = file.type.startsWith('image/') ? 'image' : 'file';
      await sendMessage(file.name, fileType, fileUrl, file.name);
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  const renderMessage = (message: Message) => {
    const isOwn = message.sender_id === user?.id;
    const showAvatar = !isOwn;

    return (
      <div
        key={message.id}
        className={`flex items-end space-x-2 mb-4 ${isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}
      >
        {showAvatar && (
          <div className="w-8 h-8 bg-wa-green rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">
              {message.sender?.full_name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
        )}
        <div
          className={`max-w-md px-4 py-3 rounded-2xl shadow-sm ${
            isOwn 
              ? 'bg-gradient-to-br from-gossip-pink to-gossip-purple text-white' 
              : 'bg-white text-gray-800 border border-gray-200'
          }`}
        >
          {!isOwn && selectedChat?.is_group && (
            <p className="text-xs text-gossip-pink font-semibold mb-1">
              {message.sender?.full_name}
            </p>
          )}
          {message.message_type === 'text' && <p className="break-words">{message.content}</p>}
          {message.message_type === 'image' && (
            <div>
              <img
                src={message.file_url}
                alt={message.file_name}
                className="max-w-xs rounded mb-2"
              />
              <p className="text-sm">{message.content}</p>
            </div>
          )}
          {message.message_type === 'file' && (
            <div className="flex items-center space-x-2">
              <Paperclip size={16} />
              <a
                href={message.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {message.file_name}
              </a>
            </div>
          )}
          <p className="text-xs opacity-70 mt-1">
            {format(new Date(message.created_at), 'HH:mm')}
          </p>
        </div>
      </div>
    );
  };

  if (!selectedChat) {
    return (
      <div className="flex-1 bg-gray-50 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 bg-gradient-to-br from-gossip-pink/10 to-gossip-purple/10 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-6xl">💬</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Welcome to GossipHub
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Select a conversation from the sidebar to start chatting, or create a new chat to begin messaging with your contacts.
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl mb-2">💬</div>
              <p className="text-xs text-gray-600 font-medium">Real-time Chat</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl mb-2">📸</div>
              <p className="text-xs text-gray-600 font-medium">Share Media</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl mb-2">🔒</div>
              <p className="text-xs text-gray-600 font-medium">Secure</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentTypingUsers = typingUsers.filter(
    (t) => t.chat_id === selectedChat.id && t.user_id !== user?.id
  );

  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="bg-white px-6 py-4 border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-gradient-to-br from-gossip-pink to-gossip-purple rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-semibold">
                {selectedChat.name?.charAt(0).toUpperCase() || 'C'}
              </span>
            </div>
            <div>
              <h2 className="text-gray-800 font-semibold text-base">
                {selectedChat.is_group ? selectedChat.name : 'Chat'}
              </h2>
              {currentTypingUsers.length > 0 ? (
                <p className="text-xs text-gossip-pink font-medium">
                  {currentTypingUsers[0].user_name} is typing...
                </p>
              ) : (
                <p className="text-xs text-gray-500">Active now</p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 bg-gray-50">
        {messages.map(renderMessage)}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white px-6 py-4 border-t border-gray-200">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <button
            type="button"
            className="text-gray-400 hover:text-gossip-pink transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <Smile size={20} />
          </button>
          <label className="text-gray-400 hover:text-gossip-purple transition-colors cursor-pointer p-2 hover:bg-gray-100 rounded-lg">
            <input
              type="file"
              className="hidden"
              onChange={handleFileUpload}
              accept="image/*,application/pdf,.doc,.docx"
            />
            <Paperclip size={20} />
          </label>
          <input
            type="text"
            value={messageText}
            onChange={(e) => {
              setMessageText(e.target.value);
              handleTyping();
            }}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-gossip-pink focus:bg-white border border-transparent focus:border-gossip-pink/20 placeholder-gray-400 transition-all"
          />
          <button
            type="submit"
            disabled={!messageText.trim()}
            className="bg-gradient-to-r from-gossip-pink to-gossip-purple hover:shadow-lg text-white p-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

