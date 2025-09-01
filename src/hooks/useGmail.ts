import { useState, useEffect } from 'react';
import { EmailMessage, ConversationThread } from '../types/gmail';
import { mockEmails, generateConversationThreads } from '../data/mockData';

export const useGmail = () => {
  const [emails, setEmails] = useState<EmailMessage[]>([]);
  const [threads, setThreads] = useState<ConversationThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simulate API call
    const loadEmails = async () => {
      setLoading(true);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmails(mockEmails);
      setThreads(generateConversationThreads(mockEmails));
      setLoading(false);
    };

    if (isAuthenticated) {
      loadEmails();
    }
  }, [isAuthenticated]);

  const login = () => {
    // In a real app, this would initiate Google OAuth
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setEmails([]);
    setThreads([]);
  };

  const getEmailsByFolder = (folderId: string): EmailMessage[] => {
    switch (folderId) {
      case 'inbox':
        return emails.filter(email => email.labels.includes('Work') || email.labels.includes('Personal'));
      case 'sent':
        return emails.filter(email => email.from.email === 'you@company.com');
      case 'starred':
        return emails.filter(email => email.isStarred);
      case 'all-mail':
        return emails;
      default:
        return emails;
    }
  };

  const togglePin = (threadId: string) => {
    setThreads(prevThreads =>
      prevThreads.map(thread =>
        thread.senderId === threadId
          ? { ...thread, isPinned: !thread.isPinned }
          : thread
      )
    );
  };

  return {
    emails,
    threads,
    loading,
    isAuthenticated,
    login,
    logout,
    getEmailsByFolder,
    togglePin
  };
};