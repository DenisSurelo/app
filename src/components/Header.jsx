import React, { useState } from "react";
import ModalForm from "./ModalForm";
import { getUser } from "../utils/storage";
import { HeaderWrapper, LogoImg, Nav, NavLink, UserButton, UserAvatar } from "./styles/Header.styled";
import logo from "../assets/logo.png";
import userIcon from "../assets/user 1.png";

const Header = () => {
  const [user] = useState(getUser); // lazy init: parse localStorage once
  const [open, setOpen] = useState(false);

  return (
    <HeaderWrapper>
      <LogoImg src={logo} alt="WeatherApp Logo" />
      <Nav>
      <NavLink href="#who">Who we are</NavLink>
        <NavLink href="#contacts">Contacts</NavLink>
        <NavLink href="#menu">Menu</NavLink>
      </Nav>
      {user ? (
        <UserAvatar src={userIcon} alt="User Avatar" />
      ) : (
        <UserButton onClick={() => setOpen(true)}>Sign Up</UserButton>
      )}
      {open && <ModalForm close={() => setOpen(false)} />}
    </HeaderWrapper>
  );
};

export default Header;
