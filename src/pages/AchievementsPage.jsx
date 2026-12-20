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
        <h1 className="font-serif text-3xl font-bold text-navy-900">
          Achievements &amp; Success Stories
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Celebrating WCCT alumni making an impact in public service, engineering, technology,
          agriculture, medicine, and entrepreneurship.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((s) => (
          <div
            key={s.id}
            onClick={() => setSelected(s)}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md hover:border-gold-400 transition cursor-pointer flex flex-col"
          >
            {s.image_url && (
              <img src={s.image_url} alt={s.title} className="h-44 w-full object-cover" />
            )}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-gold-100 text-navy-900">
                  <Award className="w-3 h-3 text-gold-600" /> {s.category}
                </span>
                <h2 className="mt-2.5 font-semibold text-base text-navy-900 leading-snug">
                  {s.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {s.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar name={s.alumni_name} size="sm" />
                  <div>
                    <div className="text-xs font-semibold text-navy-900">{s.alumni_name}</div>
                    <div className="text-[11px] text-slate-500">Batch {s.batch_year}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-navy-800">Read →</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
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
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                    {selected.category} • Batch {selected.batch_year}
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-navy-900 mt-1">
                    {selected.title}
                  </h2>
                  <p className="text-sm font-medium text-slate-700 mt-1">{selected.alumni_name}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line border-t border-slate-200 pt-4">
                {selected.story}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
