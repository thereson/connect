// app/middleware/auth.global.ts
export default defineNuxtRouteMiddleware((to) => {
  const { isAuthed } = useAuth()

  const publicRoutes = ['/landing', '/auth/signin', '/auth/signup']
  const isPublic = publicRoutes.some(r => to.path === r || to.path.startsWith(r + '/'))

  // if (!isAuthed.value && !isPublic) {
  //   return navigateTo('/auth/signin')
  // }

  // if (isAuthed.value && to.path.startsWith('/auth/')) {
  //   return navigateTo('/')
  // }
})