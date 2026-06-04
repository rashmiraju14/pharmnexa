export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#0f172a]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6">

        <h1 className="text-2xl font-bold text-blue-600">
          PharmNexa
        </h1>

        <div className="flex items-center gap-8 text-sm font-medium text-slate-600">

          <a href="#">Home</a>
          <a href="#">Programs</a>
          <a href="#">Pricing</a>
          <a href="#">FAQ</a>

          <a
            href="/intake"
            className="rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
          >
            Get Started
          </a>

        </div>

      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24">

        {/* Soft Background Glow */}
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60"></div>

        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-purple-100 blur-3xl opacity-50"></div>

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 inline-block rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-medium text-blue-600 shadow-sm">
            Personalized Weight Loss Care
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">

            Modern GLP-1 Care
            <br />

            Designed Around You

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-slate-600">

            Access personalized treatment plans, medication management,
            and ongoing support through a seamless online experience.

          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

            <a
              href="/intake"
              className="rounded-2xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
            >
              Start Consultation
            </a>

            <button className="rounded-2xl border border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-700 transition hover:bg-slate-50">
              Learn More
            </button>

          </div>

        </div>

      </section>

      {/* Feature Cards */}
      <section className="mx-auto grid max-w-6xl gap-8 px-8 pb-28 md:grid-cols-3">

        {/* Card 1 */}
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
            📋
          </div>

          <h3 className="text-2xl font-semibold text-slate-900">
            Simple Intake
          </h3>

          <p className="mt-4 leading-relaxed text-slate-600">
            Complete your medical intake and eligibility review entirely online.
          </p>

        </div>

        {/* Card 2 */}
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-2xl">
            💊
          </div>

          <h3 className="text-2xl font-semibold text-slate-900">
            Ongoing Treatment
          </h3>

          <p className="mt-4 leading-relaxed text-slate-600">
            Stay on track with personalized medication management and care support.
          </p>

        </div>

        {/* Card 3 */}
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-2xl">
            📈
          </div>

          <h3 className="text-2xl font-semibold text-slate-900">
            Patient Dashboard
          </h3>

          <p className="mt-4 leading-relaxed text-slate-600">
            Track prescriptions, appointments, and progress all in one place.
          </p>

        </div>

      </section>

      {/* Bottom CTA */}
      <section className="px-6 pb-32 text-center">

        <h2 className="text-4xl font-bold tracking-tight text-slate-900">

          Healthcare That Fits Your Life

        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">

          Accessible, personalized, and designed to support long-term results.

        </p>

        <div className="mt-10">

          <a
            href="/intake"
            className="rounded-2xl bg-slate-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-slate-800"
          >
            Begin Your Journey
          </a>

        </div>

      </section>

    </main>
  )
}