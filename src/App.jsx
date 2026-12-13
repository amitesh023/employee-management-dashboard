import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';

export default function App() {
  return (
    <>
      <header>
        <strong>Employee Dashboard</strong>
        <nav>
          <NavLink to="/employees" end>Employees</NavLink>
          <NavLink to="/employees/add">Add employee</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/add" element={<AddEmployee />} />
          <Route path="*" element={<Navigate to="/employees" replace />} />
        </Routes>
      </main>
    </>
  );
}
