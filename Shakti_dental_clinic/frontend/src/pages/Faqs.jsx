// src/pages/Faqs.jsx
import React, { useState } from "react";

const faqs = [
  {
    q: "Can medication completely relieve tooth pain?",
    a: "Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying and treating the root cause of the pain through professional dental care."
  },
  {
    q: "Does teeth scaling cause enamel damage, sensitivity, or gaps between teeth?",
    a: "No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn’t damage enamel or create gaps. Some temporary sensitivity may occur, but it usually subsides as gums heal and reattach to the teeth."
  },
  {
    q: "Can fluorosis stains be removed through scaling?",
    a: "Scaling can remove surface (extrinsic) stains but not fluorosis, which is an internal (intrinsic) stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement."
  },
  {
    q: "Can painful teeth be treated with fillings?",
    a: "Not always. If the cavity has reached the pulp—the innermost layer of the tooth—simple filling won’t help. In such cases, root canal treatment or tooth extraction might be necessary. Fillings are effective only when the damage is limited to the outer layers (enamel and dentin)."
  },
  {
    q: "Is placing a cap or crown necessary after root canal treatment (RCT)?",
    a: "Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability, especially during chewing."
  },
  {
    q: "Can milk teeth need root canal treatment (RCT)?",
    a: "Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss."
  },
  {
    q: "How can I maintain good oral hygiene?",
    a: "Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups with your dentist to maintain healthy teeth and gums."
  },
  {
    q: "What is the best age to get braces?",
    a: "Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, some cases may benefit from earlier intervention depending on the condition."
  },
  {
    q: "Do all wisdom teeth need to be removed?",
    a: "No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth."
  },
  {
    q: "Is it important to replace missing teeth after extraction?",
    a: "Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function."
  },
  {
    q: "What are the benefits of dental implants?",
    a: "Dental implants restore both the appearance and functionality of missing teeth. They provide a stable, natural-looking solution that can improve confidence and overall quality of life."
  },
  {
    q: "Which type of toothbrush and toothpaste should I use?",
    a: "Use a soft or medium-bristled toothbrush with a small head for better reach. Choose a non-abrasive fluoride toothpaste and replace your toothbrush every three months for optimal hygiene."
  },
  {
    q: "What causes tooth sensitivity?",
    a: "Tooth sensitivity can result from enamel wear (due to attrition or abrasion), tooth decay, exposed tooth roots, or hairline cracks in the teeth."
  },
  {
    q: "How often should I see a dentist?",
    a: "Visiting your dentist every six months is recommended for routine check-ups, professional cleaning, and preventive care to maintain good oral health."
  }
];

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 pt-28">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-900">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-lg shadow-sm overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(i)}
              className="w-full flex justify-between items-center px-4 py-3 text-left text-gray-800 font-medium focus:outline-none"
            >
              <span>{item.q}</span>
              <span className="text-xl">
                {openIndex === i ? "−" : "+"}
              </span>
            </button>

            {openIndex === i && (
              <div className="px-4 pb-4 text-gray-600 animate-fadeIn">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default Faqs;
