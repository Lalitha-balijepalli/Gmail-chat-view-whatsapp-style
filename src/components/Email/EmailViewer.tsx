import React from 'react';
import { Star, Reply, Forward, Archive, Delete } from 'lucide-react';
import { EmailMessage } from '../../types/gmail';
import { format } from 'date-fns';

interface EmailViewerProps {
  email: EmailMessage | null;
}

export const EmailViewer: React.FC<EmailViewerProps> = ({ email }) => {
  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            📧
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Select an email
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Choose an email from the list to view its contents
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {email.subject}
          </h2>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-yellow-500 transition-colors duration-200">
              <Star className={`w-5 h-5 ${email.isStarred ? 'fill-current text-yellow-500' : ''}`} />
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
              <Reply className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
              <Forward className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
              <Archive className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors duration-200">
              <Delete className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <img
            src={email.from.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(email.from.name)}&background=3b82f6&color=ffffff`}
            alt={email.from.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 dark:text-white">
                {email.from.name}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                &lt;{email.from.email}&gt;
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>to me</span>
              <span>•</span>
              <span>{format(email.date, 'MMM d, yyyy h:mm a')}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="prose dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-gray-900 dark:text-white leading-relaxed">
            {email.body}
          </div>
        </div>
        
        {email.hasAttachments && email.attachments && (
          <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              Attachments ({email.attachments.length})
            </h4>
            <div className="grid gap-3">
              {email.attachments.map((attachment, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    📄
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {attachment.filename}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {(attachment.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                  </div>
                  <button className="px-3 py-1 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors duration-200">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};