export default function IntakePage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-10 backdrop-blur">

        <h1 className="mb-8 text-4xl font-bold">
          Patient Intake Form
        </h1>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full rounded-xl border border-white/10 bg-black/40 p-4"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-xl border border-white/10 bg-black/40 p-4"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full rounded-xl border border-white/10 bg-black/40 p-4"
          />

          <input
            type="text"
            placeholder="Current Weight"
            className="w-full rounded-xl border border-white/10 bg-black/40 p-4"
          />

          <textarea
            placeholder="Medical History"
            className="w-full rounded-xl border border-white/10 bg-black/40 p-4 h-32"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-500 py-4 font-bold hover:bg-blue-600"
          >
            Submit Intake Form
          </button>

        </form>

      </div>

    </main>
  )
}