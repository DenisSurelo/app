import React, { useState } from "react";
import styled from "styled-components";
import { unsplash } from "../utils/images";

const Section = styled.section`
  max-width: 1100px;
  margin: 2rem auto;
  padding: 1rem;
`;

const Title = styled.h3`
  margin-bottom: 1.5rem;
  font-size: 1.6rem;
  font-weight: 600;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.3s ease, opacity 0.3s ease;
  &:hover {
    transform: scale(1.05);
    opacity: 0.9;
  }

  @media (max-width: 768px) {
    height: 140px;
  }

  @media (max-width: 480px) {
    height: 120px;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalImage = styled.img`
  max-width: 90%;
  max-height: 80%;
  border-radius: 10px;
`;

const Arrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  z-index: 1001;
  &:hover {
    color: #ffa85c;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 30px;
  right: 40px;
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  &:hover {
    color: #ffa85c;
  }
`;

const images = [
  "photo-1506744038136-46273834b3fb",
  "photo-1501785888041-af3ef285b470",
  "photo-1500530855697-b586d89ba3ee",
  "photo-1507525428034-b723cf961d3e",
  "photo-1502082553048-f009c37129b9",
  "photo-1519681393784-d120267933ba",
  "photo-1507149833265-60c372daea22",
  "photo-1518717758536-85ae29035b6d",
  "photo-1525253086316-d0c936c814f8",
  "photo-1517849845537-4d257902454a",
  "photo-1558788353-f76d92427f16",
  "photo-1517423440428-a5a00ad493e8",
];

const GallerySlider = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleOpen = (index) => setSelectedIndex(index);
  const handleClose = () => setSelectedIndex(null);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section>
      <Title>Beautiful nature</Title>
      <Gallery>
        {images.map((src, i) => (
          <Image
            key={src}
            src={unsplash(src, 480)}
            alt={`Nature ${i + 1}`}
            width="480"
            height="160"
            loading="lazy"
            decoding="async"
            onClick={() => handleOpen(i)}
          />
        ))}
      </Gallery>

      {selectedIndex !== null && (
        <ModalOverlay onClick={handleClose}>
          <Arrow style={{ left: "40px" }} onClick={handlePrev}>❮</Arrow>
          <ModalImage src={unsplash(images[selectedIndex], 1600)} alt={`Nature ${selectedIndex + 1}`} />
          <Arrow style={{ right: "40px" }} onClick={handleNext}>❯</Arrow>
          <CloseButton onClick={handleClose}>✕</CloseButton>
        </ModalOverlay>
      )}
    </Section>
  );
};

export default GallerySlider;
