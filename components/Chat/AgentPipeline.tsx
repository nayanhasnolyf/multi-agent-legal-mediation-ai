import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MediationSession, Agent } from '../../types';
import { processAgent, generateFinalReport } from '../../services/mockApi';
import { useAppContext } from '../../contexts/AppContext';
import AgentCard from './AgentCard';
import FinalReportCard from './FinalReportCard';

interface AgentPipelineProps {
  session: MediationSession;
}

const AgentPipeline: React.FC<AgentPipelineProps> = ({ session: initialSession }) => {
  const [session, setSession] = useState(initialSession);
  const [currentAgentIndex, setCurrentAgentIndex] = useState(0);
  const { dispatch } = useAppContext();

  useEffect(() => {
    if (session.status === 'processing') {
      processAgentsSequentially();
    }
  }, []);

  const processAgentsSequentially = async () => {
    const updatedAgents = [...session.agents];
    
    for (let i = 0; i < updatedAgents.length; i++) {
      setCurrentAgentIndex(i);
      
      // Set current agent to processing
      updatedAgents[i] = { ...updatedAgents[i], status: 'processing' };
      const updatedSession = { ...session, agents: updatedAgents };
      setSession(updatedSession);
      dispatch({ type: 'UPDATE_SESSION', payload: updatedSession });

      // Process agent
      try {
        const processedAgent = await processAgent(updatedAgents[i].id, session.id);
        updatedAgents[i] = processedAgent;
        
        const newSession = { ...session, agents: updatedAgents };
        setSession(newSession);
        dispatch({ type: 'UPDATE_SESSION', payload: newSession });
      } catch (error) {
        updatedAgents[i] = { ...updatedAgents[i], status: 'error' };
        const errorSession = { ...session, agents: updatedAgents };
        setSession(errorSession);
        dispatch({ type: 'UPDATE_SESSION', payload: errorSession });
      }
    }

    // Generate final report
    try {
      const finalReport = await generateFinalReport(session.id);
      const completedSession = {
        ...session,
        agents: updatedAgents,
        status: 'complete' as const,
        finalReport
      };
      setSession(completedSession);
      dispatch({ type: 'COMPLETE_SESSION', payload: completedSession });
    } catch (error) {
      console.error('Failed to generate final report:', error);
    }
  };

  return (
    <div className="mt-6 space-y-4">
      {/* Pipeline Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border dark:border-gray-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Mediation Pipeline
        </h3>
        
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {session.agents.map((agent, index) => (
            <div key={agent.id} className="flex items-center space-x-2 min-w-0">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
                ${agent.status === 'complete' ? 'bg-green-500 text-white' :
                  agent.status === 'processing' ? 'bg-blue-500 text-white animate-pulse' :
                  agent.status === 'error' ? 'bg-red-500 text-white' :
                  'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                }
              `}>
                {agent.name.charAt(0)}
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                {agent.name}
              </span>
              {index < session.agents.length - 1 && (
                <div className={`w-8 h-0.5 ${
                  agent.status === 'complete' ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Agent Cards */}
      <AnimatePresence mode="popLayout">
        {session.agents.map((agent, index) => (
          agent.status !== 'pending' && (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <AgentCard agent={agent} />
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Final Report */}
      {session.status === 'complete' && session.finalReport && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <FinalReportCard report={session.finalReport} sessionId={session.id} />
        </motion.div>
      )}
    </div>
  );
};

export default AgentPipeline;