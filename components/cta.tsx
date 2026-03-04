import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 px-4 bg-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6 text-balance">Every Moment Counts</h2>
        <p className="text-xl text-blue-100 mb-8 text-balance">
          Help us reunite families. Start your search today or post your profile.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/search"
            className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Search Now
          </Link>
          <Link
            href="/post"
            className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Post Profile
          </Link>
        </div>
      </div>
    </section>
  )
}
