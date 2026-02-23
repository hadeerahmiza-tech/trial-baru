import { users } from '../data/mockData.js'

// Simulate async login
export async function login(email, password) {
  await new Promise(r => setTimeout(r, 800))
  const user = users.find(u => u.email === email)
  if (!user) throw new Error('E-mel tidak dijumpai.')
  if (password !== 'password123') throw new Error('Kata laluan tidak sah.')
  return user
}

export async function logout() {
  await new Promise(r => setTimeout(r, 200))
  return true
}

export function getStoredUser() {
  try {
    const raw = sessionStorage.getItem('eatom_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function storeUser(user) {
  sessionStorage.setItem('eatom_user', JSON.stringify(user))
}

export function clearUser() {
  sessionStorage.removeItem('eatom_user')
}
