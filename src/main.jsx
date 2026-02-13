import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { QuizProvider } from './context/QuizContext';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QuizProvider>
      <App />
    </QuizProvider>
  </React.StrictMode>
);
