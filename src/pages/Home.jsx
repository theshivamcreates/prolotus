import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useAppStore from '../store/useAppStore'
import Navbar from '../sections/Navbar'
import HeroSection from '../sections/HeroSection'
import SocialProofStrip from '../sections/SocialProofStrip'
import AboutSection from '../sections/AboutSection'
import ServicesSection from '../sections/ServicesSection'
import WhyChooseUs from '../sections/WhyChooseUs'
import GallerySection from '../sections/GallerySection'
import TestimonialsSection from '../sections/TestimonialsSection'
import WhatsAppCTA from '../sections/WhatsAppCTA'
import Footer from '../sections/Footer'
import MobileStickyCTA from '../components/MobileStickyCTA'

export default function Home() {
  const { services, gallery, testimonials } = useAppStore()

  useEffect(() => {
    // Recalculate ScrollTrigger positions when async data loads and expands the DOM
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 200)
    return () => clearTimeout(timer)
  }, [services, gallery, testimonials])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    
    gsap.ticker.lagSmoothing(0, 0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000)
      })
    }
  }, [])

  return (
    <main>
      <Navbar />
      <HeroSection />
      <SocialProofStrip />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <GallerySection />
      <TestimonialsSection />
      <WhatsAppCTA />
      <Footer />
      <MobileStickyCTA />
    </main>
  )
}
