import React from 'react';
import { Star, Paperclip } from 'lucide-react';
import { EmailMessage } from '../../types/gmail';
import { format } from 'date-fns';

interface MessageBubbleProps {
  message: EmailMessage;
  isFromUser: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isFromUser }) => {
  return (
    <div className={`flex ${isFromUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[70%] ${isFromUser ? 'order-2' : 'order-1'}`}>
        {!isFromUser && (
          <div className="flex items-center gap-2 mb-2">
            <img
              src={message.from.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(message.from.name)}&background=3b82f6&color=ffffff`}
              alt={message.from.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {message.from.name}
            </span>
          </div>
        )}
        
        <div className={`rounded-2xl px-4 py-3 ${
          isFromUser 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
        }`}>
          {message.subject && (
            <div className={`font-semibold text-sm mb-2 ${
              isFromUser ? 'text-blue-100' : 'text-gray-800 dark:text-gray-200'
            }`}>
              {message.subject}
            </div>
          )}
          
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.body}
          </div>
          
          {message.hasAttachments && message.attachments && (
            <div className="mt-3 space-y-2">
              {message.attachments.map((attachment, index) => (
                <div key={index} className={`flex items-center gap-2 p-2 rounded-lg ${
                  isFromUser ? 'bg-blue-700' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  <Paperclip className="w-4 h-4" />
                  <span className="text-xs font-medium">{attachment.filename}</span>
                  <span className="text-xs opacity-75">
                    ({(attachment.size / 1024 / 1024).toFixed(1)} MB)
                  </span>
                </div>
              ))}
            </div>
          )}
          
          <div className={`flex items-center justify-between mt-2 text-xs ${
            isFromUser ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
          }`}>
            <span>{format(message.date, 'MMM d, yyyy h:mm a')}</span>
            {message.isStarred && (
              <Star className="w-3 h-3 fill-current text-yellow-500" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};