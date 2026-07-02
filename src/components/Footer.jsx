import { FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-black py-8 px-4 border-t border-zinc-800">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <nav className="flex gap-6">
          <a
            href="https://www.instagram.com/piercing.by.sineen/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-400 hover:text-pink-500 transition-colors duration-300"
          >
            <FaInstagram size={18} />
            <span>Instagram</span>
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=972528458546"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-400 hover:text-pink-500 transition-colors duration-300"
          >
            <FaWhatsapp size={18} />
            <span>WhatsApp</span>
          </a>
        </nav>
        <p className="text-zinc-600 text-sm">
          &copy; 2026 Tamer Satel
        </p>
      </div>
    </footer>
  )
}
