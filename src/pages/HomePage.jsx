import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import {
  getAchievements,
  getAnnouncements,
  getEvents,
  getPublicAlumni,
} from '../lib/dataService'
import Avatar from '../components/Avatar'

export default function HomePage() {
  const [events, setEvents] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [achievements, setAchievements] = useState([])
  const [mentorsCount, setMentorsCount] = useState(0)

  useEffect(() => {
    Promise.all([getEvents(), getAnnouncements(), getAchievements(), getPublicAlumni()])
      .then(([ev, ann, ach, alum]) => {
        setEvents(ev)
        setAnnouncements(ann.slice(0, 3))
        setAchievements(ach.slice(0, 3))
        setMentorsCount(alum.filter((a) => a.willing_to_mentor).length)
      })
      .catch(() => {})
  }, [])

  const featuredEvent =
    events.find((e) => e.is_featured) ||
    events.find((e) => new Date(e.event_date) >= new Date()) ||
    events[0]

  const stats = [
    { label: 'Alumni', value: '2,200+' },
    { label: 'Batches', value: '35+' },
    { label: 'Countries', value: '28+' },
    { label: 'Verified Mentors', value: `${Math.max(mentorsCount, 120)}+` },
  ]

  return (
    <div>
      {/* Royal Heritage Hero */}
      <section className="relative bg-[#0A192F] text-white border-b-2 border-[#B89347] overflow-hidden">
        {/* Subtle Heraldic Crest Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.05] w-[420px] h-[420px] rounded-full bg-center bg-cover grayscale"
          style={{ backgroundImage: "url('/images/wcct-crest.jpg')" }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CCA85C]">
              WAPDA Cadet College Tarbela • Alumni Association
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-[1.18] text-white">
              One Brotherhood, Across Batches and Borders.
            </h1>

            {/* Thin Double Gold Horizontal Divider Rule */}
            <div className="my-5 space-y-1 w-28" aria-hidden="true">
              <div className="h-[1.5px] bg-[#B89347]" />
              <div className="h-[1px] bg-[#B89347]/60 w-20" />
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Connecting WCCT Old Boys worldwide to mentor cadets, honour lifelong service, and
              support our alma mater.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/register"
                className="min-h-[48px] px-6 py-3 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-base transition inline-flex items-center justify-center gap-2"
              >
                Register Yourself <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/directory"
                className="min-h-[48px] px-6 py-3 rounded-md border border-white/70 hover:bg-white/10 text-white font-medium text-base transition inline-flex items-center justify-center"
              >
                Explore Directory
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-[#B89347]/60 bg-[#06101E] shadow-lg">
              <img
                src="/images/wcct-campus-1.jpg"
                alt="WAPDA Cadet College Tarbela Campus"
                className="w-full h-56 sm:h-72 object-cover"
              />
              <div className="px-4 py-3 bg-[#06101E] border-t border-[#B89347]/30 text-xs sm:text-sm text-slate-300 flex items-center justify-between">
                <span>Tarbela Valley Campus</span>
                <Link to="/gallery" className="text-[#CCA85C] hover:underline font-medium">
                  View Gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Ledger Stats Bar */}
      <section className="bg-white border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5DFD3]">
          {stats.map((s) => (
            <div key={s.label} className="py-6 px-4 sm:px-6 text-center">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#0A192F]">
                {s.value}
              </div>
              <div className="text-sm text-[#525C68] mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Upcoming Event */}
      {featuredEvent && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
          <div className="bg-white rounded-md border border-[#E5DFD3] border-t-2 border-t-[#B89347] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs hover:shadow-md transition">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <span className="inline-block w-fit text-xs font-semibold uppercase tracking-widest text-[#9E7C37] bg-[#F5EFE0] px-3 py-1 rounded">
                Upcoming Homecoming
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0A192F] mt-3">
                {featuredEvent.title}
              </h2>
              <div className="w-12 h-0.5 bg-[#B89347] my-3" />
              <p className="text-base text-[#525C68] leading-relaxed">{featuredEvent.summary}</p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#1E242B]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B89347]" />
                  {new Date(featuredEvent.event_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B89347]" />
                  {featuredEvent.location}
                </span>
              </div>
              <div className="mt-6">
                <Link
                  to="/events"
                  className="min-h-[48px] px-6 py-2.5 rounded-md bg-[#0A192F] hover:bg-[#122847] text-white text-sm font-semibold inline-flex items-center gap-2 transition"
                >
                  RSVP &amp; View Schedule <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 bg-[#F5EFE0] min-h-[240px]">
              {featuredEvent.banner_url && (
                <img
                  src={featuredEvent.banner_url}
                  alt={featuredEvent.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Official Notices & Distinguished Alumni */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Notices */}
        <div className="lg:col-span-5">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">Official Notices</h2>
              <div className="w-12 h-0.5 bg-[#B89347] mt-2" />
            </div>
            <Link to="/announcements" className="text-sm font-semibold text-[#9E7C37] hover:underline">
              View all →
            </Link>
          </div>
          <div className="bg-white rounded-md border border-[#E5DFD3] border-t-2 border-t-[#B89347] divide-y divide-[#E5DFD3] px-5">
            {announcements.map((item) => (
              <div key={item.id} className="py-5">
                <div className="flex items-center justify-between text-xs text-[#525C68] mb-1.5">
                  <span className="font-semibold uppercase tracking-wide text-[#9E7C37]">
                    {item.category}
                  </span>
                  <span>{new Date(item.published_at).toLocaleDateString()}</span>
                </div>
                <h3 className="font-semibold text-base text-[#0A192F] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#525C68] line-clamp-2 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievers */}
        <div className="lg:col-span-7">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#0A192F]">
                Distinguished Alumni
              </h2>
              <div className="w-12 h-0.5 bg-[#B89347] mt-2" />
            </div>
            <Link to="/achievements" className="text-sm font-semibold text-[#9E7C37] hover:underline">
              All stories →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {achievements.map((ach) => (
              <Link
                key={ach.id}
                to="/achievements"
                className="group bg-white rounded-md border border-[#E5DFD3] border-t-2 border-t-[#B89347] overflow-hidden hover:shadow-md transition flex flex-col"
              >
                {ach.image_url && (
                  <img
                    src={ach.image_url}
                    alt={ach.title}
                    className="h-36 w-full object-cover"
                  />
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Avatar name={ach.alumni_name} size="sm" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0A192F] leading-tight">
                        {ach.alumni_name}
                      </div>
                      <div className="text-xs font-medium text-[#9E7C37]">
                        Batch {ach.batch_year}
                      </div>
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm text-[#0A192F] group-hover:text-[#9E7C37] leading-snug">
                    {ach.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#525C68] line-clamp-2">{ach.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-[#0A192F] text-white rounded-md border border-[#B89347]/60 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              Add or Update Your Alumni Record
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-xl">
              Takes two minutes. Your phone number and email remain private unless you explicitly
              choose to share them.
            </p>
          </div>
          <Link
            to="/register"
            className="min-h-[48px] shrink-0 px-6 py-3 rounded-md bg-[#B89347] hover:bg-[#9E7C37] text-white font-semibold text-base inline-flex items-center justify-center transition"
          >
            Register Your Profile
          </Link>
        </div>
      </section>
    </div>
  )
}
