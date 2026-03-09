import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import { AuthProvider } from './pages/authContext';
import UsersPage from './pages/UsersPage';
import PaymentsPage from './pages/PaymentsPage';
import RoomRegistration from './pages/Roomregistration';
import PaymentsTable from './pages/PaymentsTable';
import VacancyChecker from './pages/VacancyChecker';
import AddUserPage from './pages/AddUserPage';

function Layout() {
  const location = useLocation();

  // hide navbar on login page
  const hideNavbar = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/registration" element={<RegistrationPage />} />
        <Route path="/userspage" element={<UsersPage />} />
        <Route path="/payment" element={<PaymentsPage />} />
        <Route path="/roomregister" element={<RoomRegistration />} />
        <Route path="/paymentview" element={<PaymentsTable />} />
        <Route path="/vaccany" element={<VacancyChecker />} />
        <Route path="/adduser" element={<AddUserPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
