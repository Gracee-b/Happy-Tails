import React from "react";
import Dog from "../Journey/dog.jpeg";

export default function Journey() {
  const features = [
    {
      icon: "🔍",
      title: "Search Pets",
      text: "Browse dogs, cats, and other pets near your location using a simple search.",
    },
    {
      icon: "📞",
      title: "Connect",
      text: "Contact the shelter or pet owner directly and arrange a safe meet-up.",
    },
    {
      icon: "❤️",
      title: "Adopt with Love",
      text: "Complete the adoption process and give a deserving pet a forever home.",
    },
    {
      icon: "🩺",
      title: "Free Vet Consultation",
      text: "Receive complimentary guidance to help your new companion settle into their new home.",
    },
  ];

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={Dog}
            alt="Dog"
            className="rounded-3xl shadow-2xl w-full max-w-lg"
          />
        </div>

        {/* Right Content */}
        <div>

          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Your Adoption Journey
          </p>

          <h2 className="text-5xl font-bold text-slate-800 mt-2 mb-8">
            Simple, Safe & Stress-Free
          </h2>

          <div className="space-y-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
              >
                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 mt-2 leading-7">
                      {item.text}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}