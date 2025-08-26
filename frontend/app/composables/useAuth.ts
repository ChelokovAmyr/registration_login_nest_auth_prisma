import { ref } from 'vue'
import { useFetch } from '#app'

const API_URL = 'http://localhost:3000' // адрес твоего Nest-сервера

export const useAuth = () => {
  const token = ref<string | null>(null)
  const user = ref<any>(null)
  const error = ref<string | null>(null)

  const register = async (email: string, password: string) => {
    try {
      error.value = null
      const { data, error: fetchError } = await useFetch(`${API_URL}/auth/register`, {
        method: 'POST',
        body: { email, password },
      })
      if (fetchError.value) throw fetchError.value
      return data.value
    } catch (e: any) {
      error.value = e.message
    }
  }

  const login = async (email: string, password: string) => {
    try {
      error.value = null
      const { data, error: fetchError } = await useFetch(`${API_URL}/auth/login`, {
        method: 'POST',
        body: { email, password },
      })
      if (fetchError.value) throw fetchError.value
      token.value = data.value?.access_token || null
      return token.value
    } catch (e: any) {
      error.value = e.message
    }
  }

  return { token, user, error, register, login }
}
