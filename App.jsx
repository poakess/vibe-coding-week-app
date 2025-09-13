import React from 'react'

const CONFIG = {
  PRICE: 150,
  STRIPE_CHECKOUT_URL: import.meta.env.VITE_STRIPE_CHECKOUT_URL || '#',
  CONTACT_EMAIL: import.meta.env.VITE_CONTACT_EMAIL || 'support@theevolved.net',
  SOCIALS: [
    // { label: 'Twitter', href: 'https://x.com/yourhandle' },
    // { label: 'YouTube', href: 'https://youtube.com/@yourchannel' },
    // { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
  ],
  PDFs: [
    { title: 'Welcome Pack', file: '/pdfs/Welcome-Pack.pdf' },
    { title: 'Course Outline', file: '/pdfs/Course-Outline.pdf' },
    { title: 'Student FAQ', file: '/pdfs/Student-FAQ.pdf' },
    { title: 'Student Agreement + Refund Policy', file: '/pdfs/Student-Agreement-and-Refund-Policy.pdf' },
    { title: 'Day 0 Checklist', file: '/pdfs/Day-0-Checklist.pdf' },
    { title: 'Sample Certificate', file: '/pdfs/Sample-Certificate.pdf' },
  ],
  CURRICULUM: [
    { day: 0, title: 'Onboarding & Tools', body: 'Install Node, Git, VS Code, set up GitHub + Vercel/Netlify. Join chat. Pick app idea.' },
    { day: 1, title: 'Scaffold & Deploy', body: 'Generate project, push to GitHub, deploy to Vercel/Netlify. Landing page live.' },
    { day: 2, title: 'Auth', body: 'Add login/sign‑up (email + magic link or OAuth). Create protected routes.' },
    { day: 3, title: 'Database & CRUD', body: 'Set up a hosted DB. Build one end‑to‑end feature (create/read/update/delete).' },
    { day: 4, title: 'AI Feature', body: 'Add a simple AI interaction or generation feature relevant to your app idea.' },
    { day: 5, title: 'Polish & QA', body: 'UX pass, responsive checks, bug fixes, seed data, write README.' },
    { day: 6, title: 'Demo Day', body: 'Present your live URL, show feature flow, collect your certificate.' },
  ],
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="size-9 rounded-lg bg-gradient-to-tr from-primary-500 to-accent-500 shadow-glow"></div>
          <span className="font-semibold tracking-tight">Vibe Coding Week</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a className="hover:text-white" href="#what">What you'll get</a>
          <a className="hover:text-white" href="#curriculum">Curriculum</a>
          <a className="hover:text-white" href="#assets">PDFs & Assets</a>
          <a className="hover:text-white" href="#pricing">Pricing</a>
          <a className="hover:text-white" href="#apply">Apply</a>
        </nav>
        <a href="#apply" className="inline-flex items-center gap-2 rounded-xl bg-primary-600 hover:bg-primary-500 px-4 py-2 text-sm font-semibold shadow-glow">
          Reserve Your Seat
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/60 via-slate-950 to-slate-950"></div>
      <div className="absolute inset-0 bg-grid opacity-40"></div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              Build your first app in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-500">7 days — with AI</span>.
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl">
              Live cohort • Limited seats • <span className="font-semibold">${CONFIG.PRICE} pilot</span> • You ship a real deployed app.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-white/85">
              <li className="flex items-start gap-3"><span className="mt-1 size-2 rounded-full bg-accent-500"></span> Deployed URL on Vercel/Netlify</li>
              <li className="flex items-start gap-3"><span className="mt-1 size-2 rounded-full bg-accent-500"></span> Auth + Database + AI feature</li>
              <li className="flex items-start gap-3"><span className="mt-1 size-2 rounded-full bg-accent-500"></span> Demo Day presentation</li>
              <li className="flex items-start gap-3"><span className="mt-1 size-2 rounded-full bg-accent-500"></span> Certificate of Completion</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#apply" className="rounded-xl bg-primary-600 hover:bg-primary-500 px-6 py-3 font-semibold shadow-glow">Apply Now / Buy a Seat</a>
              <a href="#assets" className="rounded-xl border border-white/20 hover:border-white/30 px-6 py-3 font-semibold">See PDFs</a>
            </div>
            <p className="mt-4 text-sm text-white/60">Ship‑or‑Refund: If you participate and don’t ship, you get a refund. <a href="#refund" className="underline hover:text-white">Learn more</a>.</p>

          </div>
          <div className="glass rounded-3xl p-4 lg:p-6 border border-white/10">
            <div className="grid gap-4">
              <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
                <img src="/assets/poster.jpg" alt="Vibe Coding Week Poster" className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.remove(); document.getElementById('posterFallback').classList.remove('hidden')}} />
                <div id="posterFallback" className="hidden p-6 text-center text-white/70">Poster placeholder — add <code>public/assets/poster.jpg</code></div>
              </div>
              <div className="aspect-[3/2] rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
                <img src="/assets/sample-certificate.png" alt="Sample Certificate" className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.remove(); document.getElementById('certFallback').classList.remove('hidden')}} />
                <div id="certFallback" className="hidden p-6 text-center text-white/70">Certificate placeholder — add <code>public/assets/sample-certificate.png</code></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatYouGet() {
  const Card = ({icon, title, desc}) => (
    <div className="glass rounded-2xl p-5 border border-white/10">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="text-white/70 text-sm mt-2">{desc}</p>
    </div>
  )
  return (
    <section id="what" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">What you’ll get</h2>
        <p className="mt-2 text-white/70">Everything you need to ship your first app in a week.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card icon="🔗" title="Deployed app URL" desc="Your app live on Vercel or Netlify with a custom subdomain." />
          <Card icon="🔐" title="Auth + Data + AI" desc="Starter stack with login, database, and one AI feature." />
          <Card icon="🎤" title="Demo Day" desc="Show your work, get feedback, and collect your certificate." />
          <Card icon="📜" title="Certificate" desc="A printable certificate with unique ID to share on LinkedIn." />
        </div>
      </div>
    </section>
  )
}

function Curriculum() {
  return (
    <section id="curriculum" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">7‑Day Itinerary</h2>
        <p className="mt-2 text-white/70">Each day is a focused push. Join live for 2–3 hours or watch recordings.</p>
        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          {CONFIG.CURRICULUM.map(({day,title,body}) => (
            <details key={day} className="group glass rounded-2xl border border-white/10 overflow-hidden open:shadow-glow">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 select-none">
                <div>
                  <div className="text-xs uppercase tracking-wide text-white/60">Day {day}</div>
                  <h3 className="font-semibold mt-1">{title}</h3>
                </div>
                <svg className="size-5 text-white/70 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <div className="px-5 pb-5 text-white/75">{body}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function PDFs() {
  return (
    <section id="assets" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">PDFs & Asset Library</h2>
        <p className="mt-2 text-white/70">Ready‑to‑download resources so you know the class is real and prepared.</p>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONFIG.PDFs.map(({title,file}) => (
            <a key={file} href={file} target="_blank" className="group glass rounded-2xl p-5 border border-white/10 hover:border-white/20 hover:shadow-glow transition flex flex-col">
              <div className="flex-1">
                <div className="text-3xl">📄</div>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="text-white/60 text-sm mt-1">Download</p>
              </div>
              <div className="mt-4 text-xs text-white/50 group-hover:text-white/70">{file.replace('/pdfs/','')}</div>
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/50">Put your files in <code>public/pdfs/</code>.</p>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">Beta feedback & wins</h2>
        <p className="mt-2 text-white/70">Add quotes, screenshots, or quick demo videos here.</p>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6 border border-white/10 min-h-40 flex items-center justify-center text-white/60">“I shipped my first app in a week. Wild.” — <span className="ml-1 font-semibold">Beta Student</span></div>
          <div className="glass rounded-2xl p-6 border border-white/10 min-h-40 flex items-center justify-center text-white/60">Drop in a Loom/YouTube embed of a student demo.</div>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Pilot pricing</h2>
            <p className="mt-2 text-white/70">Join the live 7‑day cohort for <span className="font-semibold text-white">${CONFIG.PRICE}</span>.</p>
            <div className="mt-6 glass rounded-2xl p-6 border border-white/10">
              <h3 className="font-semibold">Ship‑or‑Refund Guarantee</h3>
              <p className="text-white/75 mt-2">If you attend the live sessions or watch recordings and do the daily checkpoints but don’t ship a deployable app by Demo Day, we’ll refund you. <a href="/pdfs/Student-Agreement-and-Refund-Policy.pdf" className="underline">See policy in the Student Agreement</a>.</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 border border-white/10">
            <h3 className="font-semibold">What’s included</h3>
            <ul className="mt-3 space-y-2 text-white/80">
              <li>✅ Daily live coaching (2–3h) + recordings</li>
              <li>✅ Starter code templates (auth, DB, AI)</li>
              <li>✅ Deployed URL + Demo Day</li>
              <li>✅ Certificate and alumni community</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#apply" className="rounded-xl bg-primary-600 hover:bg-primary-500 px-6 py-3 font-semibold shadow-glow">Reserve Your Seat</a>
              <a href={CONFIG.STRIPE_CHECKOUT_URL} target="_blank" className="rounded-xl border border-white/20 hover:border-white/30 px-6 py-3 font-semibold">Pay via Stripe</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Apply() {
  const [msg, setMsg] = React.useState('')
  function onSubmit(e){
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    setMsg(`Thanks, ${data.name}! Check your email (${data.email}) for next steps.`)
    e.currentTarget.reset()
  }
  return (
    <section id="apply" className="section py-16 border-t border-white/10">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold">Apply / Buy a Seat</h2>
        <p className="mt-2 text-white/70">Tell us your idea in one line and confirm attendance. You’ll get an email with next steps.</p>
        <form onSubmit={onSubmit} className="mt-8 glass rounded-2xl p-6 border border-white/10 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-sm">Name
              <input name="name" required type="text" className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500" placeholder="Your name" />
            </label>
            <label className="block text-sm">Email
              <input name="email" required type="email" className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500" placeholder="you@example.com" />
            </label>
          </div>
          <label className="block text-sm">One‑liner idea
            <input name="idea" required type="text" className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500" placeholder="My app helps ___ do ___ by ___" />
          </label>
          <label className="block text-sm">Can attend 2–3 hours daily or watch recordings?
            <select name="attendance" required className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Choose…</option>
              <option>Yes — live daily</option>
              <option>Yes — recordings are fine</option>
              <option>No — schedule conflict</option>
            </select>
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="rounded-xl bg-primary-600 hover:bg-primary-500 px-6 py-3 font-semibold shadow-glow">Submit Application</button>
            <a href={CONFIG.STRIPE_CHECKOUT_URL} target="_blank" className="rounded-xl border border-white/20 hover:border-white/30 px-6 py-3 font-semibold">Pay via Stripe</a>
          </div>
          {msg && <p className="text-sm">{msg}</p>}
        </form>
        <p className="mt-3 text-xs text-white/50">By applying, you agree to the <a href="/pdfs/Student-Agreement-and-Refund-Policy.pdf" className="underline">Student Agreement</a> and Refund Policy.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-white/60 text-sm">Presley Jason Oakes, Vibe Coding Week © {new Date().getFullYear()}</p>
        <div className="text-white/70 text-sm flex items-center gap-4">
          <a href={`mailto:${CONFIG.CONTACT_EMAIL}`} className="underline">{CONFIG.CONTACT_EMAIL}</a>
          <div className="flex items-center gap-3">
            {CONFIG.SOCIALS.map(s => <a key={s.href} href={s.href} target="_blank" className="underline">{s.label}</a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  return (<>
    <Nav />
    <Hero />
    <WhatYouGet />
    <Curriculum />
    <PDFs />
    <Testimonials />
    <Pricing />
    <Apply />
    <Footer />
  </>)
}
