import { getStorage } from "./storage"

export async function authenticateUser(email: string, password: string) {
  await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate network delay

  const storage = getStorage()
  const user = storage.getById("users", email)

  if (!user || user.password !== password) {
    throw new Error("Credenciales inválidas")
  }

  return user.user
}

export async function getUserByEmail(email: string) {
  const storage = getStorage()
  const user = storage.getById("users", email)
  return user ? user.user : null
}
