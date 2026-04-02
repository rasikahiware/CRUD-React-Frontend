// frontend/src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { EmployeeList } from './components/EmployeeList';
import EmployeeDetails from './pages/EmployeeDetails';
import { EmployeeForm } from './components/EmployeeForm';
import EmployeeEdit from './pages/EmployeeEdit';

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Dashboard />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/create" element={<EmployeeForm />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />
            <Route path="/employees/edit/:id" element={<EmployeeEdit />} /> 
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;