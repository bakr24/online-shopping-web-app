import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BucketProvider } from './context/BucketContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BucketProvider>
          <App />
        </BucketProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);