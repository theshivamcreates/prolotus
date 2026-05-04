import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import LoaderIntro from './sections/LoaderIntro'
import CustomCursor from './components/CustomCursor'
import TransitionScribble from './components/TransitionScribble'
import useAppStore from './store/useAppStore'
import useSiteData from './hooks/useSiteData'

export default function App() {
  const { initTheme, loaderDone } = useAppStore()
  useSiteData()

  useEffect(() => {
    initTheme()
  }, [initTheme])

  // Check session for loader
  const hasShownLoader = sessionStorage.getItem('prolotus_loader_shown')

  return (
    <BrowserRouter>
      <CustomCursor />
      <TransitionScribble />
      {!hasShownLoader && <LoaderIntroWrapper />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

function LoaderIntroWrapper() {
  const { loaderDone } = useAppStore()

  useEffect(() => {
    if (loaderDone) {
      sessionStorage.setItem('prolotus_loader_shown', 'true')
    }
  }, [loaderDone])

  return <LoaderIntro />
}
