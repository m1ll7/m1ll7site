"use client";

import { useState } from "react";
import Lightbox from "../components/Lightbox";

export default function BuildingPage() {
  const [activeImage, setActiveImage] = useState(null);

  // Image lists (edit filenames here only)
  const dayImages = [
    "/building/buildingday01.jpg",
    "/building/buildingday03.jpg",
    "/building/buildingday04.jpg",
    "/building/buildingday09.jpg",
    "/building/buildingday05.jpg",
    "/building/buildingday06.jpg",
    "/building/buildingday07.jpg",
    "/building/buildingday08.jpg",
  ];

  const nightImages = [
    "/building/buildingnight01.jpg",
    "/building/buildingnight05.jpg",
    "/building/buildingnight09.jpg",
    "/building/building.fill.jpg",
    "/building/buildingnight06.jpg",
    "/building/buildingnight07.jpg",
    "/building/buildingnight08.jpg",
    "/building/buildingnight02.jpg",
  ];

  const moreImages = [
    "/building/buildingnight01.jpg",
    
  ];

  return (
    <div className="shell">
      {/* Lightbox overlay (click background or press ESC to close) */}
      <Lightbox
        src={activeImage}
        alt="Expanded view"
        onClose={() => setActiveImage(null)}
      />

      <header className="page-header">
        <div className="page-title">Poprott Tower</div>
        <div className="page-subtitle">
          A paper model building made from cut and folded paper.
        </div>
      </header>

      {/* DAY GRID */}
      <section className="building-block">
        <div className="building-block-title">Day</div>

        <div className="building-grid building-grid--free">
          {dayImages.map((src, i) => (
            <img
              key={src}
              className="building-img"
              src={src}
              alt={`Building day ${i + 1}`}
              onClick={() => setActiveImage(src)}
            />
          ))}
        </div>
      </section>

      {/* NIGHT GRID */}
      <section className="building-block">
        <div className="building-block-title">Night</div>

        <div className="building-grid building-grid--free">
          {nightImages.map((src, i) => (
            <img
              key={src}
              className="building-img"
              src={src}
              alt={`Building night ${i + 1}`}
              onClick={() => setActiveImage(src)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
