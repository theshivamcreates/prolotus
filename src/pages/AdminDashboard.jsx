import { useState, useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Type, Wrench, Image, Star, Phone, Palette, LogOut, Menu, X, Download
} from 'lucide-react'
import useAppStore from '../store/useAppStore'

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero', icon: Type },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'testimonials', label: 'Testimonials', icon: Star },
  { id: 'contact', label: 'Contact', icon: Phone },
]

// --- Mini form components ---
function HeroEditor({ data, onChange }) {
  return (
    <div className="flex flex-col gap-4">
      {['headline', 'subtext', 'ctaPrimary', 'ctaSecondary', 'trustLine', 'badge'].map(key => (
        <div key={key}>
          <label className="block text-xs font-sans text-white/40 uppercase tracking-widest mb-1">{key}</label>
          <input
            className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors"
            value={data?.[key] || ''}
            onChange={e => onChange({ ...data, [key]: e.target.value })}
          />
        </div>
      ))}
    </div>
  )
}

function ServicesEditor({ data, onChange }) {
  const update = (i, field, value) => {
    const next = [...data]
    next[i] = { ...next[i], [field]: value }
    onChange(next)
  }
  const add = () => onChange([...data, { id: Date.now(), title: '', price: '', desc: '', image: '', whatsappText: '', visible: true }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))

  return (
    <div className="flex flex-col gap-6">
      {data.map((s, i) => (
        <div key={s.id} className="border border-[#2A2A2A] rounded-xl p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-white/60 text-xs font-sans">Service #{i + 1}</span>
            <div className="flex gap-2">
              <button onClick={() => update(i, 'visible', !s.visible)} className="text-xs px-3 py-1 rounded-lg border border-[#2A2A2A] text-white/40 hover:text-gold">
                {s.visible ? 'Visible' : 'Hidden'}
              </button>
              <button onClick={() => remove(i)} className="text-xs px-3 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">Remove</button>
            </div>
          </div>
          {['title', 'price', 'desc', 'image', 'whatsappText'].map(field => (
            <div key={field}>
              <label className="block text-xs text-white/30 mb-1 capitalize">{field}</label>
              {field === 'desc' ? (
                <textarea
                  rows={2}
                  className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-sm px-3 py-2 rounded-xl outline-none transition-colors resize-none"
                  value={s[field] || ''}
                  onChange={e => update(i, field, e.target.value)}
                />
              ) : (
                <input
                  className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-sm px-3 py-2 rounded-xl outline-none transition-colors"
                  value={s[field] || ''}
                  onChange={e => update(i, field, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      ))}
      <button onClick={add} className="py-2.5 rounded-xl border border-dashed border-gold/40 text-gold text-sm font-sans hover:bg-gold/5 transition-colors">
        + Add Service
      </button>
    </div>
  )
}

function GalleryEditor({ data, onChange }) {
  const update = (i, field, value) => { const next = [...data]; next[i] = { ...next[i], [field]: value }; onChange(next) }
  const add = () => onChange([...data, { id: Date.now(), category: 'Haircuts', image: '', alt: '' }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const categories = ['Haircuts', 'Fades', 'Beards', 'Interior']

  return (
    <div className="flex flex-col gap-4">
      {data.map((item, i) => (
        <div key={item.id} className="border border-[#2A2A2A] rounded-xl p-4 flex flex-col gap-3">
          <div className="flex justify-between">
            <span className="text-white/40 text-xs">Item #{i + 1}</span>
            <button onClick={() => remove(i)} className="text-xs text-red-400 hover:text-red-300">Remove</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-white/30 mb-1">Image Path</label>
              <input className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-xs px-3 py-2 rounded-xl outline-none" value={item.image || ''} onChange={e => update(i, 'image', e.target.value)} placeholder="/images/gallery/gallery-01.webp" />
            </div>
            <div>
              <label className="block text-xs text-white/30 mb-1">Category</label>
              <select className="w-full bg-[#121212] border border-[#2A2A2A] text-white text-xs px-3 py-2 rounded-xl outline-none" value={item.category} onChange={e => update(i, 'category', e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <input className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-xs px-3 py-2 rounded-xl outline-none" value={item.alt || ''} onChange={e => update(i, 'alt', e.target.value)} placeholder="Alt text for image" />
        </div>
      ))}
      <button onClick={add} className="py-2.5 rounded-xl border border-dashed border-gold/40 text-gold text-sm font-sans hover:bg-gold/5 transition-colors">+ Add Gallery Item</button>
    </div>
  )
}

function TestimonialsEditor({ data, onChange }) {
  const update = (i, field, value) => { const next = [...data]; next[i] = { ...next[i], [field]: value }; onChange(next) }
  const add = () => onChange([...data, { id: Date.now(), name: '', rating: 5, text: '', visible: true }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))

  return (
    <div className="flex flex-col gap-4">
      {data.map((t, i) => (
        <div key={t.id} className="border border-[#2A2A2A] rounded-xl p-4 flex flex-col gap-3">
          <div className="flex justify-between">
            <input className="bg-transparent text-white text-sm font-sans outline-none" value={t.name} onChange={e => update(i, 'name', e.target.value)} placeholder="Client name" />
            <div className="flex gap-2">
              <button onClick={() => update(i, 'visible', !t.visible)} className="text-xs px-2 py-0.5 rounded border border-[#2A2A2A] text-white/40 hover:text-gold">{t.visible ? 'Visible' : 'Hidden'}</button>
              <button onClick={() => remove(i)} className="text-xs text-red-400">Remove</button>
            </div>
          </div>
          <textarea rows={3} className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-sm px-3 py-2 rounded-xl outline-none resize-none" value={t.text} onChange={e => update(i, 'text', e.target.value)} placeholder="Review text..." />
          <div className="flex items-center gap-2">
            <label className="text-xs text-white/30">Rating</label>
            <input type="number" min={1} max={5} className="w-16 bg-[#121212] border border-[#2A2A2A] text-white text-sm px-2 py-1 rounded-lg outline-none" value={t.rating} onChange={e => update(i, 'rating', Number(e.target.value))} />
          </div>
        </div>
      ))}
      <button onClick={add} className="py-2.5 rounded-xl border border-dashed border-gold/40 text-gold text-sm font-sans hover:bg-gold/5 transition-colors">+ Add Review</button>
    </div>
  )
}

function ContactEditor({ data, onChange }) {
  const fields = ['phone', 'whatsapp', 'address', 'instagram']
  return (
    <div className="flex flex-col gap-4">
      {fields.map(field => (
        <div key={field}>
          <label className="block text-xs text-white/30 mb-1 capitalize">{field}</label>
          <input className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors" value={data?.[field] || ''} onChange={e => onChange({ ...data, [field]: e.target.value })} />
        </div>
      ))}
      <div>
        <label className="block text-xs text-white/30 mb-2">Hours</label>
        {(data?.hours || []).map((h, i) => (
          <div key={i} className="grid grid-cols-2 gap-2 mb-2">
            <input className="bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-xs px-3 py-2 rounded-lg outline-none" value={h.day} onChange={e => { const next = [...(data?.hours || [])]; next[i] = { ...next[i], day: e.target.value }; onChange({ ...data, hours: next }) }} />
            <input className="bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white text-xs px-3 py-2 rounded-lg outline-none" value={h.time} onChange={e => { const next = [...(data?.hours || [])]; next[i] = { ...next[i], time: e.target.value }; onChange({ ...data, hours: next }) }} />
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Main Admin Dashboard ---
export default function AdminDashboard() {
  const navigate = useNavigate()
  const { siteConfig, services, gallery, testimonials, setSiteData } = useAppStore()
  const [activeTab, setActiveTab] = useState('hero')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [saved, setSaved] = useState(false)

  // Local editable state
  const [heroData, setHeroData] = useState(null)
  const [servicesData, setServicesData] = useState(null)
  const [galleryData, setGalleryData] = useState(null)
  const [testimonialsData, setTestimonialsData] = useState(null)
  const [contactData, setContactData] = useState(null)

  useEffect(() => {
    if (siteConfig) {
      setHeroData(siteConfig.hero)
      setContactData(siteConfig.contact)
    }
  }, [siteConfig])
  useEffect(() => { if (services.length) setServicesData(services) }, [services])
  useEffect(() => { if (gallery.length) setGalleryData(gallery) }, [gallery])
  useEffect(() => { if (testimonials.length) setTestimonialsData(testimonials) }, [testimonials])

  if (sessionStorage.getItem('prolotus_admin') !== 'true') return <Navigate to="/admin" replace />

  const handleLogout = () => {
    sessionStorage.removeItem('prolotus_admin')
    navigate('/admin')
  }

  const handleExport = () => {
    const allData = {
      config: { ...siteConfig, hero: heroData, contact: contactData },
      services: servicesData,
      gallery: galleryData,
      testimonials: testimonialsData,
    }
    const files = [
      { name: 'config.json', data: allData.config },
      { name: 'services.json', data: allData.services },
      { name: 'gallery.json', data: allData.gallery },
      { name: 'testimonials.json', data: allData.testimonials },
    ]
    files.forEach(({ name, data }) => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = name
      a.click()
      URL.revokeObjectURL(url)
    })
    // Also update live store
    setSiteData(allData.config, allData.services, allData.gallery, allData.testimonials)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const renderTab = () => {
    if (!heroData || !servicesData || !galleryData || !testimonialsData || !contactData) {
      return <p className="text-white/40 font-sans text-sm">Loading data...</p>
    }
    switch (activeTab) {
      case 'hero': return <HeroEditor data={heroData} onChange={setHeroData} />
      case 'services': return <ServicesEditor data={servicesData} onChange={setServicesData} />
      case 'gallery': return <GalleryEditor data={galleryData} onChange={setGalleryData} />
      case 'testimonials': return <TestimonialsEditor data={testimonialsData} onChange={setTestimonialsData} />
      case 'contact': return <ContactEditor data={contactData} onChange={setContactData} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-primary-DEFAULT flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-60 bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-[#2A2A2A] flex justify-between items-center">
          <span className="font-serif text-xl text-white">Prolotus</span>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/40"><X size={18} /></button>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false) }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-sans transition-all duration-200 text-left ${activeTab === item.id ? 'bg-gold/15 text-gold' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            )
          })}
        </nav>
        <div className="p-4 border-t border-[#2A2A2A]">
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-sans text-white/40 hover:text-red-400 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Topbar */}
        <header className="h-16 border-b border-[#2A2A2A] flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-white/40"><Menu size={20} /></button>
            <h1 className="font-serif text-lg text-white capitalize">{activeTab} Manager</h1>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-primary-DEFAULT text-xs font-semibold font-sans hover:bg-gold-light transition-colors"
          >
            <Download size={13} />
            {saved ? 'Exported!' : 'Export JSONs'}
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-2xl">
            <p className="text-white/30 text-xs font-sans mb-6">
              Edit your content below. Click <span className="text-gold">Export JSONs</span> to download the updated files, then replace them in your <code className="text-white/50">public/data/</code> folder and commit to Git.
            </p>
            {renderTab()}
          </div>
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}
    </div>
  )
}
