import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Sidebar } from './components/Layout/Sidebar';
import { ConversationList } from './components/Chat/ConversationList';
import { ChatWindow } from './components/Chat/ChatWindow';
import { EmailList } from './components/Email/EmailList';
import { EmailViewer } from './components/Email/EmailViewer';
import { LoginScreen } from './components/Auth/LoginScreen';
import { useGmail } from './hooks/useGmail';
import { mockFolders } from './data/mockData';

function App() {
  const {
    emails,
    threads,
    loading,
    isAuthenticated,
    login,
    getEmailsByFolder,
    togglePin
  } = useGmail();

  const [activeFolder, setActiveFolder] = useState('inbox');
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);

  if (!isAuthenticated) {
    return (
      <ThemeProvider>
        <LoginScreen onLogin={login} />
      </ThemeProvider>
    );
  }

  if (loading) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your emails...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  const currentThread = selectedThread 
    ? threads.find(t => t.senderId === selectedThread) 
    : null;

  const currentEmail = selectedEmail 
    ? emails.find(e => e.id === selectedEmail) 
    : null;

  const folderEmails = getEmailsByFolder(activeFolder);

  return (
    <ThemeProvider>
      <div className="h-screen flex bg-gray-50 dark:bg-gray-900">
        <Sidebar
          folders={mockFolders}
          activeFolder={activeFolder}
          onFolderSelect={(folderId) => {
            setActiveFolder(folderId);
            setSelectedThread(null);
            setSelectedEmail(null);
          }}
        />
        
        {activeFolder === 'chat-view' ? (
          <>
            <ConversationList
              threads={threads}
              selectedThread={selectedThread}
              onThreadSelect={setSelectedThread}
              onPinToggle={togglePin}
            />
            <ChatWindow
              thread={currentThread}
              currentUserEmail="you@company.com"
            />
          </>
        ) : (
          <>
            <EmailList
              emails={folderEmails}
              selectedEmail={selectedEmail}
              onEmailSelect={setSelectedEmail}
            />
            <EmailViewer email={currentEmail} />
          </>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;