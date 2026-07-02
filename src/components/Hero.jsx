import { FaWhatsapp, FaInstagram } from 'react-icons/fa'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section className="relative h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pink-900/20 to-transparent pointer-events-none" />

      <div className="animate-hero flex flex-col items-center gap-6 z-10 px-4">
        <img
          src={logo}
          alt="Sineen Piercing"
          className="w-72 h-72 md:w-96 md:h-96 object-contain"
        />

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight text-center">
          Sineen <span className="text-pink-500">Piercing</span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-md text-center">
          Premium body piercing with precision and care
        </p>

        <div className="flex gap-4 mt-4">
          <a
            href="https://api.whatsapp.com/send?phone=972528458546"
            className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp size={20} />
            WhatsApp
          </a>
          <a
            href="https://www.instagram.com/piercing.by.sineen/"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/30"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={20} />
            Instagram
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-zinc-500 rounded-full mt-2" />
        </div>
      </div>
    </section>
  )
}
