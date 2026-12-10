/**
 * PLACEHOLDER authentication for the proof of concept.
 *
 * Accepts any email address and password and keeps a fake session in
 * sessionStorage. Replace it with the real identity provider (for example
 * NHS login, Azure AD / Entra ID or the CMS's own auth) when the CMS is built.
 */
import { ref, computed } from 'vue'

const STORAGE_KEY = 'pef-demo-user'
const user = ref(JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null'))

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value)

  async function login(email, password) {
    await new Promise((r) => setTimeout(r, 300))
    if (!email || !password) throw new Error('Enter your email address and password')
    user.value = {
      email,
      name: email.split('@')[0].replace(/[._]/g, ' '),
      role: 'editor'
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
  }

  function logout() {
    user.value = null
    sessionStorage.removeItem(STORAGE_KEY)
  }

  return { user, isAuthenticated, login, logout }
}
