import { create } from 'zustand'

const useAppStore = create((set) => ({
  // Theme
  isDark: false,
  toggleTheme: () => set((state) => {
    const next = !state.isDark
    if (next) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('prolotus_theme', next ? 'dark' : 'light')
    return { isDark: next }
  }),
  initTheme: () => {
    const saved = localStorage.getItem('prolotus_theme')
    const isDark = saved ? saved === 'dark' : false
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    set({ isDark })
  },

  // Loader
  loaderDone: false,
  setLoaderDone: () => set({ loaderDone: true }),

  // Admin auth
  isAdminAuthed: () => sessionStorage.getItem('prolotus_admin') === 'true',
  adminLogin: () => sessionStorage.setItem('prolotus_admin', 'true'),
  adminLogout: () => sessionStorage.removeItem('prolotus_admin'),

  // Site data (fetched from public/data)
  siteConfig: null,
  services: [],
  testimonials: [],
  gallery: [],
  dataLoaded: false,
  setSiteData: (config, services, testimonials, gallery) =>
    set({ siteConfig: config, services, testimonials, gallery, dataLoaded: true }),
}))

export default useAppStore
