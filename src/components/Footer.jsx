import React from "react";
import styled from "styled-components";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import logo from "../assets/logo.png"; // твоя картинка логотипа

const FooterWrapper = styled.footer`
  background-color: #ffb373;
  padding: 2rem 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }

  @media (max-width: 600px) {
    padding: 1.5rem 1rem;
  }
`;

const LogoImg = styled.img`
  height: 70px;
  cursor: pointer;

  @media (max-width: 600px) {
    height: 60px;
  }
`;

const Address = styled.div`
  text-align: center;
  font-size: 0.95rem;
  color: #000;
  line-height: 1.3;
  h4 {
    font-weight: 600;
    margin-bottom: 0.3rem;
  }
  p {
    margin: 0.2rem 0;
  }

  @media (max-width: 1024px) {
    order: 2;
  }
`;

const Contact = styled.div`
  text-align: right;
  font-size: 0.95rem;
  color: #000;
  h4 {
    font-weight: 600;
    margin-bottom: 0.3rem;
  }

  @media (max-width: 1024px) {
    text-align: center;
    order: 3;
  }
`;

const Icons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
  font-size: 1.6rem;
  a {
    transition: transform 0.2s ease;
    &:hover {
      transform: scale(1.2);
    }
  }

  @media (max-width: 1024px) {
    justify-content: center;
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <LogoImg src={logo} alt="Forecast Logo" />

      <Address>
        <h4>Address</h4>
        <p>Svobody str. 35</p>
        <p>Kyiv</p>
        <p>Ukraine</p>
      </Address>

      <Contact>
        <h4>Contact us</h4>
        <Icons>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram color="#E1306C" />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF color="#1877F2" />
          </a>
          <a href="https://www.whatsapp.com" target="_blank" rel="noreferrer">
            <FaWhatsapp color="#25D366" />
          </a>
        </Icons>
      </Contact>
    </FooterWrapper>
  );
};

export default Footer;
