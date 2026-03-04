"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Upload, AlertCircle, CheckCircle } from "lucide-react"

interface ProfileFormData {
  name: string
  age: number
  lastLocation: string
  description: string
  characteristics: string[]
  contactEmail: string
  contactPhone: string
  newCharacteristic: string
}

export function PostProfile() {
  const [formData, setFormData] = useState<ProfileFormData>({
    name: "",
    age: 25,
    lastLocation: "",
    description: "",
    characteristics: [],
    contactEmail: "",
    contactPhone: "",
    newCharacteristic: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [photo, setPhoto] = useState<string | null>(null)

  const handleAddCharacteristic = () => {
    if (formData.newCharacteristic.trim()) {
      setFormData({
        ...formData,
        characteristics: [...formData.characteristics, formData.newCharacteristic],
        newCharacteristic: "",
      })
    }
  }

  const handleRemoveCharacteristic = (index: number) => {
    setFormData({
      ...formData,
      characteristics: formData.characteristics.filter((_, i) => i !== index),
    })
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newProfile = {
      id: Date.now().toString(),
      name: formData.name,
      age: formData.age,
      lastSeen: new Date().toISOString().split("T")[0],
      location: formData.lastLocation,
      description: formData.description,
      characteristics: formData.characteristics,
      status: "missing" as const,
      dateReported: new Date().toISOString().split("T")[0],
      photo: photo || undefined,
      contactEmail: formData.contactEmail,
      contactPhone: formData.contactPhone,
    }

    // Load existing data
    const existing = localStorage.getItem("missingPersons")
    const allPersons = existing ? JSON.parse(existing) : []

    // Add new profile
    allPersons.unshift(newProfile)
    localStorage.setItem("missingPersons", JSON.stringify(allPersons))

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        age: 25,
        lastLocation: "",
        description: "",
        characteristics: [],
        contactEmail: "",
        contactPhone: "",
        newCharacteristic: "",
      })
      setPhoto(null)
    }, 3000)
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Post Your Profile</h1>
            <p className="text-lg text-gray-600">Help people find you by posting your details</p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900">Profile Posted Successfully!</h3>
                <p className="text-green-800 text-sm">
                  Your profile is now visible to others. They can contact you to help.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Photo</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {photo ? (
                  <div className="space-y-3">
                    <img
                      src={photo || "/placeholder.svg"}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg mx-auto"
                    />
                    <button
                      type="button"
                      onClick={() => setPhoto(null)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Change Photo
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer space-y-2">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                    <p className="text-gray-600">Click to upload or drag and drop</p>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                )}
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
                <input
                  type="number"
                  required
                  min="0"
                  max="120"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Known Location *</label>
              <input
                type="text"
                required
                value={formData.lastLocation}
                onChange={(e) => setFormData({ ...formData, lastLocation: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="City, State/Country"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Any additional information that might help others find you (e.g., distinguishing marks, medical conditions, last clothing worn)..."
              />
            </div>

            {/* Characteristics */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Physical Characteristics</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={formData.newCharacteristic}
                  onChange={(e) => setFormData({ ...formData, newCharacteristic: e.target.value })}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddCharacteristic()
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Brown hair, Tattoo on left arm..."
                />
                <button
                  type="button"
                  onClick={handleAddCharacteristic}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.characteristics.map((char, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {char}
                    <button
                      type="button"
                      onClick={() => handleRemoveCharacteristic(index)}
                      className="text-blue-600 hover:text-blue-800 font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-6 border-t">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Post Your Profile
              </button>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-900">
                Your profile will be visible to search and can help others find you. Please provide accurate
                information.
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
