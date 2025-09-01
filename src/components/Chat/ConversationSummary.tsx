import React from 'react';
import { Brain, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { ConversationThread } from '../../types/gmail';
import { formatDistanceToNow } from 'date-fns';

interface ConversationSummaryProps {
  thread: ConversationThread;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({ thread }) => {
  if (!thread.summary) return null;

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 dark:text-green-400';
      case 'negative': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '😊';
      case 'negative': return '😟';
      default: return '😐';
    }
  };

  return (
    <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h3 className="font-semibold text-gray-900 dark:text-white">AI Conversation Summary</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">
          Updated {formatDistanceToNow(thread.summary.lastUpdated, { addSuffix: true })}
        </span>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overview</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {thread.summary.overview}
          </p>
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Action Items</span>
          </div>
          <ul className="space-y-1">
            {thread.summary.actionItems.map((item, index) => (
              <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Sentiment:</span>
        <span className={`text-sm font-medium ${getSentimentColor(thread.summary.sentiment)}`}>
          {getSentimentIcon(thread.summary.sentiment)} {thread.summary.sentiment}
        </span>
      </div>
    </div>
  );
};