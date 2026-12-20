import { useEffect, useState } from 'react'
import { Award, X } from 'lucide-react'
import { getAchievements } from '../lib/dataService'
import Avatar from '../components/Avatar'

export default function AchievementsPage() {
  const [stories, setStories] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    getAchievements().then(setStories).catch(() => {})
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A192F]">
          Achievements &amp; Success Stories
        </h1>
        <div className="w-12 h-0.5 bg-[#B89347] my-3" />
        <p className="text-base text-[#525C68]">
          Celebrating WCCT alumni making an impact in public service, engineering, technology,
          agriculture, medicine, and entrepreneurship.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((s) => (
          <div
            key={s.id}
            onClick={() => setSelected(s)}
            className="group bg-white rounded-md overflow-hidden border border-[#E5DFD3] border-t-2 border-t-[#B89347] hover:shadow-md transition cursor-pointer flex flex-col"
          >
            {s.image_url && (
              <img src={s.image_url} alt={s.title} className="h-44 w-full object-cover" />
            )}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#9E7C37]">
                  <Award className="w-3.5 h-3.5" /> {s.category}
                </span>
                <h2 className="mt-3 font-serif font-bold text-lg text-[#0A192F] leading-snug">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm text-[#525C68] leading-relaxed">{s.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E5DFD3] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Avatar name={s.alumni_name} size="sm" />
                  <div>
                    <div className="text-sm font-semibold text-[#0A192F]">{s.alumni_name}</div>
                    <div className="text-xs text-[#9E7C37]">Batch {s.batch_year}</div>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#9E7C37]">Read →</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-[#06101E]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5DFD3]">
            {selected.image_url && (
              <img
                src={selected.image_url}
                alt={selected.title}
                className="w-full h-56 object-cover"
              />
            )}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#9E7C37]">
                    {selected.category} • Batch {selected.batch_year}
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#0A192F] mt-1">
                    {selected.title}
                  </h2>
                  <p className="text-sm font-semibold text-[#1E242B] mt-1">
                    {selected.alumni_name}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-[#FAF8F4] hover:bg-[#F5EFE0] text-[#1E242B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-base text-[#1E242B] leading-relaxed whitespace-pre-line border-t border-[#E5DFD3] pt-4">
                {selected.story}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
