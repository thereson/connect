// app/composables/useApi.ts
export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase as string
  const token = useCookie<string | null>('auth_token')

  // One helper that does the actual fetch
  async function request(url: string, method: string, body?: any): Promise<any> {
    try {
      return await $fetch(baseURL + url, {
        method,
        body,
        credentials: 'include',          // send/receive cookies
        headers: token.value
          ? { Authorization: `Bearer ${token.value}` }
          : {},
      })
    } catch (e: any) {
      const message = 
        e?.data?.message || e?.message || 'Something went wrong'
      throw new Error(message)
    }
  }

  // The four methods you actually use
  return {
    get: (url: string) => request(url, 'GET'),
    post: (url: string, body?: any) => request(url, 'POST', body),
    put: (url: string, body?: any) => request(url, 'PUT', body),
    del: (url: string) => request(url, 'DELETE'),
  }
}