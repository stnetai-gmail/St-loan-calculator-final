// Polyfill for Array.prototype.toSorted (added for StackBlitz compatibility)
if (!Array.prototype.toSorted) {
  // @ts-ignore
  Array.prototype.toSorted = function(compareFn){ return Array.prototype.slice.call(this).sort(compareFn); } 
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
