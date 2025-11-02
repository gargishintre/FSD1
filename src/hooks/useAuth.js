import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '../store/slices/authSlice'
import { getCurrentUser } from '../services/authService'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth)

  useEffect(() => {
    const loadUser = async () => {
      if (token && !user) {
        try {
          const userData = await getCurrentUser(token)
          dispatch(setUser(userData))
        } catch (error) {
          console.error('Failed to load user:', error)
        }
      }
    }
    loadUser()
  }, [token, user, dispatch])

  return { user, token, isAuthenticated, loading, error }
}
