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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F] flex items-center gap-3">
          <Images className="w-7 h-7 text-[#B89347]" /> Photo Gallery
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Campus heritage, ceremonial parades, chapter meetups, and batch reunions.
        </p>
      </div>

      {/* Album Filter */}
      <div className="flex flex-wrap gap-2.5">
        {albums.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlbum(a)}
            className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-medium transition ${
              album === a
                ? 'bg-[#0A192F] text-white'
                : 'bg-white border border-[#E5DFD3] text-[#1E242B] hover:border-[#B89347]'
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
            className="group bg-white rounded-md overflow-hidden border border-[#E5DFD3] border-t-2 border-t-[#B89347] cursor-pointer hover:shadow-md transition"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#F5EFE0]">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-[#9E7C37]">
                {item.album}
                {item.batch_year ? ` • Batch ${item.batch_year}` : ''}
              </div>
              <h3 className="font-serif font-bold text-base text-[#0A192F] mt-1">{item.title}</h3>
              {item.caption && <p className="mt-1.5 text-sm text-[#525C68]">{item.caption}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#06101E]/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#0A192F] rounded-md overflow-hidden border border-[#B89347]/50 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 text-white border-b border-white/10">
              <div>
                <h3 className="font-serif font-bold text-base">{lightbox.title}</h3>
                <p className="text-xs text-[#CCA85C]">{lightbox.album}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-white/10 text-slate-200 hover:text-white"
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
              <p className="px-5 py-3.5 text-sm text-slate-200">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
