import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import ClientDashboard from './pages/ClientDashboard'
import CreateTicket from './pages/CreateTicket'
import Profile from './pages/Profile'
import TicketDetail from './pages/TicketDetail'
import ITStaffDashboard from './pages/ITStaffDashboard'
import ITStaffResolved from './pages/ITStaffResolved'
import Support from './pages/Support'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminTickets from './pages/AdminTickets'
import ProtectedRoute from './components/ProtectedRoute'
import { Navigate } from 'react-router-dom'
import './App.css'
import './styles/responsive.css'

export default function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><ClientDashboard /></ProtectedRoute>} />
          <Route path="/create-ticket" element={<ProtectedRoute><CreateTicket /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/ticket/:id" element={<ProtectedRoute><TicketDetail /></ProtectedRoute>} />
          <Route path="/it-dashboard" element={<ProtectedRoute role="it_staff"><ITStaffDashboard /></ProtectedRoute>} />
          <Route path="/it-resolved" element={<ProtectedRoute role="it_staff"><ITStaffResolved /></ProtectedRoute>} />
          <Route path="/support" element={<Support />} />
          <Route path="/admin-dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin-users" element={<ProtectedRoute role="admin"><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin-tickets" element={<ProtectedRoute role="admin"><AdminTickets /></ProtectedRoute>} />
        </Routes>
    </BrowserRouter>
  )
}