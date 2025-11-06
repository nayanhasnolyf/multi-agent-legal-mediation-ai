import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Play, BookOpen, Users, Scale, Search, Lightbulb, Eye } from 'lucide-react';

const HelpPage: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>('getting-started');
  const [currentTutorialStep, setCurrentTutorialStep] = useState(0);

  const faqItems = [
    {
      id: 'getting-started',
      question: 'How do I start a mediation session?',
      answer: 'Simply describe your dispute in the main chat interface or paste a courtroom transcript. NayAI will automatically start the mediation pipeline with our specialized agents.',
    },
    {
      id: 'agents-explained',
      question: 'What do the different agents do?',
      answer: 'Each agent has a specific role: Aarya analyzes arguments and facts, Lex finds relevant laws, Samvid maps interests, Pragya generates options, Nyaya evaluates fairness, and Justina provides the final mediation report.',
    },
    {
      id: 'legal-advice',
      question: 'Is this legal advice?',
      answer: 'No, NayAI provides mediation assistance and information for educational purposes only. This is not legal advice. Always consult qualified legal counsel for legal decisions.',
    },
    {
      id: 'accuracy',
      question: 'How accurate are the recommendations?',
      answer: 'Our AI agents use established legal principles and precedents, but recommendations should be reviewed by legal professionals. Confidence scores help you understand the reliability of each analysis.',
    },
    {
      id: 'privacy',
      question: 'What happens to my data?',
      answer: 'You can opt out of data logging in settings. When enabled, anonymized data helps improve our mediation algorithms. Personal information is never shared without consent.',
    },
  ];

  const tutorialSteps = [
    {
      title: 'Welcome to NayAI',
      content: 'NayAI is an AI-powered mediation platform that helps resolve disputes through a structured, multi-agent approach.',
      icon: Users,
    },
    {
      title: 'Starting a Mediation',
      content: 'Describe your dispute in plain language or use the Scenario Wizard to convert everyday situations into legal queries.',
      icon: Play,
    },
    {
      title: 'Understanding Agents',
      content: 'Six specialized agents analyze different aspects: facts, laws, interests, options, fairness, and final recommendations.',
      icon: Search,
    },
    {
      title: 'Exploring Articles',
      content: 'Use the Article Explorer to understand constitutional provisions and their relevance to dispute resolution.',
      icon: BookOpen,
    },
    {
      title: 'Saving Reports',
      content: 'Bookmark important mediation reports, add personal notes, and export them as PDFs for future reference.',
      icon: BookOpen,
    },
  ];

  const agents = [
    {
      name: 'Aarya',
      role: 'Argument Analysis Agent',
      icon: Search,
      description: 'Analyzes facts, creates timelines, and identifies contradictions in dispute narratives.',
      example: 'Identifies key facts like contract dates, payment delays, and conflicting statements from parties.',
    },
    {
      name: 'Lex',
      role: 'Legal Retrieval Agent', 
      icon: BookOpen,
      description: 'Retrieves relevant laws, constitutional articles, and legal precedents.',
      example: 'Finds applicable sections from Indian Contract Act, relevant case law, and constitutional provisions.',
    },
    {
      name: 'Samvid',
      role: 'Interest Mapping Agent',
      icon: Eye,
      description: 'Maps underlying motivations, interests, and potential areas of compromise.',
      example: 'Identifies that both parties want to preserve business relationship and avoid litigation costs.',
    },
    {
      name: 'Pragya',
      role: 'Option Generator Agent',
      icon: Lightbulb,
      description: 'Generates multiple settlement options with different terms and approaches.',
      example: 'Creates options like partial payment plans, service remedies, or mutual contract termination.',
    },
    {
      name: 'Nyaya',
      role: 'Fairness Evaluation Agent',
      icon: Scale,
      description: 'Evaluates options on legality, fairness, and social acceptance criteria.',
      example: 'Scores each settlement option on legal compliance, fairness to all parties, and social acceptance.',
    },
    {
      name: 'Justina',
      role: 'Mediator Output Agent',
      icon: Users,
      description: 'Synthesizes all analysis into final mediation report with recommendations.',
      example: 'Provides comprehensive report with recommended settlement, reasoning, and next steps.',
    },
  ];

  const toggleSection = (sectionId: string) => {
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Help & Tutorial
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Learn how to use NayAI for effective dispute resolution
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tutorial Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Tutorial */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 border-b dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Quick Tutorial
              </h2>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Step {currentTutorialStep + 1} of {tutorialSteps.length}
                  </span>
                  <div className="flex space-x-1">
                    {tutorialSteps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          index <= currentTutorialStep
                            ? 'bg-blue-600'
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                  <div
                    className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                    style={{ width: `${((currentTutorialStep + 1) / tutorialSteps.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  {React.createElement(tutorialSteps[currentTutorialStep].icon, {
                    size: 32,
                    className: 'text-blue-600 dark:text-blue-400'
                  })}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {tutorialSteps[currentTutorialStep].title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {tutorialSteps[currentTutorialStep].content}
                </p>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentTutorialStep(Math.max(0, currentTutorialStep - 1))}
                  disabled={currentTutorialStep === 0}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentTutorialStep(Math.min(tutorialSteps.length - 1, currentTutorialStep + 1))}
                  disabled={currentTutorialStep === tutorialSteps.length - 1}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {currentTutorialStep === tutorialSteps.length - 1 ? 'Complete' : 'Next'}
                </button>
              </div>
            </div>
          </div>

          {/* Agent Guide */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-green-50 dark:bg-green-900/30 border-b dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                AI Agents Explained
              </h2>
            </div>
            <div className="p-6">
              <div className="grid gap-4">
                {agents.map((agent) => (
                  <div key={agent.name} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        {React.createElement(agent.icon, {
                          size: 20,
                          className: 'text-blue-600 dark:text-blue-400'
                        })}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {agent.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {agent.role}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                          {agent.description}
                        </p>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            <strong>Example:</strong> {agent.example}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/30 border-b dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="divide-y dark:divide-gray-700">
              {faqItems.map((item) => (
                <div key={item.id}>
                  <button
                    onClick={() => toggleSection(item.id)}
                    className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {item.question}
                      </span>
                      {openSection === item.id ? (
                        <ChevronDown className="text-gray-500" size={20} />
                      ) : (
                        <ChevronRight className="text-gray-500" size={20} />
                      )}
                    </div>
                  </button>
                  {openSection === item.id && (
                    <div className="px-4 pb-4">
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
              Important Legal Disclaimer
            </h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              NayAI provides mediation assistance and legal information for educational purposes only. 
              This is not legal advice. Always consult with qualified legal professionals for legal decisions.
              The platform's recommendations should be reviewed by legal experts before implementation.
            </p>
          </div>

          {/* Contact Support */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Need More Help?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              If you can't find the answer you're looking for, we're here to help.
            </p>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;