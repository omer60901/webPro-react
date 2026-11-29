import { Routes, Route, Navigate } from 'react-router-dom';
import SignInUp from './pages/SignInUp.jsx';
import Home from './pages/Home.jsx';
import Orders from './pages/Orders.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SignInUp />} />
      <Route path="/home" element={<Home />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
