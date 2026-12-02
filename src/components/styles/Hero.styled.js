import styled from "styled-components";

export const HeroSection = styled.section`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #fff;
  position: relative;
  padding: 0 2rem;

  @media (max-width: 1024px) {
    height: 80vh;
    padding: 1.5rem;
  }

  @media (max-width: 768px) {
    height: 70vh;
    padding: 1rem;
  }

  @media (max-width: 480px) {
    height: 60vh;
    padding: 0.5rem;
  }
`;

export const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.55);
`;

export const Content = styled.div`
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
    max-width: 90%;
  }
`;

export const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  margin-bottom: 1.5rem;
  text-shadow: 2px 2px 6px rgba(0,0,0,0.6);

  @media (max-width: 1024px) {
    font-size: 2.5rem;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.6rem;
  }
`;

export const InfoWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  font-size: 1.1rem;
  line-height: 1.6;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    font-size: 1rem;
  }
`;

export const Divider = styled.div`
  width: 2px;
  height: 140px;
  background: #fff;
  margin-left: 220px;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const SearchWrapper = styled.div`
  display: flex;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  width: 625px;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);

  @media (max-width: 1024px) {
    width: 500px;
  }

  @media (max-width: 768px) {
    width: 90%;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

export const Input = styled.input`
  flex: 1;
  padding: 0.8rem 1rem;
  border: none;
  font-size: 1rem;
  color: #333;
  &::placeholder {
    color: #999;
    font-style: italic;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    padding: 0.6rem;
  }
`;

export const SearchButton = styled.button`
  background: #FFA85C;
  border: none;
  padding: 0.8rem 1.2rem;
  cursor: pointer;
  font-size: 1.2rem;
  color: #000;
  font-weight: 600;
  transition: background 0.3s ease;
  &:hover {
    background: #FF8C42;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    padding: 0.6rem 1rem;
  }
`;

export const Paragraph = styled.p`
  position: absolute;
  width: 395px;
  height: auto;
  font-size: 24px;
  font-weight: 500;
  line-height: 1.6;
  color: #fff;
  font-family: "DM Sans", sans-serif;
  margin-left: -340px;

  @media (max-width: 1024px) {
    font-size: 20px;
    margin-left: -300px;
    width: 300px;
  }

  @media (max-width: 768px) {
    position: static;
    margin: 1rem auto;
    width: 90%;
    text-align: center;
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
    width: 100%;
  }
`;

export const DataA = styled.p`
  font-family: "DM Sans", sans-serif;
  font-weight: 500;
  font-size: 24px;

  @media (max-width: 768px) {
    font-size: 20px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;
