// src/components/RequireAuth.jsx
import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import api from '../api/apiClient'

const RequireAuth = ({ children }) => {
  const [allowed, setAllowed] = useState(null)
  const location = useLocation()

  useEffect(() => {
    api.get('/auth/me')
      .then(() => setAllowed(true))
      .catch(() => setAllowed(false))
  }, [])

  if (allowed === null) return null
  return allowed ? children : <Navigate to="/login" state={{ from: location }} replace />
}

export default RequireAuth