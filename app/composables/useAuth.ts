// app/composables/useAuth.ts
export const useAuth = () => {
  const token = useCookie<string | null>('auth_token')
  const authEmail = useCookie<string | null>('auth_email')

  const isAuthed = computed(() => !!token.value)

  const signin = (email: string, t: string) => {
    token.value = t
    authEmail.value = email
  }

  const signup = (email: string, t: string) => {
    token.value = t
    authEmail.value = email
  }

  const signout = () => {
    token.value = null
    authEmail.value = null
  }

  return { isAuthed, authEmail, signin, signup, signout }
}