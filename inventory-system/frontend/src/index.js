import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Global dark background
document.body.style.backgroundColor = '#020c18';
document.body.style.minHeight = '100vh';
document.body.style.margin = '0';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);