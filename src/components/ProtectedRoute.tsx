import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '~/contexts/app.context'

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated } = useContext(AppContext)

  if (!isAuthenticated) {
    return <Navigate to='/dangnhap' replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
