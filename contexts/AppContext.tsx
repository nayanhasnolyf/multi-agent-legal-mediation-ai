import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Message, MediationSession, SavedReport, AppSettings, Article } from '../types';

interface AppState {
  messages: Message[];
  currentSession: MediationSession | null;
  savedReports: SavedReport[];
  settings: AppSettings;
  articles: Article[];
  isLoading: boolean;
}

type AppAction =
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'START_SESSION'; payload: MediationSession }
  | { type: 'UPDATE_SESSION'; payload: MediationSession }
  | { type: 'COMPLETE_SESSION'; payload: MediationSession }
  | { type: 'SAVE_REPORT'; payload: SavedReport }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOAD_ARTICLES'; payload: Article[] };

const initialState: AppState = {
  messages: [],
  currentSession: null,
  savedReports: [],
  settings: {
    language: 'en',
    theme: 'light',
    voiceEnabled: false,
    privacyOptOut: false,
  },
  articles: [],
  isLoading: false,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };
    case 'START_SESSION':
      return {
        ...state,
        currentSession: action.payload,
      };
    case 'UPDATE_SESSION':
      return {
        ...state,
        currentSession: action.payload,
      };
    case 'COMPLETE_SESSION':
      return {
        ...state,
        currentSession: action.payload,
      };
    case 'SAVE_REPORT':
      return {
        ...state,
        savedReports: [action.payload, ...state.savedReports],
      };
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'LOAD_ARTICLES':
      return {
        ...state,
        articles: action.payload,
      };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}