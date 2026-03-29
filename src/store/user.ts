import { defineStore } from 'pinia'
import { getToken, setToken, removeToken, getUser, setUser, removeUser } from '@/utils/auth'

interface UserState {
  token: string | null
  user: any
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: getToken(),
    user: getUser()
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    username: (state) => state.user?.username || '',
    realName: (state) => state.user?.realName || '',
    roleType: (state) => state.user?.roleType || ''
  },
  
  actions: {
    setTokenInfo(token: string) {
      this.token = token
      setToken(token)
    },
    
    setUserInfo(user: any) {
      this.user = user
      setUser(user)
    },
    
    logout() {
      this.token = null
      this.user = null
      removeToken()
      removeUser()
    }
  }
})
