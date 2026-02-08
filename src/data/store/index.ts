/**
 * Redux Store Configuration
 * With Redux Persist for offline data caching
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import { MMKV } from 'react-native-mmkv';

// Import reducers
import authReducer from './slices/authSlice';
import patientReducer from './slices/patientSlice';
import emergencyReducer from './slices/emergencySlice';
import chatReducer from './slices/chatSlice';

// MMKV Storage for Redux Persist
const storage = new MMKV();

const mmkvStorage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    storage.delete(key);
    return Promise.resolve();
  },
};

const rootReducer = combineReducers({
  auth: authReducer,
  patient: patientReducer,
  emergency: emergencyReducer,
  chat: chatReducer,
});

const persistConfig = {
  key: 'root',
  storage: mmkvStorage,
  // Whitelist slices that should be persisted offline
  whitelist: ['auth', 'emergency'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
