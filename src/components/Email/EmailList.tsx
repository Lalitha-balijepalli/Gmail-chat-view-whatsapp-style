import React from 'react';
import { Star, Paperclip } from 'lucide-react';
import { EmailMessage } from '../../types/gmail';
import { format, formatDistanceToNow } from 'date-fns';

interface EmailListProps {
  emails: EmailMessage[];
  selectedEmail: string | null;
  onEmailSelect: (emailId: string) => void;
}

export const EmailList: React.FC<EmailListProps> = ({ emails, selectedEmail, onEmailSelect }) => {
  return (
    <div className="flex-1 bg-white dark:bg-gray-900">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Emails ({emails.length})
        </h2>
      </div>
      
      <div className="overflow-y-auto">
        {emails.map((email) => (
          <div
            key={email.id}
            onClick={() => onEmailSelect(email.id)}
            className={`p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
              selectedEmail === email.id 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-600 dark:border-blue-400' 
                : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <img
                src={email.from.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(email.from.name)}&background=3b82f6&color=ffffff`}
                alt={email.from.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold ${!email.isRead ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                      {email.from.name}
                    </h3>
                    {email.isStarred && (
                      <Star className="w-4 h-4 fill-current text-yellow-500" />
                    )}
                    {email.hasAttachments && (
                      <Paperclip className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDistanceToNow(email.date, { addSuffix: true })}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {email.from.email}
                </p>
                
                <h4 className={`text-sm mt-2 ${!email.isRead ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  {email.subject}
                </h4>
                
                <p className={`text-sm mt-1 line-clamp-2 ${!email.isRead ? 'text-gray-800 dark:text-gray-200' : 'text-gray-600 dark:text-gray-400'}`}>
                  {email.body}
                </p>
                
                {email.labels.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {email.labels.map(label => (
                      <span key={label} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                        {label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};