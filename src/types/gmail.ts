export interface EmailMessage {
  id: string;
  threadId: string;
  subject: string;
  from: {
    name: string;
    email: string;
    avatar?: string;
  };
  to: {
    name: string;
    email: string;
  }[];
  body: string;
  date: Date;
  isRead: boolean;
  isStarred: boolean;
  hasAttachments: boolean;
  attachments?: {
    filename: string;
    size: number;
    type: string;
    url: string;
  }[];
  labels: string[];
}

export interface ConversationThread {
  senderId: string;
  senderName: string;
  senderEmail: string;
  senderAvatar: string;
  messages: EmailMessage[];
  lastMessage: EmailMessage;
  unreadCount: number;
  isPinned: boolean;
  summary?: {
    overview: string;
    actionItems: string[];
    sentiment: 'positive' | 'neutral' | 'negative';
    lastUpdated: Date;
  };
}

export interface GmailFolder {
  id: string;
  name: string;
  unreadCount: number;
  icon: string;
}