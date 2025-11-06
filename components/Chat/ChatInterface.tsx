import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { startMediationSession } from '../../services/mockApi';
import MessageBubble from './MessageBubble';
import AgentPipeline from './AgentPipeline';

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { state, dispatch } = useAppContext();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [state.messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: input,
      timestamp: new Date(),
    };

    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // Start mediation session
      const session = await startMediationSession(input);
      dispatch({ type: 'START_SESSION', payload: session });

      // Add assistant response with session
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: `I'll help you mediate this dispute. Let me analyze this through our specialized agents.`,
        timestamp: new Date(),
        session,
      };

      dispatch({ type: 'ADD_MESSAGE', payload: assistantMessage });
    } catch (error) {
      console.error('Failed to start mediation session:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }

    setInput('');
  };

  const handleVoiceToggle = () => {
    if (!state.settings.voiceEnabled) return;
    
    setIsVoiceActive(!isVoiceActive);
    // Voice functionality would be implemented here with Web Speech API
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [input]);

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {state.messages.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-blue-900">
                J
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Welcome to NayAI Mediation
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Describe your dispute or paste a courtroom transcript, and I'll help you find a fair resolution through our AI mediation process.
            </p>
          </div>
        )}

        {state.messages.map((message) => (
          <div key={message.id}>
            <MessageBubble message={message} />
            {message.session && <AgentPipeline session={message.session} />}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="p-4 bg-gray-50 dark:bg-gray-800 border-t dark:border-gray-700">
        <div className="flex items-end space-x-2 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your dispute or paste transcript here..."
              className="w-full p-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              rows={1}
              disabled={state.isLoading}
            />
            {state.settings.voiceEnabled && (
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`absolute right-3 top-3 p-1 rounded-md transition-colors ${
                  isVoiceActive 
                    ? 'text-red-600 hover:bg-red-100 dark:hover:bg-red-900'
                    : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
                aria-label={isVoiceActive ? 'Stop voice input' : 'Start voice input'}
              >
                {isVoiceActive ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={!input.trim() || state.isLoading}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;