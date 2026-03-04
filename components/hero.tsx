"use client"

import Link from "next/link"
import { Navigation } from "./navigation"

export function Hero() {
  return (
    <>
      <Navigation />
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">Find Your Lost Loved Ones</h1>
          <p className="text-xl text-gray-600 mb-8 text-balance">
            A compassionate platform connecting families with missing relatives. Search our database or post your own
            details to be found.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/search"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Search Database
            </Link>
            <Link
              href="/post"
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Post Your Profile
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
