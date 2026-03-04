"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { BarChart3, Users, CheckCircle, Trash2, Edit2, AlertCircle } from "lucide-react"

interface MissingPerson {
  id: string
  name: string
  age: number
  location: string
  status: "missing" | "found" | "deceased"
  dateReported: string
  characteristics: string[]
}

export function AdminDashboard() {
  const [persons, setPersons] = useState<MissingPerson[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editStatus, setEditStatus] = useState<"missing" | "found" | "deceased">("missing")

  useEffect(() => {
    const storedPersons = localStorage.getItem("missingPersons")
    if (storedPersons) {
      setPersons(JSON.parse(storedPersons))
    }
  }, [])

  const handleStatusChange = (id: string, newStatus: "missing" | "found" | "deceased") => {
    const updated = persons.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    setPersons(updated)
    localStorage.setItem("missingPersons", JSON.stringify(updated))
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    const updated = persons.filter((p) => p.id !== id)
    setPersons(updated)
    localStorage.setItem("missingPersons", JSON.stringify(updated))
  }

  const stats = {
    total: persons.length,
    missing: persons.filter((p) => p.status === "missing").length,
    found: persons.filter((p) => p.status === "found").length,
    deceased: persons.filter((p) => p.status === "deceased").length,
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 text-balance">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Manage cases and platform data</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-8 h-8 text-blue-600" />
                <p className="text-sm text-gray-600">Total Cases</p>
              </div>
              <p className="text-4xl font-bold text-gray-900">{stats.total}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-8 h-8 text-red-600" />
                <p className="text-sm text-gray-600">Missing</p>
              </div>
              <p className="text-4xl font-bold text-red-600">{stats.missing}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <p className="text-sm text-gray-600">Found</p>
              </div>
              <p className="text-4xl font-bold text-green-600">{stats.found}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <BarChart3 className="w-8 h-8 text-gray-600" />
                <p className="text-sm text-gray-600">Deceased</p>
              </div>
              <p className="text-4xl font-bold text-gray-600">{stats.deceased}</p>
            </div>
          </div>

          {/* Cases Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">All Cases</h2>
            </div>

            {persons.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Reported</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {persons.map((person) => (
                      <tr key={person.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-medium text-gray-900">{person.name}</td>
                        <td className="px-6 py-4 text-gray-600">{person.age}</td>
                        <td className="px-6 py-4 text-gray-600">{person.location}</td>
                        <td className="px-6 py-4">
                          {editingId === person.id ? (
                            <select
                              value={editStatus}
                              onChange={(e) => handleStatusChange(person.id, e.target.value as any)}
                              className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="missing">Missing</option>
                              <option value="found">Found</option>
                              <option value="deceased">Deceased</option>
                            </select>
                          ) : (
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
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{person.dateReported}</td>
                        <td className="px-6 py-4 space-x-2">
                          <button
                            onClick={() => {
                              setEditingId(person.id)
                              setEditStatus(person.status)
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition inline-flex items-center gap-1"
                          >
                            <Edit2 className="w-4 h-4" />
                            <span className="text-sm">Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(person.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="text-sm">Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No cases yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
