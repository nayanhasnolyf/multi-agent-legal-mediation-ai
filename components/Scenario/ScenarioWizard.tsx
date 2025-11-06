import React, { useState } from 'react';
import { ChevronRight, RotateCcw, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ScenarioForm {
  situation: string;
  parties: string[];
  desiredOutcome: string;
  urgency: 'low' | 'medium' | 'high';
}

const ScenarioWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ScenarioForm>({
    situation: '',
    parties: ['', ''],
    desiredOutcome: '',
    urgency: 'medium',
  });
  const [reformulations, setReformulations] = useState<string[]>([]);
  const [selectedReformulation, setSelectedReformulation] = useState('');
  const navigate = useNavigate();

  const urgencyOptions = [
    { value: 'low', label: 'Low Priority', description: 'Can wait several weeks' },
    { value: 'medium', label: 'Medium Priority', description: 'Needs resolution within days' },
    { value: 'high', label: 'High Priority', description: 'Urgent - needs immediate attention' },
  ];

  const outcomeOptions = [
    'Monetary compensation',
    'Contract modification',
    'Service delivery',
    'Mutual termination',
    'Continuing relationship',
    'Public apology',
    'Policy change',
    'Other'
  ];

  const addParty = () => {
    setForm({ ...form, parties: [...form.parties, ''] });
  };

  const updateParty = (index: number, value: string) => {
    const newParties = [...form.parties];
    newParties[index] = value;
    setForm({ ...form, parties: newParties });
  };

  const removeParty = (index: number) => {
    if (form.parties.length > 2) {
      const newParties = form.parties.filter((_, i) => i !== index);
      setForm({ ...form, parties: newParties });
    }
  };

  const generateReformulations = async () => {
    // Mock reformulations based on input
    const mockReformulations = [
      `Legal Query 1: Breach of contract dispute between ${form.parties[0]} and ${form.parties[1]} regarding ${form.situation.toLowerCase()}. Seeking ${form.desiredOutcome.toLowerCase()} with ${form.urgency} urgency priority.`,
      `Legal Query 2: Commercial dispute involving service delivery issues. Parties: ${form.parties.join(', ')}. Primary concern: ${form.situation}. Resolution goal: ${form.desiredOutcome}.`,
      `Legal Query 3: Contractual disagreement with performance issues. Subject matter: ${form.situation}. Stakeholders: ${form.parties.join(' and ')}. Desired resolution: ${form.desiredOutcome}.`
    ];
    
    setReformulations(mockReformulations);
    setSelectedReformulation(mockReformulations[0]);
    setStep(3);
  };

  const submitToMediation = () => {
    // Navigate to chat with pre-filled query
    navigate('/', { 
      state: { 
        prefilledQuery: selectedReformulation || reformulations[0] 
      } 
    });
  };

  const reset = () => {
    setStep(1);
    setForm({
      situation: '',
      parties: ['', ''],
      desiredOutcome: '',
      urgency: 'medium',
    });
    setReformulations([]);
    setSelectedReformulation('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-700 text-white p-6">
          <h1 className="text-2xl font-bold mb-2">Scenario Reformulator</h1>
          <p className="text-blue-100">
            Convert your everyday dispute into a legal query for mediation
          </p>
          
          {/* Progress indicator */}
          <div className="flex items-center space-x-4 mt-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${step >= stepNumber 
                    ? 'bg-white text-blue-700' 
                    : 'bg-blue-600 text-blue-200'
                  }
                `}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <ChevronRight 
                    className={step > stepNumber ? 'text-white' : 'text-blue-400'} 
                    size={20} 
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Step 1: Situation Details */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Step 1: Describe Your Situation
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Situation Description *
                    </label>
                    <textarea
                      value={form.situation}
                      onChange={(e) => setForm({ ...form, situation: e.target.value })}
                      placeholder="Describe your dispute in everyday language. What happened? What's the problem?"
                      className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Parties Involved *
                    </label>
                    {form.parties.map((party, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={party}
                          onChange={(e) => updateParty(index, e.target.value)}
                          placeholder={`Party ${index + 1} (e.g., Individual, Company, Organization)`}
                          className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          required
                        />
                        {form.parties.length > 2 && (
                          <button
                            type="button"
                            onClick={() => removeParty(index)}
                            className="px-3 py-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addParty}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      + Add Another Party
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!form.situation.trim() || form.parties.some(p => !p.trim())}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Next: Desired Outcome
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Desired Outcome & Urgency */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Step 2: Desired Outcome & Urgency
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      What do you hope to achieve? *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      {outcomeOptions.map((outcome) => (
                        <label key={outcome} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="desiredOutcome"
                            value={outcome}
                            checked={form.desiredOutcome === outcome}
                            onChange={(e) => setForm({ ...form, desiredOutcome: e.target.value })}
                            className="text-blue-600"
                          />
                          <span className="text-gray-700 dark:text-gray-300">{outcome}</span>
                        </label>
                      ))}
                    </div>
                    {form.desiredOutcome === 'Other' && (
                      <input
                        type="text"
                        placeholder="Please specify..."
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white mt-2"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Urgency Level *
                    </label>
                    <div className="space-y-3">
                      {urgencyOptions.map((option) => (
                        <label key={option.value} className="flex items-start space-x-3 cursor-pointer p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="radio"
                            name="urgency"
                            value={option.value}
                            checked={form.urgency === option.value}
                            onChange={(e) => setForm({ ...form, urgency: e.target.value as any })}
                            className="text-blue-600 mt-1"
                          />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {option.label}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {option.description}
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={generateReformulations}
                  disabled={!form.desiredOutcome}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Generate Legal Queries
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Select Reformulation */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Step 3: Select Legal Query Format
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Choose the legal query format that best represents your situation, or edit one to make it more accurate.
                </p>
                
                <div className="space-y-4">
                  {reformulations.map((reformulation, index) => (
                    <label key={index} className="block">
                      <div className={`
                        p-4 border-2 rounded-lg cursor-pointer transition-colors
                        ${selectedReformulation === reformulation
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }
                      `}>
                        <div className="flex items-start space-x-3">
                          <input
                            type="radio"
                            name="reformulation"
                            value={reformulation}
                            checked={selectedReformulation === reformulation}
                            onChange={(e) => setSelectedReformulation(e.target.value)}
                            className="text-blue-600 mt-1"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900 dark:text-white mb-1">
                              Option {index + 1}
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              {reformulation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                {selectedReformulation && (
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Edit Selected Query (Optional)
                    </label>
                    <textarea
                      value={selectedReformulation}
                      onChange={(e) => setSelectedReformulation(e.target.value)}
                      className="w-full h-24 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <div className="space-x-3">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={reset}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors flex items-center space-x-2"
                  >
                    <RotateCcw size={16} />
                    <span>Start Over</span>
                  </button>
                </div>
                <button
                  onClick={submitToMediation}
                  disabled={!selectedReformulation}
                  className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  <Send size={16} />
                  <span>Start Mediation</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScenarioWizard;