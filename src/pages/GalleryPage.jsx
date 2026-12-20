import { useEffect, useMemo, useState } from 'react'
import { X, Images } from 'lucide-react'
import { getGallery } from '../lib/dataService'

export default function GalleryPage() {
  const [items, setItems] = useState([])
  const [album, setAlbum] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    getGallery().then(setItems).catch(() => {})
  }, [])

  const albums = useMemo(() => {
    const uniq = [...new Set(items.map((i) => i.album).filter(Boolean))]
    return ['All', ...uniq]
  }, [items])

  const filtered = useMemo(() => {
    if (album === 'All') return items
    return items.filter((i) => i.album === album)
  }, [items, album])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-navy-900 flex items-center gap-2.5">
          <Images className="w-7 h-7 text-gold-600" /> Photo Gallery
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Campus heritage, ceremonial parades, chapter meetups, and batch reunions.
        </p>
      </div>

      {/* Album Filter */}
      <div className="flex flex-wrap gap-2">
        {albums.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlbum(a)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              album === a
                ? 'bg-navy-900 text-gold-400'
                : 'bg-white border border-slate-300 text-slate-700 hover:border-navy-700'
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightbox(item)}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs cursor-pointer hover:border-gold-400 transition"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-gold-600">
                {item.album}
                {item.batch_year ? ` • Batch ${item.batch_year}` : ''}
              </div>
              <h3 className="font-semibold text-sm text-navy-900 mt-0.5">{item.title}</h3>
              {item.caption && <p className="mt-1 text-xs text-slate-600">{item.caption}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-navy-900 rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3 text-white border-b border-navy-800">
              <div>
                <h3 className="font-semibold text-sm sm:text-base">{lightbox.title}</h3>
                <p className="text-xs text-gold-400">{lightbox.album}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-navy-800 text-slate-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightbox.image_url}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            {lightbox.caption && (
              <p className="px-5 py-3 text-xs sm:text-sm text-slate-300">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
