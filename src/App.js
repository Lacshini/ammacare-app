import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import SymptomChecker from './screens/SymptomChecker';
import PHCFinder from './screens/PHCFinder';
import AshaConnect from './screens/AshaConnect';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/symptoms" element={<SymptomChecker />} />
          <Route path="/phc" element={<PHCFinder />} />
          <Route path="/asha" element={<AshaConnect />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
