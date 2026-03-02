import { useState, useEffect } from 'react';
import { X, Search, UserPlus } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import type { User } from '../../types';

interface NewChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewChatModal = ({ isOpen, onClose }: NewChatModalProps) => {
  const { user } = useAuth();
  const { createChat } = useChat();
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      searchUsers('');
    }
  }, [isOpen]);

  const searchUsers = async (query: string) => {
    if (!user) return;

    setLoading(true);
    try {
      let queryBuilder = supabase
        .from('users')
        .select('*')
        .neq('id', user.id);

      if (query.trim()) {
        queryBuilder = queryBuilder.or(
          `full_name.ilike.%${query}%,email.ilike.%${query}%`
        );
      }

      const { data, error } = await queryBuilder.limit(20);

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error searching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateChat = async (userId: string) => {
    try {
      await createChat(userId);
      onClose();
      setSearchQuery('');
    } catch (error) {
      console.error('Error creating chat:', error);
    }
  };

  useEffect(() => {
    const debounce = setTimeout(() => {
      searchUsers(searchQuery);
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">New Chat</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="relative mb-4">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 text-gray-800 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gossip-pink focus:border-transparent placeholder-gray-400"
              autoFocus
            />
          </div>

          <div className="max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-12 text-gray-500">
                <div className="animate-spin w-8 h-8 border-4 border-gossip-pink border-t-transparent rounded-full mx-auto mb-3"></div>
                <p className="text-sm">Searching...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <UserPlus size={32} className="text-gray-400" />
                </div>
                <p className="font-medium text-gray-700">No users found</p>
                <p className="text-sm mt-1">Try a different search term</p>
              </div>
            ) : (
              users.map((foundUser) => (
                <div
                  key={foundUser.id}
                  onClick={() => handleCreateChat(foundUser.id)}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 cursor-pointer rounded-xl transition-colors border-b border-gray-50 last:border-0"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-gossip-pink to-gossip-purple rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    {foundUser.avatar_url ? (
                      <img
                        src={foundUser.avatar_url}
                        alt={foundUser.full_name}
                        className="w-full h-full rounded-xl object-cover"
                      />
                    ) : (
                      <span className="text-white font-semibold text-lg">
                        {foundUser.full_name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-gray-800 font-semibold truncate">
                      {foundUser.full_name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {foundUser.email}
                    </p>
                    {foundUser.status && (
                      <p className="text-xs text-gray-400 truncate mt-1">
                        {foundUser.status}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
