import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Overview from './pages/Overview';
import Charts from './pages/Charts';
import Table from './pages/Table';
import Insights from './pages/Insights';

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/table" element={<Table />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="*" element={<Overview />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
