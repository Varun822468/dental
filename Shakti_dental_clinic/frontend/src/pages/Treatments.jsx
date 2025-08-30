// src/pages/Treatments.jsx
import React from "react";
import { Link } from "react-router-dom";

// ✅ Correct & consistent image imports
import TeethCleaningImg from "../assets/Teeth Cleaning.png";
import ToothFillingImg from "../assets/Tooth-Filling.jpg";
import ToothExtractionImg from "../assets/Teeth Extraction.png";
import DentureImg from "../assets/Artificial Complete Denture.png";
import ImplantsImg from "../assets/Impants.png";
import LaserImg from "../assets/Laser-Surgery.png";
import RootCanalImg from "../assets/Root Canal Treatment.png";
import WisdomToothImg from "../assets/Wisdom Teeth Removal.png";
import FixedPartialImg from "../assets/Fixed Partial Denture.png";
import WhiteningImg from "../assets/Bleaching.png";
import VeneerImg from "../assets/Veneer Treatment.jpg";
import PediatricImg from "../assets/Pediatric-dentistry.png";
import FlapSurgeryImg from "../assets/Flap-surgery.png";
import OrthoImg from "../assets/Orthodonic-Treatment.png";
import AlignerImg from "../assets/Aligner.png";

export const treatmentsData = [
  { id: 0, title: "Teeth Cleaning & Scaling", img: TeethCleaningImg, desc: "At Sakthi Dental Clinic, we offer advanced..." },
  { id: 1, title: "Tooth Filling", img: ToothFillingImg, desc: "Restoring smiles through expert tooth filling services..." },
  { id: 2, title: "Tooth Extraction", img: ToothExtractionImg, desc: "Gentle and comfortable extraction..." },
  { id: 3, title: "Artificial Complete Denture", img: DentureImg, desc: "High-quality complete dentures..." },
  { id: 4, title: "Dental Implants", img: ImplantsImg, desc: "Modern, reliable tooth replacement..." },
  { id: 5, title: "Laser Dentistry", img: LaserImg, desc: "Precise, minimally invasive treatments..." },
  { id: 6, title: "Root Canal Therapy", img: RootCanalImg, desc: "Remove infection and preserve tooth structure..." },
  { id: 7, title: "Wisdom Tooth Extraction", img: WisdomToothImg, desc: "Gentle wisdom tooth removal..." },
  { id: 8, title: "Fixed Partial Denture (Bridge)", img: FixedPartialImg, desc: "Secure tooth replacement..." },
  { id: 9, title: "Teeth Whitening (Bleaching)", img: WhiteningImg, desc: "Brighten your smile safely..." },
  { id: 10, title: "Veneers", img: VeneerImg, desc: "Thin shells to cover imperfections..." },
  { id: 11, title: "Pediatric Dentistry", img: PediatricImg, desc: "Gentle dental care for children..." },
  { id: 12, title: "Flap Surgery", img: FlapSurgeryImg, desc: "Treatment for advanced gum disease..." },
  { id: 13, title: "Orthodontic Braces", img: OrthoImg, desc: "Metal, ceramic, or lingual braces..." },
  { id: 14, title: "Clear Aligners", img: AlignerImg, desc: "Transparent trays to align teeth..." }
];

export default function Treatments() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pt-28">
      <h1 className="text-3xl font-bold text-center mb-10">Our Treatments</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {treatmentsData.map((item) => (
          <Link
            to={`/treatment/${item.id}`} // ✅ id-based routing for detail page
            key={item.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition block"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold">{item.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
