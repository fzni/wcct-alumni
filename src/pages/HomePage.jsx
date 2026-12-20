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
    { label: 'Registered Alumni', value: '2,200+' },
    { label: 'Graduating Batches', value: '35+' },
    { label: 'Countries', value: '28+' },
    { label: 'Volunteer Mentors', value: `${Math.max(mentorsCount, 120)}+` },
  ]

  return (
    <div>
      {/* Clean Institutional Hero */}
      <section className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-3">
              WAPDA Cadet College Tarbela • Alumni Association
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] text-white">
              One Brotherhood, Across Batches and Borders.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              The official alumni registry connecting WCCT Old Boys worldwide to mentor cadets,
              share milestones, and support the college.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm transition inline-flex items-center gap-2"
              >
                Register Yourself <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/directory"
                className="px-5 py-2.5 rounded-lg border border-slate-600 hover:border-slate-400 text-white font-medium text-sm transition"
              >
                Browse Directory
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-navy-700 bg-navy-950 shadow-lg">
              <img
                src="/images/wcct-campus-1.jpg"
                alt="WAPDA Cadet College Tarbela Campus"
                className="w-full h-56 sm:h-72 object-cover"
              />
              <div className="px-4 py-2.5 bg-navy-950/90 text-xs text-slate-300 flex items-center justify-between">
                <span>WAPDA Cadet College Tarbela</span>
                <Link to="/gallery" className="text-gold-400 hover:underline font-medium">
                  View Gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grounded Stats Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="border-l-2 border-gold-500 pl-3.5">
              <div className="text-2xl font-serif font-bold text-navy-900">{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Upcoming Event */}
      {featuredEvent && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-12">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                Upcoming Highlight
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mt-1.5">
                {featuredEvent.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {featuredEvent.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gold-600" />
                  {new Date(featuredEvent.event_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold-600" />
                  {featuredEvent.location}
                </span>
              </div>
              <div className="mt-6">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium transition"
                >
                  RSVP &amp; View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 bg-slate-100 min-h-[220px]">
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

      {/* Notices & Achievers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Latest Announcements */}
        <div className="lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-4">
            <h2 className="font-serif text-xl font-bold text-navy-900">Latest Notices</h2>
            <Link to="/announcements" className="text-xs font-medium text-navy-700 hover:underline">
              All notices →
            </Link>
          </div>
          <div className="divide-y divide-slate-200 bg-white rounded-xl border border-slate-200 px-5">
            {announcements.map((item) => (
              <div key={item.id} className="py-4">
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                  <span className="font-semibold uppercase tracking-wide text-gold-600">
                    {item.category}
                  </span>
                  <span>{new Date(item.published_at).toLocaleDateString()}</span>
                </div>
                <h3 className="font-semibold text-sm text-navy-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Achievers */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-4">
            <h2 className="font-serif text-xl font-bold text-navy-900">Featured Achievers</h2>
            <Link to="/achievements" className="text-xs font-medium text-navy-700 hover:underline">
              All stories →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {achievements.map((ach) => (
              <Link
                key={ach.id}
                to="/achievements"
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 transition flex flex-col"
              >
                {ach.image_url && (
                  <img
                    src={ach.image_url}
                    alt={ach.title}
                    className="h-32 w-full object-cover"
                  />
                )}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar name={ach.alumni_name} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-navy-900 truncate">
                        {ach.alumni_name}
                      </div>
                      <div className="text-[11px] text-slate-500">Batch {ach.batch_year}</div>
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm text-navy-900 group-hover:text-navy-700 leading-snug line-clamp-2">
                    {ach.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{ach.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-navy-900">
              Update your alumni record
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Submit your batch and career details in two minutes. Phone and email remain private
              unless you opt in.
            </p>
          </div>
          <Link
            to="/register"
            className="shrink-0 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium transition"
          >
            Register Profile
          </Link>
        </div>
      </section>
    </div>
  )
}
