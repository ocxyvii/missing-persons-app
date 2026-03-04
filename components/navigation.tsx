"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-2xl text-blue-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white text-sm font-bold">
              FF
            </div>
            FindFamily
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/search" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Search
            </Link>
            <Link href="/post" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Post Profile
            </Link>
            <Link href="/matches" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Matches
            </Link>
            <Link href="/map" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Map
            </Link>
            <Link href="/admin" className="text-gray-700 hover:text-blue-600 font-medium transition">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t">
            <Link href="/search" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Search
            </Link>
            <Link href="/post" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Post Profile
            </Link>
            <Link href="/matches" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Matches
            </Link>
            <Link href="/map" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Map
            </Link>
            <Link href="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
