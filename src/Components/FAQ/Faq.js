import React, { useState } from "react";

export default function Faq() {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "Why Should You Adopt a Dog or Cat?",
      answer:
        "Every year, thousands of loving pets wait for a forever home. Adopting a pet not only saves a life but also gives you a loyal companion. It's more affordable and compassionate than buying from breeders.",
    },
    {
      question: "Is there any fee to adopt a pet?",
      answer:
        "No. Pet adoption through AdoptMe is completely free. In some cases, transportation costs may apply if the pet is coming from another city.",
    },
    {
      question: "How old do I need to be to adopt a pet?",
      answer: "You must be at least 18 years old to adopt a pet.",
    },
    {
      question: "Can I return an adopted pet?",
      answer:
        "If circumstances genuinely prevent you from keeping the pet, we encourage you to contact us. We'll help ensure the pet finds another safe and loving home.",
    },
  ];

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            FAQ
          </p>

          <h2 className="text-5xl font-bold text-slate-800 mt-2">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-500 mt-4">
            Everything you need to know before adopting your new best friend.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-lg hover:bg-blue-50 transition"
              >
                {faq.question}

                <span className="text-2xl font-bold">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <div className="px-6 pb-5 text-gray-600 leading-7">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}