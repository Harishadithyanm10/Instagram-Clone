// src/PrivateRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from './hooks/useAuth';

function PrivateRoute({ children }) {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', marginTop: '40px' }}>Loading...</div>;
  }

  return authenticated ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
