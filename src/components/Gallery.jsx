import { photoPaths } from '../data/photos'

export default function Gallery() {
  return (
    <section className="bg-zinc-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          Our <span className="text-pink-500">Work</span>
        </h2>
        <p className="text-zinc-400 text-center mb-12 max-w-lg mx-auto">
          Browse our collection of professional piercing work
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photoPaths.map((src, i) => (
            <div
              key={i}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-800 shadow-lg transition-all duration-500 hover:shadow-xl hover:shadow-pink-500/20 hover:scale-[1.02]"
            >
              {src ? (
                <img
                  src={src}
                  alt={`Piercing work ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-pink-900/30 to-zinc-800 flex items-center justify-center">
                  <span className="text-zinc-600 text-lg">Photo {i + 1}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
