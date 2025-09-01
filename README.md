# Gmail Chat View Web App

A modern Gmail interface that transforms your email experience into WhatsApp-style conversations with AI-powered summaries.

## 🚀 Features

### Core Functionality
- **Chat View**: Group emails by sender into conversation threads
- **Traditional Gmail Views**: Inbox, Sent, Starred, All Mail
- **AI Summaries**: Intelligent conversation overviews with action items
- **Real-time Search**: Find conversations and senders instantly
- **Pin Conversations**: Keep important chats at the top
- **Dark Mode**: Beautiful dark theme support

### User Experience
- **WhatsApp-style Chat Bubbles**: Familiar messaging interface
- **Unread Count Badges**: Never miss important messages
- **Quick Reply**: Respond directly from the chat view
- **Attachment Preview**: View files inline
- **Sentiment Analysis**: Understand conversation tone
- **Responsive Design**: Works perfectly on all devices

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Styling**: Tailwind CSS with dark mode support
- **State Management**: React Hooks + Context

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   └── LoginScreen.tsx
│   ├── Chat/
│   │   ├── ConversationList.tsx
│   │   ├── ChatWindow.tsx
│   │   ├── MessageBubble.tsx
│   │   └── ConversationSummary.tsx
│   ├── Email/
│   │   ├── EmailList.tsx
│   │   └── EmailViewer.tsx
│   └── Layout/
│       └── Sidebar.tsx
├── contexts/
│   └── ThemeContext.tsx
├── data/
│   └── mockData.ts
├── hooks/
│   └── useGmail.ts
├── types/
│   └── gmail.ts
├── App.tsx
└── main.tsx
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for brand consistency
- **Secondary**: Gray scale for text and backgrounds
- **Accent**: Green for positive actions, Red for alerts
- **Dark Mode**: Comprehensive dark theme implementation

### Typography
- **Font Stack**: System fonts for optimal performance
- **Hierarchy**: Clear heading and body text differentiation
- **Line Height**: Optimized for readability (150% body, 120% headings)

### Spacing
- **8px Grid System**: Consistent spacing throughout
- **Responsive Breakpoints**: Mobile-first approach
- **Component Spacing**: Logical padding and margins

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📧 Gmail API Integration

To connect with real Gmail data:

1. Set up Google Cloud Project
2. Enable Gmail API
3. Configure OAuth 2.0 credentials
4. Set up backend with proper API endpoints
5. Update frontend to use real API calls

### Required Scopes
```
https://www.googleapis.com/auth/gmail.readonly
https://www.googleapis.com/auth/gmail.send
```

## 🔧 Configuration

### Environment Variables
```env
VITE_GOOGLE_CLIENT_ID=your_client_id
VITE_API_BASE_URL=your_backend_url
VITE_OPENAI_API_KEY=your_openai_key
```

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Frontend interface with mock data
- ✅ Chat view functionality
- ✅ Dark mode support
- ✅ Responsive design

### Phase 2
- [ ] Backend API integration
- [ ] Google OAuth 2.0 authentication
- [ ] Real Gmail API connectivity
- [ ] Database integration

### Phase 3
- [ ] Real-time AI summaries
- [ ] Advanced search functionality
- [ ] Offline caching
- [ ] Performance optimizations

### Phase 4
- [ ] Mobile app (React Native)
- [ ] Advanced AI features
- [ ] Team collaboration
- [ ] Analytics dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Gmail API by Google
- OpenAI for AI summaries
- Tailwind CSS for styling
- Lucide React for icons