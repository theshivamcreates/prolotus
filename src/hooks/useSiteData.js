import { useEffect } from 'react'
import useAppStore from '../store/useAppStore'

export default function useSiteData() {
  const { dataLoaded, setSiteData } = useAppStore()

  useEffect(() => {
    if (dataLoaded) return
    Promise.all([
      fetch('/data/config.json').then(r => r.json()),
      fetch('/data/services.json').then(r => r.json()),
      fetch('/data/testimonials.json').then(r => r.json()),
      fetch('/data/gallery.json').then(r => r.json()),
    ]).then(([config, services, testimonials, gallery]) => {
      setSiteData(config, services, testimonials, gallery)
    }).catch(err => console.error('Failed to load site data:', err))
  }, [dataLoaded, setSiteData])
}
