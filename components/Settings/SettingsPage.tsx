import React from 'react';
import { Globe, Moon, Sun, Mic, MicOff, Shield, ShieldOff } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const SettingsPage: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleSettingChange = (key: keyof typeof state.settings, value: any) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { [key]: value } });
  };

  const settingSections = [
    {
      title: 'Language & Region',
      icon: Globe,
      settings: [
        {
          key: 'language' as const,
          label: 'Language',
          description: 'Choose your preferred language for the interface',
          type: 'select' as const,
          options: [
            { value: 'en', label: 'English' },
            { value: 'hi', label: 'हिंदी (Hindi)' }
          ]
        }
      ]
    },
    {
      title: 'Appearance',
      icon: state.settings.theme === 'dark' ? Moon : Sun,
      settings: [
        {
          key: 'theme' as const,
          label: 'Theme',
          description: 'Choose between light and dark mode',
          type: 'select' as const,
          options: [
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' }
          ]
        }
      ]
    },
    {
      title: 'Accessibility',
      icon: state.settings.voiceEnabled ? Mic : MicOff,
      settings: [
        {
          key: 'voiceEnabled' as const,
          label: 'Voice Input/Output',
          description: 'Enable voice input and text-to-speech features',
          type: 'toggle' as const
        }
      ]
    },
    {
      title: 'Privacy',
      icon: state.settings.privacyOptOut ? ShieldOff : Shield,
      settings: [
        {
          key: 'privacyOptOut' as const,
          label: 'Opt out of data logging',
          description: 'Prevent your mediation sessions from being logged for improvement purposes',
          type: 'toggle' as const
        }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Customize your NayAI experience
        </p>
      </div>

      <div className="space-y-6">
        {settingSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 border-b dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <section.icon className="text-blue-600 dark:text-blue-400" size={20} />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {section.title}
                </h2>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              {section.settings.map((setting) => (
                <div key={setting.key} className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {setting.label}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {setting.description}
                    </p>
                  </div>
                  
                  <div className="ml-6">
                    {setting.type === 'toggle' && (
                      <button
                        onClick={() => handleSettingChange(setting.key, !state.settings[setting.key])}
                        className={`
                          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                          ${state.settings[setting.key] 
                            ? 'bg-blue-600' 
                            : 'bg-gray-200 dark:bg-gray-600'
                          }
                        `}
                      >
                        <span className="sr-only">{setting.label}</span>
                        <span
                          className={`
                            inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                            ${state.settings[setting.key] ? 'translate-x-6' : 'translate-x-1'}
                          `}
                        />
                      </button>
                    )}
                    
                    {setting.type === 'select' && (
                      <select
                        value={state.settings[setting.key] as string}
                        onChange={(e) => handleSettingChange(setting.key, e.target.value)}
                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      >
                        {setting.options?.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Information */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
        <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
          About Settings
        </h2>
        <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <p>
            <strong>Language:</strong> Interface language changes will take effect immediately. Hindi support includes right-to-left text and localized date formats.
          </p>
          <p>
            <strong>Voice Features:</strong> Uses Web Speech API for voice input and synthesis. Requires microphone permissions and modern browser support.
          </p>
          <p>
            <strong>Privacy:</strong> When opted out of logging, your mediation sessions won't be stored for analysis or improvement purposes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;