import { create } from "zustand"
import { persist } from "zustand/middleware"
import Cookies from "js-cookie"

interface MerchantUser {
  id: string;
  name: string;
  email: string;
  businessName: string;
  businessUrl: string;
  phone: string;
}

interface AuthState {
  user: MerchantUser | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: MerchantUser, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        Cookies.set('token', token, { expires: 7 }) // Secure token in cookie
        set({ user, token, isAuthenticated: true })
      },
      logout: () => {
        Cookies.remove('token')
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'auth-storage',
      // We only persist the user object to localStorage, not the token (which is in cookies)
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)
