import React from 'react';
import { Inbox, Send, Star, Mail, MessageCircle, Moon, Sun, Settings } from 'lucide-react';
import { GmailFolder } from '../../types/gmail';
import { useTheme } from '../../contexts/ThemeContext';

interface SidebarProps {
  folders: GmailFolder[];
  activeFolder: string;
  onFolderSelect: (folderId: string) => void;
}

const iconMap = {
  Inbox,
  Send,
  Star,
  Mail,
  MessageCircle
};

export const Sidebar: React.FC<SidebarProps> = ({ folders, activeFolder, onFolderSelect }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-yellow-500 rounded-lg flex items-center justify-center">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Gmail Chat</h1>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {folders.map((folder) => {
            const IconComponent = iconMap[folder.icon as keyof typeof iconMap];
            const isActive = activeFolder === folder.id;
            
            return (
              <li key={folder.id}>
                <button
                  onClick={() => onFolderSelect(folder.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    isActive 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400' 
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="flex-1 font-medium">{folder.name}</span>
                  {folder.unreadCount > 0 && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full min-w-[20px] text-center">
                      {folder.unreadCount}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="text-sm">{isDark ? 'Light' : 'Dark'}</span>
          </button>
          <button className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};