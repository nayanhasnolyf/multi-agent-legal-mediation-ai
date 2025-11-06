import React from 'react';
import { format } from 'date-fns';
import { Message } from '../../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.type === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`
          px-4 py-3 rounded-lg shadow-sm
          ${isUser 
            ? 'bg-blue-600 text-white ml-auto' 
            : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white border dark:border-gray-600'
          }
        `}>
          <p className="whitespace-pre-wrap">{message.content}</p>
          <p className={`text-xs mt-2 ${isUser ? 'text-blue-200' : 'text-gray-500 dark:text-gray-400'}`}>
            {format(message.timestamp, 'HH:mm')}
          </p>
        </div>
      </div>
      
      {!isUser && (
        <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-blue-900 mr-3 mt-1 order-0">
          J
        </div>
      )}
    </div>
  );
};

export default MessageBubble;