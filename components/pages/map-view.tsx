"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { MapPin, Users, AlertCircle } from "lucide-react"

interface MissingPerson {
  id: string
  name: string
  age: number
  location: string
  status: "missing" | "found" | "deceased"
  photo?: string
}

export function MapView() {
  const [persons, setPersons] = useState<MissingPerson[]>([])
  const [selectedPerson, setSelectedPerson] = useState<MissingPerson | null>(null)
  const [locationCounts, setLocationCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    const storedPersons = localStorage.getItem("missingPersons")
    if (storedPersons) {
      const data = JSON.parse(storedPersons)
      setPersons(data)

      // Count by location
      const counts: Record<string, number> = {}
      data.forEach((person: MissingPerson) => {
        counts[person.location] = (counts[person.location] || 0) + 1
      })
      setLocationCounts(counts)
    }
  }, [])

  const uniqueLocations = Object.keys(locationCounts)
  const missingCount = persons.filter((p) => p.status === "missing").length

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Missing Persons Map</h1>
            <p className="text-lg text-gray-600">Visualize cases by location</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-red-600" />
                <div>
                  <p className="text-sm text-gray-600">Missing Persons</p>
                  <p className="text-3xl font-bold text-gray-900">{missingCount}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Locations</p>
                  <p className="text-3xl font-bold text-gray-900">{uniqueLocations.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Total Records</p>
                  <p className="text-3xl font-bold text-gray-900">{persons.length}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Location List */}
            <div className="md:col-span-1 bg-white rounded-lg shadow-md p-6 h-fit">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Locations</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {uniqueLocations.map((location) => (
                  <div
                    key={location}
                    className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50 transition border-l-4 border-blue-600"
                  >
                    <p className="font-semibold text-gray-900">{location}</p>
                    <p className="text-sm text-gray-600">{locationCounts[location]} cases</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Visualization */}
            <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Cases by Location</h2>
              <div className="space-y-4">
                {uniqueLocations.map((location) => (
                  <div key={location} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">{location}</span>
                      <span className="text-sm font-semibold text-gray-600">{locationCounts[location]} cases</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-red-500 to-red-600 h-full rounded-full transition-all"
                        style={{
                          width: `${(locationCounts[location] / Math.max(...Object.values(locationCounts))) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Details Section */}
              <div className="mt-8 border-t pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Cases in Selected Location</h3>
                {selectedPerson ? (
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex items-start gap-4">
                      {selectedPerson.photo && (
                        <img
                          src={selectedPerson.photo || "/placeholder.svg"}
                          alt={selectedPerson.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      )}
                      <div>
                        <h4 className="font-bold text-gray-900">{selectedPerson.name}</h4>
                        <p className="text-sm text-gray-600">{selectedPerson.age} years old</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                          Missing
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600">Select a case from the list to view details</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
