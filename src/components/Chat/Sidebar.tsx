import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { LogOut, Search, Users, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Chat } from '../../types';
import { NewChatModal } from './NewChatModal';

export const Sidebar = () => {
  const { user, signOut } = useAuth();
  const { chats, selectChat, selectedChat } = useChat();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChatModal, setShowNewChatModal] = useState(false);

  const filteredChats = chats.filter((chat) => {
    if (chat.is_group) {
      return chat.name?.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const handleChatClick = (chat: Chat) => {
    selectChat(chat);
  };

  return (
    <>
      <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-full">
        <div className="bg-gradient-to-r from-gossip-pink to-gossip-purple px-6 py-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
              <span className="text-gossip-pink font-bold text-lg">
                {user?.full_name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm">{user?.full_name}</h2>
              <p className="text-white/80 text-xs">Administrator</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowNewChatModal(true)}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              title="New chat"
            >
              <Plus size={18} />
            </button>
            <button
              onClick={signOut}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>

      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gossip-pink focus:border-transparent placeholder-gray-400 text-sm"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-white">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-gossip-pink/10 to-gossip-purple/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-4xl">💬</span>
            </div>
            <p className="text-lg font-semibold text-gray-800 mb-2">No Conversations</p>
            <p className="text-sm text-gray-500 mb-4">Start a new chat to begin messaging</p>
            <button
              onClick={() => setShowNewChatModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-gossip-pink to-gossip-purple text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all"
            >
              <Plus size={16} className="inline mr-1" />
              New Chat
            </button>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatClick(chat)}
              className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                selectedChat?.id === chat.id ? 'bg-gradient-to-r from-gossip-pink/5 to-gossip-purple/5 border-l-4 border-l-gossip-pink' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 bg-gradient-to-br from-gossip-pink to-gossip-purple rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  {chat.is_group ? (
                    <Users size={20} className="text-white" />
                  ) : (
                    <span className="text-white font-semibold text-sm">
                      {chat.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-gray-800 font-semibold text-sm truncate">
                      {chat.is_group ? chat.name : 'Chat'}
                    </h3>
                    {chat.last_message && (
                      <span className="text-xs text-gray-400 font-medium">
                        {formatDistanceToNow(new Date(chat.last_message.created_at), {
                          addSuffix: false,
                        })}
                      </span>
                    )}
                  </div>
                  {chat.last_message && (
                    <p className="text-xs text-gray-500 truncate">
                      {chat.last_message.message_type === 'text'
                        ? chat.last_message.content
                        : chat.last_message.message_type === 'image'
                        ? '📷 Image'
                        : '📎 File'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    <NewChatModal isOpen={showNewChatModal} onClose={() => setShowNewChatModal(false)} />
    </>
  );
};
