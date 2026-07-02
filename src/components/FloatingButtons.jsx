import { FaWhatsapp, FaInstagram } from 'react-icons/fa'

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://api.whatsapp.com/send?phone=972528458546"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-green-500/40"
        aria-label="WhatsApp"
      >
        <FaWhatsapp size={24} />
      </a>
      <a
        href="https://www.instagram.com/piercing.by.sineen/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-pink-500/40"
        aria-label="Instagram"
      >
        <FaInstagram size={24} />
      </a>
    </div>
  )
}
