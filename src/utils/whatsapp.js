export const getWhatsAppLink = (number, text = '') => {
  const base = `https://wa.me/${number}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}

export const getDefaultWALink = (text = "Hi Prolotus, I'd like to book an appointment.") => {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'
  return getWhatsAppLink(number, text)
}
