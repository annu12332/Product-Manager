import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import MobilePOS from './Products'; 
import CustomerPage from './CustomerPage'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MobilePOS />} />
        
        <Route path="/customers" element={<CustomerPage />} />
      </Routes>
    </Router>
  );
}

export default App;