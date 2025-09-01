import { EmailMessage, ConversationThread, GmailFolder } from '../types/gmail';

export const mockEmails: EmailMessage[] = [
  {
    id: '1',
    threadId: 'thread-1',
    subject: 'Q4 Marketing Strategy Review',
    from: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    to: [{ name: 'You', email: 'you@company.com' }],
    body: 'Hi there! I wanted to discuss our Q4 marketing strategy and get your thoughts on the new campaign proposals. The team has been working on some exciting initiatives that I think you\'ll love. Let me know when you have time to review the attached documents.',
    date: new Date('2024-01-15T10:30:00'),
    isRead: false,
    isStarred: true,
    hasAttachments: true,
    attachments: [
      { filename: 'Q4_Strategy.pdf', size: 2500000, type: 'application/pdf', url: '#' }
    ],
    labels: ['Work', 'Important']
  },
  {
    id: '2',
    threadId: 'thread-1',
    subject: 'Re: Q4 Marketing Strategy Review',
    from: {
      name: 'You',
      email: 'you@company.com'
    },
    to: [{ name: 'Sarah Johnson', email: 'sarah.johnson@company.com' }],
    body: 'Thanks Sarah! I\'ve reviewed the strategy document and I\'m impressed with the comprehensive approach. The social media campaign looks particularly promising. I have a few suggestions that could enhance the customer engagement metrics.',
    date: new Date('2024-01-15T14:20:00'),
    isRead: true,
    isStarred: false,
    hasAttachments: false,
    labels: ['Work']
  },
  {
    id: '3',
    threadId: 'thread-2',
    subject: 'Weekend Plans',
    from: {
      name: 'Alex Chen',
      email: 'alex.chen@personal.com',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    to: [{ name: 'You', email: 'you@personal.com' }],
    body: 'Hey! Are you free this weekend? I was thinking we could check out that new hiking trail we talked about. The weather forecast looks perfect!',
    date: new Date('2024-01-14T18:45:00'),
    isRead: true,
    isStarred: false,
    hasAttachments: false,
    labels: ['Personal']
  },
  {
    id: '4',
    threadId: 'thread-3',
    subject: 'Project Update - Dashboard Redesign',
    from: {
      name: 'Mike Rodriguez',
      email: 'mike.rodriguez@company.com',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    to: [{ name: 'You', email: 'you@company.com' }],
    body: 'The dashboard redesign is progressing well. We\'ve completed the user research phase and are moving into wireframing. The initial feedback from stakeholders has been very positive.',
    date: new Date('2024-01-13T09:15:00'),
    isRead: false,
    isStarred: false,
    hasAttachments: false,
    labels: ['Work', 'Projects']
  },
  {
    id: '5',
    threadId: 'thread-4',
    subject: 'Dinner Reservation Confirmation',
    from: {
      name: 'Restaurant Bella Vista',
      email: 'reservations@bellavista.com',
      avatar: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    to: [{ name: 'You', email: 'you@personal.com' }],
    body: 'Thank you for your reservation! Your table for 4 is confirmed for Saturday, January 20th at 7:00 PM. We look forward to welcoming you to Restaurant Bella Vista.',
    date: new Date('2024-01-12T16:30:00'),
    isRead: true,
    isStarred: false,
    hasAttachments: false,
    labels: ['Personal', 'Reservations']
  }
];

export const mockFolders: GmailFolder[] = [
  { id: 'inbox', name: 'Inbox', unreadCount: 2, icon: 'Inbox' },
  { id: 'sent', name: 'Sent', unreadCount: 0, icon: 'Send' },
  { id: 'starred', name: 'Starred', unreadCount: 1, icon: 'Star' },
  { id: 'all-mail', name: 'All Mail', unreadCount: 3, icon: 'Mail' },
  { id: 'chat-view', name: 'Chat View', unreadCount: 2, icon: 'MessageCircle' }
];

export const generateConversationThreads = (emails: EmailMessage[]): ConversationThread[] => {
  const threadsMap = new Map<string, ConversationThread>();
  
  emails.forEach(email => {
    const senderId = email.from.email;
    
    if (!threadsMap.has(senderId)) {
      threadsMap.set(senderId, {
        senderId,
        senderName: email.from.name,
        senderEmail: email.from.email,
        senderAvatar: email.from.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(email.from.name)}&background=3b82f6&color=ffffff`,
        messages: [],
        lastMessage: email,
        unreadCount: 0,
        isPinned: false,
        summary: {
          overview: 'Recent conversation about ongoing projects and collaboration.',
          actionItems: ['Review attached documents', 'Schedule follow-up meeting', 'Provide feedback on proposals'],
          sentiment: 'positive',
          lastUpdated: new Date()
        }
      });
    }
    
    const thread = threadsMap.get(senderId)!;
    thread.messages.push(email);
    
    if (email.date > thread.lastMessage.date) {
      thread.lastMessage = email;
    }
    
    if (!email.isRead) {
      thread.unreadCount++;
    }
  });
  
  return Array.from(threadsMap.values()).sort((a, b) => 
    b.lastMessage.date.getTime() - a.lastMessage.date.getTime()
  );
};