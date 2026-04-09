import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles.css";

export default function SacredHeritageModule() {

  // 🌿 STEP 1 — Data
  const SACRED_DATA = [
    {
      name: "Temple Offerings",
      emoji: "🛕",
      context: "Food prepared as offerings in temples, often simple, sattvic, and cooked with devotion.",
      recipes: [
        { name: "Pongal", desc: "Rice-lentil dish offered in South Indian temples" },
        { name: "Peda", desc: "Milk sweet offered in North Indian temples" }
      ]
    },
    {
      name: "Community Kitchens",
      emoji: "🍲",
      context: "Large-scale cooking traditions serving free meals to communities.",
      recipes: [
        { name: "Langar Dal", desc: "Simple dal served in gurudwaras" },
        { name: "Khichdi", desc: "Nutritious rice-lentil meal for all" }
      ]
    },
    {
      name: "Harvest Rituals",
      emoji: "🌾",
      context: "Celebratory dishes made during harvest festivals across regions.",
      recipes: [
        { name: "Puran Poli", desc: "Sweet flatbread for festivals" },
        { name: "Payasam", desc: "Sweet pudding made during celebrations" }
      ]
    },
    {
      name: "Monastic Diets",
      emoji: "🧘",
      context: "Minimalist, balanced diets followed by monks and ascetics.",
      recipes: [
        { name: "Satvik Khichdi", desc: "Light, easily digestible meal" },
        { name: "Fruit Bowl", desc: "Raw and natural foods" }
      ]
    }
  ];

  // 🎯 STEP 2 — State
  const [selectedCategory, setSelectedCategory] = useState(SACRED_DATA[0]);

  return (
    <div className="page">
      <Link to="/" className="page-back">← Back</Link>

      <div className="page-header">
        <h1 className="page-title">Sacred Food & Rituals</h1>
        <p className="page-sub">
          Explore food traditions rooted in spirituality, rituals, and community practices
        </p>
      </div>

      {/* 🔘 STEP 3 — Filter Buttons */}
      <div className="filter-bar">
        {SACRED_DATA.map((item, index) => (
          <button
            key={index}
            className={`filter-btn ${
              selectedCategory.name === item.name ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(item)}
          >
            {item.emoji} {item.name}
          </button>
        ))}
      </div>

      {/* 📜 STEP 4 — Context Banner */}
      <div className="context-banner">
        <h3>{selectedCategory.emoji} {selectedCategory.name}</h3>
        <p>{selectedCategory.context}</p>
      </div>

      {/* 🍽️ STEP 5 — Recipe Cards */}
      <div className="grid">
        {selectedCategory.recipes.map((recipe, index) => (
          <div className="card" key={index}>
            <div className="card-img">🍽️</div>
            <div className="card-body">
              <div className="card-title">{recipe.name}</div>
              <div className="card-sub">{recipe.desc}</div>
              <span className="tag">{selectedCategory.name}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}