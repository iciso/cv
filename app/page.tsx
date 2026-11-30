import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, HeartPulse, Users, Mail, FileText } from "lucide-react"

const tracks = [
  {
    href: "/health",
    number: "01",
    title: "Health & Scientific Research",
    eyebrow: "Medicine · Public Health · Research",
    description: "A professional portfolio of medical practice, HIV/AIDS work, public-health programmes, clinical education, genomic research and emerging AI-assisted workflows.",
    themes: ["HIV/AIDS and health systems", "WHO / IHCI public-health work", "Clinical education", "Genomics and AI research"],
    icon: HeartPulse,
    tone: "border-sky-200 bg-sky-50 text-sky-800",
    action: "Explore health portfolio",
  },
  {
    href: "/development",
    number: "02",
    title: "Development & Communities",
    eyebrow: "CLCP · CLD · SALT · Knowledge Management",
    description: "A collection of community-led development practice, facilitation approaches, learning journeys, community stories and practical knowledge-management tools.",
    themes: ["Community Life Competence Process", "Community Life Development and SALT", "The Constellation", "Knowledge products and tools"],
    icon: Users,
    tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
    action: "Explore development portfolio",
  },
  {
    href: "/faith",
    number: "03",
    title: "Faith & Inter-Faith Engagement",
    eyebrow: "Islamic Studies · Comparative Religion · Digital Learning",
    description: "Digital learning initiatives, Islamic educational resources, comparative-religion work and tools intended to encourage informed, respectful understanding across faith communities.",
    themes: ["Digital Islamic education", "Comparative religion and dialogue", "Arabic and Islamic learning tools", "Dawah and spiritual development"],
    icon: BookOpen,
    tone: "border-violet-200 bg-violet-50 text-violet-800",
    action: "Explore faith portfolio",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-teal-300" />
          <div className="absolute -right-8 -top-20 h-72 w-72 rounded-full border border-teal-200" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[1fr_240px] md:px-10 md:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal-300">Professional Portfolio</p>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Dr. Essa Mohamed Rafique</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
              Public Health Specialist · Dermatologist · Development Practitioner · Islamic Educator
            </p>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
              A professional journey across medicine, community development and faith-based learning — connecting evidence, community competence and lifelong education to improve lives and strengthen understanding.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cv" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-teal-50">
                <FileText size={17} /> View comprehensive CV
              </Link>
              <a href="mailto:rafique@the-constellation.org" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <Mail size={17} /> Contact
              </a>
            </div>
          </div>
          <div className="mx-auto">
            <div className="rounded-full border-4 border-white/20 bg-white/10 p-2 shadow-2xl">
              <div className="relative h-52 w-52 overflow-hidden rounded-full">
                <Image src="/profile-img.jpeg" alt="Dr. Essa Mohamed Rafique" fill priority unoptimized className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Choose your area of interest</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">What brings you here?</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            This portfolio is organised around three audiences. Enter the area most relevant to you to explore its introduction, featured work, resources and dedicated navigation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {tracks.map((track) => {
            const Icon = track.icon
            return (
              <Link key={track.href} href={track.href} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.18em] text-slate-400">{track.number}</span>
                  <span className={`rounded-xl border p-3 ${track.tone}`}><Icon size={25} /></span>
                </div>
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">{track.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900 group-hover:text-teal-800">{track.title}</h3>
                <p className="mt-4 flex-1 leading-7 text-slate-600">{track.description}</p>
                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                  {track.themes.map((theme) => <li key={theme} className="flex items-start gap-2 text-sm text-slate-600"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />{theme}</li>)}
                </ul>
                <span className="mt-7 inline-flex items-center gap-2 font-semibold text-teal-800">{track.action}<ArrowRight size={17} className="transition group-hover:translate-x-1" /></span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Looking for the complete professional record?</h2>
            <p className="mt-2 max-w-2xl text-slate-600">The comprehensive CV retains professional experience, education and training, technical skills, publications, research and professional references.</p>
          </div>
          <Link href="/cv" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-teal-800">Open complete CV <ArrowRight size={17} /></Link>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        <p>Dr. Essa Mohamed Rafique · Medicine · Community Development · Faith & Learning</p>
        <p className="mt-2"><a className="hover:text-white" href="mailto:rafique@the-constellation.org">rafique@the-constellation.org</a></p>
      </footer>
    </main>
  )
}
