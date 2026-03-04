"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { AlertCircle, Bell, CheckCircle, Link2 } from "lucide-react"

interface MissingPerson {
  id: string
  name: string
  age: number
  location: string
  description: string
  characteristics: string[]
  status: "missing" | "found" | "deceased"
  dateReported: string
  photo?: string
  contactEmail?: string
}

interface Match {
  person1: MissingPerson
  person2: MissingPerson
  matchScore: number
  reasons: string[]
}

export function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [dismissedMatches, setDismissedMatches] = useState<Set<string>>(new Set())
  const [filterMinScore, setFilterMinScore] = useState(60)

  useEffect(() => {
    const storedPersons = localStorage.getItem("missingPersons")
    if (storedPersons) {
      const persons: MissingPerson[] = JSON.parse(storedPersons)

      // Calculate matches
      const calculatedMatches = calculateMatches(persons)
      setMatches(calculatedMatches.sort((a, b) => b.matchScore - a.matchScore))

      // Load dismissed matches
      const dismissed = localStorage.getItem("dismissedMatches")
      if (dismissed) {
        setDismissedMatches(new Set(JSON.parse(dismissed)))
      }
    }
  }, [])

  const calculateMatches = (persons: MissingPerson[]): Match[] => {
    const matches: Match[] = []

    for (let i = 0; i < persons.length; i++) {
      for (let j = i + 1; j < persons.length; j++) {
        const person1 = persons[i]
        const person2 = persons[j]

        // Skip if both have same status (especially if both found/deceased)
        if (person1.status !== "missing" && person2.status !== "missing") {
          continue
        }

        const { score, reasons } = calculateMatchScore(person1, person2)

        if (score >= 50) {
          // Minimum threshold
          matches.push({
            person1,
            person2,
            matchScore: score,
            reasons,
          })
        }
      }
    }

    return matches
  }

  const calculateMatchScore = (person1: MissingPerson, person2: MissingPerson) => {
    let score = 0
    const reasons: string[] = []

    // Age similarity (within 5 years = high score, within 10 = medium)
    const ageDiff = Math.abs(person1.age - person2.age)
    if (ageDiff <= 2) {
      score += 25
      reasons.push(`Similar age (${person1.age} vs ${person2.age})`)
    } else if (ageDiff <= 5) {
      score += 15
      reasons.push(`Close age range`)
    } else if (ageDiff <= 10) {
      score += 8
    }

    // Location similarity
    const sameCity = person1.location.split(",")[0].toLowerCase() === person2.location.split(",")[0].toLowerCase()
    const sameState =
      person1.location.split(",").slice(-1)[0]?.toLowerCase().trim() ===
      person2.location.split(",").slice(-1)[0]?.toLowerCase().trim()

    if (sameCity) {
      score += 20
      reasons.push("Same city")
    } else if (sameState) {
      score += 10
      reasons.push("Same state/region")
    }

    // Time proximity (reported within 30 days)
    const date1 = new Date(person1.dateReported)
    const date2 = new Date(person2.dateReported)
    const daysDiff = Math.abs((date1.getTime() - date2.getTime()) / (1000 * 60 * 60 * 24))

    if (daysDiff <= 30) {
      score += 15
      reasons.push(`Reported ${Math.round(daysDiff)} days apart`)
    }

    // Characteristic matching
    const matchedCharacteristics = person1.characteristics.filter((char) =>
      person2.characteristics.some(
        (char2) => char.toLowerCase().includes(char2.toLowerCase()) || char2.toLowerCase().includes(char.toLowerCase()),
      ),
    )

    if (matchedCharacteristics.length > 0) {
      score += matchedCharacteristics.length * 8
      reasons.push(`Shared characteristics: ${matchedCharacteristics.join(", ")}`)
    }

    // Description similarity (keyword matching)
    const keywords = extractKeywords(person1.description)
    const matchedKeywords = keywords.filter((keyword) =>
      person2.description.toLowerCase().includes(keyword.toLowerCase()),
    )

    if (matchedKeywords.length > 0) {
      score += matchedKeywords.length * 3
      reasons.push(`Similar description details`)
    }

    // Status consideration (missing + found nearby = high priority)
    if (
      (person1.status === "missing" && person2.status === "found") ||
      (person1.status === "found" && person2.status === "missing")
    ) {
      score += 10
      reasons.push("Potential reunion match")
    }

    return {
      score: Math.min(100, score),
      reasons: reasons.slice(0, 3), // Limit to top 3 reasons
    }
  }

  const extractKeywords = (text: string): string[] => {
    const words = text.toLowerCase().split(/\s+/)
    const stopWords = [
      "the",
      "a",
      "is",
      "was",
      "has",
      "have",
      "been",
      "be",
      "to",
      "of",
      "and",
      "or",
      "in",
      "on",
      "at",
      "by",
      "with",
      "for",
      "from",
      "as",
      "an",
      "may",
      "wearing",
      "last",
      "seen",
    ]
    return words.filter((w) => w.length > 3 && !stopWords.includes(w)).slice(0, 5)
  }

  const handleDismissMatch = (person1Id: string, person2Id: string) => {
    const matchKey = [person1Id, person2Id].sort().join("-")
    const newDismissed = new Set(dismissedMatches)
    newDismissed.add(matchKey)
    setDismissedMatches(newDismissed)
    localStorage.setItem("dismissedMatches", JSON.stringify(Array.from(newDismissed)))
  }

  const filteredMatches = matches.filter((m) => {
    const matchKey = [m.person1.id, m.person2.id].sort().join("-")
    return m.matchScore >= filterMinScore && !dismissedMatches.has(matchKey)
  })

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Potential Matches</h1>
            <p className="text-lg text-gray-600">AI-powered matching to help reunite families</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <Bell className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Active Matches</p>
                  <p className="text-3xl font-bold text-gray-900">{filteredMatches.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-orange-600" />
                <div>
                  <p className="text-sm text-gray-600">High Priority</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {filteredMatches.filter((m) => m.matchScore >= 80).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Total Reviewed</p>
                  <p className="text-3xl font-bold text-gray-900">{dismissedMatches.size}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">Minimum Match Score</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="50"
                max="100"
                value={filterMinScore}
                onChange={(e) => setFilterMinScore(Number.parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg font-bold text-blue-600 min-w-12">{filterMinScore}%</span>
            </div>
          </div>

          {/* Matches */}
          {filteredMatches.length > 0 ? (
            <div className="space-y-6">
              {filteredMatches.map((match, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="p-6">
                    {/* Match Score Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-blue-600">{Math.round(match.matchScore)}%</div>
                          <p className="text-sm text-gray-600">Match Score</p>
                        </div>
                        <div className="h-16 w-1 bg-gradient-to-b from-green-500 to-gray-200 rounded-full"></div>
                      </div>
                      <button
                        onClick={() => handleDismissMatch(match.person1.id, match.person2.id)}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                      >
                        Dismiss
                      </button>
                    </div>

                    {/* Match Reasons */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm font-semibold text-blue-900 mb-2">Why they match:</p>
                      <ul className="space-y-1">
                        {match.reasons.map((reason, i) => (
                          <li key={i} className="text-sm text-blue-800 flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Profiles */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {[match.person1, match.person2].map((person) => (
                        <div key={person.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex gap-4 mb-4">
                            {person.photo && (
                              <img
                                src={person.photo || "/placeholder.svg"}
                                alt={person.name}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                            )}
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-900">{person.name}</h3>
                              <p className="text-sm text-gray-600">{person.age} years old</p>
                              <span
                                className={`inline-block mt-2 px-2 py-1 text-xs font-semibold rounded ${
                                  person.status === "missing"
                                    ? "bg-red-100 text-red-800"
                                    : person.status === "found"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-gray-200 text-gray-800"
                                }`}
                              >
                                {person.status.charAt(0).toUpperCase() + person.status.slice(1)}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-2 text-sm">
                            <p>
                              <span className="font-medium text-gray-700">Location:</span> {person.location}
                            </p>
                            <p>
                              <span className="font-medium text-gray-700">Reported:</span> {person.dateReported}
                            </p>
                            {person.contactEmail && (
                              <p>
                                <span className="font-medium text-gray-700">Contact:</span> {person.contactEmail}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action */}
                    <div className="mt-6 pt-6 border-t flex gap-3">
                      <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center gap-2">
                        <Link2 className="w-4 h-4" />
                        Connect Profiles
                      </button>
                      <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium">
                        Report Match
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Matches Yet</h3>
              <p className="text-gray-600">New matches may appear as more people post their profiles</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
