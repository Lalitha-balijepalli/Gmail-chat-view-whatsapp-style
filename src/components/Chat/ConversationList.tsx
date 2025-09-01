import React, { useState } from 'react';
import { Search, Pin, PinOff } from 'lucide-react';
import { ConversationThread } from '../../types/gmail';
import { formatDistanceToNow } from 'date-fns';

interface ConversationListProps {
  threads: ConversationThread[];
  selectedThread: string | null;
  onThreadSelect: (threadId: string) => void;
  onPinToggle: (threadId: string) => void;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  threads,
  selectedThread,
  onThreadSelect,
  onPinToggle
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThreads = threads.filter(thread =>
    thread.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.senderEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.lastMessage.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedThreads = [...filteredThreads].sort((a, b) => {
    if (a.isPinned !== b.isPinned) {
      return b.isPinned ? 1 : -1;
    }
    return b.lastMessage.date.getTime() - a.lastMessage.date.getTime();
  });

  return (
    <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col bg-white dark:bg-gray-900">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {sortedThreads.map((thread) => (
          <div
            key={thread.senderId}
            onClick={() => onThreadSelect(thread.senderId)}
            className={`p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
              selectedThread === thread.senderId 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-600 dark:border-blue-400' 
                : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="relative">
                <img
                  src={thread.senderAvatar}
                  alt={thread.senderName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {thread.unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {thread.unreadCount}
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold text-sm ${thread.unreadCount > 0 ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                      {thread.senderName}
                    </h3>
                    {thread.isPinned && (
                      <Pin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDistanceToNow(thread.lastMessage.date, { addSuffix: true })}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPinToggle(thread.senderId);
                      }}
                      className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      {thread.isPinned ? (
                        <PinOff className="w-3 h-3 text-gray-400" />
                      ) : (
                        <Pin className="w-3 h-3 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
                
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {thread.senderEmail}
                </p>
                
                <p className={`text-sm mt-2 line-clamp-2 ${thread.unreadCount > 0 ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                  {thread.lastMessage.body}
                </p>
                
                <div className="flex items-center gap-2 mt-2">
                  {thread.lastMessage.hasAttachments && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">📎</span>
                  )}
                  <div className="flex gap-1">
                    {thread.lastMessage.labels.map(label => (
                      <span key={label} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};