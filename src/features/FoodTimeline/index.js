import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";

export default function FoodTimeline() {

  // 🔥 STEP 1 — Static Data
  const eras = [
    {
      year: "2600 BC",
      era: "Indus Valley",
      dish: "🫙",
      desc: "Early grains, lentils, and primitive cooking methods"
    },
    {
      year: "1500 BC",
      era: "Vedic Age",
      dish: "🥛",
      desc: "Milk, ghee, barley and simple vegetarian meals"
    },
    {
      year: "1200 AD",
      era: "Medieval India",
      dish: "🍖",
      desc: "Introduction of rich curries and Mughlai cuisine"
    },
    {
      year: "1600 AD",
      era: "Mughal Era",
      dish: "🍛",
      desc: "Biryani, kebabs, and aromatic spices flourish"
    },
    {
      year: "1800 AD",
      era: "Colonial India",
      dish: "🍵",
      desc: "Tea culture and fusion dishes emerge"
    },
    {
      year: "2000+",
      era: "Modern India",
      dish: "🍕",
      desc: "Fusion food, global influence, street food boom"
    }
  ];

  return (
    <div className="page">
      {/* 🔙 Back */}
      <Link to="/" className="page-back">← Back</Link>

      {/* 🧠 Header */}
      <div className="page-header">
        <h1 className="page-title">Historical Food Timeline</h1>
        <p className="page-sub">
          Explore how Indian cuisine evolved across centuries
        </p>
      </div>

      {/* ⚠️ TODO Banner */}
      <div className="todo-banner">
        <strong>Timeline Feature</strong>
        Horizontally scrollable food history with connected nodes
      </div>

      {/* 🚀 Timeline */}
      <div className="timeline-container">
        <div className="timeline">
          {eras.map((item, index) => (
            <div className="timeline-node" key={index}>

              {/* Line (except last) */}
              {index !== eras.length - 1 && (
                <div className="line"></div>
              )}

              {/* Dot */}
              <div className="dot"></div>

              {/* Content */}
              <div className="content">
                <h3>{item.year}</h3>
                <h4>{item.era}</h4>
                <div className="dish">{item.dish}</div>
                <p>{item.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}