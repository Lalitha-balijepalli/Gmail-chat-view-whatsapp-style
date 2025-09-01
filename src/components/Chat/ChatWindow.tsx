import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import { ConversationThread, EmailMessage } from '../../types/gmail';
import { MessageBubble } from './MessageBubble';
import { ConversationSummary } from './ConversationSummary';

interface ChatWindowProps {
  thread: ConversationThread | null;
  currentUserEmail: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ thread, currentUserEmail }) => {
  const [replyText, setReplyText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread?.messages]);

  if (!thread) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            💬
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Select a conversation
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Choose a conversation from the sidebar to view messages
          </p>
        </div>
      </div>
    );
  }

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    
    // In a real app, this would send the email via Gmail API
    console.log('Sending reply:', replyText);
    setReplyText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center gap-3">
          <img
            src={thread.senderAvatar}
            alt={thread.senderName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {thread.senderName}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {thread.senderEmail}
            </p>
          </div>
          <div className="ml-auto text-sm text-gray-500 dark:text-gray-400">
            {thread.messages.length} message{thread.messages.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <ConversationSummary thread={thread} />
        
        <div className="space-y-1">
          {thread.messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isFromUser={message.from.email === currentUserEmail}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
              rows={3}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  handleSendReply();
                }
              }}
            />
            <div className="flex items-center gap-2 mt-2">
              <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
                <Paperclip className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
                <Smile className="w-4 h-4" />
              </button>
              <span className="text-xs text-gray-400 ml-auto">
                Cmd+Enter to send
              </span>
            </div>
          </div>
          <button
            onClick={handleSendReply}
            disabled={!replyText.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white rounded-lg transition-colors duration-200 flex items-center gap-2 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
};