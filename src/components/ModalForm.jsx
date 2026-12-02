import React, { useState } from "react";
import styled from "styled-components";
import { saveUser } from "../utils/storage";

const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const ModalBox = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  width: 350px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
  text-align: center;
`;

const Title = styled.h2`
  margin-bottom: 1.5rem;
  font-weight: 600;
`;

const Label = styled.label`
  display: block;
  text-align: left;
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.6rem;
  margin-bottom: 1rem;
  border: none;
  border-radius: 8px;
  background: #eaeaea;
  font-size: 0.9rem;
`;

const Button = styled.button`
  background: #ffa85c;
  color: #000;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #ff9b3b;
  }
`;

const FooterText = styled.p`
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #555;

  a {
    color: #000;
    font-weight: 500;
    text-decoration: underline;
    cursor: pointer;
  }
`;

const ModalForm = ({ close }) => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveUser(formData);
    close();
  };

  return (
    <Overlay onClick={close}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <Title>Sign up</Title>
        <form onSubmit={handleSubmit}>
          <Label>Username</Label>
          <Input name="username" placeholder="Username" onChange={handleChange} />
          <Label>E-Mail</Label>
          <Input name="email" type="email" placeholder="E-Mail" onChange={handleChange} />
          <Label>Password</Label>
          <Input name="password" type="password" placeholder="Password" onChange={handleChange} />
          <Button type="submit">Sign up</Button>
        </form>
      </ModalBox>
    </Overlay>
  );
};

export default ModalForm;
  
