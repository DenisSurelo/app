import styled from "styled-components";

export const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #ffffff;
  color: #000000;
  position: sticky;
  top: 0;
  z-index: 1000;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

export const Logo = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 1rem;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const NavLink = styled.a`
  text-decoration: none;
  color: #000000;
  font-weight: 500;
  transition: opacity 0.3s ease;
  margin-left: -200px;

  &:hover {
    opacity: 0.7;
  }
`;

export const UserButton = styled.button`
  background: #ff6600;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;
  margin-left: 100px;


  &:hover {
    background: #e65c00;
  }
`;

export const LogoImg = styled.img`
  height: 50px;
  cursor: pointer;
`;

export const UserAvatar = styled.img`
  height: 40px;
  width: 40px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid #fff;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`;
