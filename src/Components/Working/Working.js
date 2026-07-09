import React from "react";

export default function Working() {
  const steps = [
    {
      icon: "🔍",
      title: "Search",
      description:
        "Browse hundreds of adorable pets near you using your location or ZIP code.",
    },
    {
      icon: "🤝",
      title: "Meet",
      description:
        "Connect with shelters or pet owners and schedule a safe meet-and-greet.",
    },
    {
      icon: "🏡",
      title: "Adopt",
      description:
        "Complete the adoption process and welcome your new best friend home.",
    },
  ];

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Simple Process
          </p>

          <h2 className="text-5xl font-extrabold text-slate-800 mt-2">
            How It Works
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Adopting your perfect companion is easy in just three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-10 text-center hover:-translate-y-3 hover:shadow-2xl transition duration-300"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-4xl">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6 text-slate-800">
                {step.title}
              </h3>

              <p className="text-gray-500 mt-4 leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
