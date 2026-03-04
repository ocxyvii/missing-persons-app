import { Search, Users, MapPin, Bell, Shield, BarChart3 } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Search,
      title: "Advanced Search",
      description: "Search by name, age, location, physical characteristics, and distinctive features",
    },
    {
      icon: Users,
      title: "Post Your Profile",
      description: "Missing persons can post their own details to help others find them",
    },
    {
      icon: MapPin,
      title: "Interactive Map",
      description: "Visualize missing persons cases geographically in your area",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Get alerts when potential matches appear in your search criteria",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Data moderation and security measures to protect privacy",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track case progress and statistics for investigative support",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 text-balance">
          Powerful Features to Help Reunite Families
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
