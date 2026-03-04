export function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Search or Post",
      description: "Search for missing loved ones or post your own profile",
    },
    {
      number: "2",
      title: "Provide Details",
      description: "Share photos, physical description, and last known location",
    },
    {
      number: "3",
      title: "Community Help",
      description: "Others can view, share, and help identify matches",
    },
    {
      number: "4",
      title: "Reunite",
      description: "Connect directly when a match is found",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 text-balance">How It Works</h2>
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
