import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Book, Eye, Lightbulb, Scale, Users, ExternalLink } from 'lucide-react';
import { Agent } from '../../types';

interface AgentCardProps {
  agent: Agent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const [expanded, setExpanded] = useState(false);

  const getIcon = () => {
    const iconMap = {
      aarya: Search,
      lex: Book,
      samvid: Eye,
      pragya: Lightbulb,
      nyaya: Scale,
      justina: Users,
    };
    const IconComponent = iconMap[agent.id as keyof typeof iconMap] || Search;
    return <IconComponent size={20} />;
  };

  const getStatusColor = () => {
    switch (agent.status) {
      case 'complete': return 'text-green-600 dark:text-green-400';
      case 'processing': return 'text-blue-600 dark:text-blue-400';
      case 'error': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-500 dark:text-gray-400';
    }
  };

  if (agent.status === 'processing') {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border dark:border-gray-700 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="animate-spin">
            {getIcon()}
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white">{agent.name}</h4>
            <p className="text-sm text-blue-600 dark:text-blue-400">Processing...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!agent.output) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-blue-600 dark:text-blue-400">
              {getIcon()}
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">{agent.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{agent.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {agent.status === 'complete' ? 'Complete' : 'Error'}
            </span>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
        
        <div className="mt-3">
          <p className="text-gray-700 dark:text-gray-300">{agent.output.summary}</p>
          {agent.output.confidence && (
            <div className="mt-2 flex items-center space-x-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Confidence:</span>
              <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2 max-w-32">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${agent.output.confidence * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {Math.round(agent.output.confidence * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t dark:border-gray-700">
          <div className="pt-4 space-y-4">
            {/* Detailed output based on agent type */}
            {agent.id === 'aarya' && agent.output.details && (
              <div className="space-y-3">
                <div>
                  <h5 className="font-medium text-gray-900 dark:text-white mb-2">Key Facts</h5>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                    {agent.output.details.facts?.map((fact: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-blue-600">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {agent.output.details.contradictions?.length > 0 && (
                  <div>
                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">Contradictions</h5>
                    <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                      {agent.output.details.contradictions.map((contradiction: string, index: number) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600">⚠</span>
                          <span>{contradiction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Sources */}
            {agent.output.sources && agent.output.sources.length > 0 && (
              <div>
                <h5 className="font-medium text-gray-900 dark:text-white mb-2">Sources</h5>
                <div className="space-y-2">
                  {agent.output.sources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded text-sm">
                      <div>
                        <span className="font-medium text-gray-900 dark:text-white">{source.title}</span>
                        <span className="text-gray-500 dark:text-gray-400 ml-2">{source.reference}</span>
                      </div>
                      {source.url && (
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentCard;