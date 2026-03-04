"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { SearchIcon, MapPin, Calendar, AlertCircle } from "lucide-react"

interface MissingPerson {
  id: string
  name: string
  age: number
  lastSeen: string
  location: string
  description: string
  photo?: string
  characteristics: string[]
  status: "missing" | "found" | "deceased"
  dateReported: string
}

export function Search() {
  const [persons, setPersons] = useState<MissingPerson[]>([])
  const [filteredPersons, setFilteredPersons] = useState<MissingPerson[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "missing" | "found" | "deceased">("missing")
  const [ageRange, setAgeRange] = useState({ min: 0, max: 100 })

  // Load data from localStorage on mount
  useEffect(() => {
    const storedPersons = localStorage.getItem("missingPersons")
    if (storedPersons) {
      const data = JSON.parse(storedPersons)
      setPersons(data)
      setFilteredPersons(data.filter((p) => p.status === filterStatus || filterStatus === "all"))
    } else {
      // Load sample data
      const sampleData: MissingPerson[] = [
        {
          id: "1",
          name: "Sarah Johnson",
          age: 23,
          lastSeen: "2025-10-15",
          location: "New York, NY",
          description: "Last seen wearing a blue jacket near Central Park",
          characteristics: ["Brown hair", "Blue eyes", "5'6\""],
          status: "missing",
          dateReported: "2025-10-16",
          photo: "/young-woman-missing-person.jpg",
        },
        {
          id: "2",
          name: "James Mitchell",
          age: 67,
          lastSeen: "2025-10-10",
          location: "Los Angeles, CA",
          description: "Elderly man with memory issues. May be confused.",
          characteristics: ["Gray hair", "Height 5'9\"", "Wearing glasses"],
          status: "missing",
          dateReported: "2025-10-11",
          photo: "/elderly-man-missing-person.jpg",
        },
        {
          id: "3",
          name: "Emma Davis",
          age: 8,
          lastSeen: "2025-09-20",
          location: "Chicago, IL",
          description: "Missing child. Very urgent case.",
          characteristics: ["Blonde hair", "Blue eyes", "4'1\""],
          status: "missing",
          dateReported: "2025-09-21",
          photo: "/young-child-missing-person.jpg",
        },
      ]
      setPersons(sampleData)
      setFilteredPersons(sampleData.filter((p) => p.status === filterStatus))
      localStorage.setItem("missingPersons", JSON.stringify(sampleData))
    }
  }, [])

  // Filter based on search and criteria
  useEffect(() => {
    const results = persons.filter((person) => {
      const matchesQuery =
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = filterStatus === "all" || person.status === filterStatus
      const matchesAge = person.age >= ageRange.min && person.age <= ageRange.max

      return matchesQuery && matchesStatus && matchesAge
    })

    setFilteredPersons(results)
  }, [searchQuery, filterStatus, ageRange, persons])

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Search Missing Persons</h1>
            <p className="text-lg text-gray-600">Help reunite families by searching our database</p>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="relative mb-6">
              <SearchIcon className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, location, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="missing">Missing</option>
                  <option value="found">Found</option>
                  <option value="deceased">Deceased</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={ageRange.min}
                  onChange={(e) => setAgeRange({ ...ageRange, min: Number.parseInt(e.target.value) })}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">
                  {ageRange.min} - {ageRange.max} years
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Results</label>
                <div className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700 font-medium">
                  {filteredPersons.length} {filteredPersons.length === 1 ? "result" : "results"}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredPersons.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredPersons.map((person) => (
                <div
                  key={person.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <div className="aspect-square bg-gray-200 overflow-hidden">
                    <img
                      src={person.photo || "/placeholder.svg?height=400&width=400"}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-2xl font-bold text-gray-900">{person.name}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          person.status === "missing"
                            ? "bg-red-100 text-red-800"
                            : person.status === "found"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {person.status.charAt(0).toUpperCase() + person.status.slice(1)}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <AlertCircle className="w-4 h-4" />
                        <span>{person.age} years old</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{person.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Last seen: {person.lastSeen}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{person.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Characteristics:</p>
                      <div className="flex flex-wrap gap-2">
                        {person.characteristics.map((char) => (
                          <span key={char} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                            {char}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-xs text-gray-500">Reported: {person.dateReported}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Results Found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
