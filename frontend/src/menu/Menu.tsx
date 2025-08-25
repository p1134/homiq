import React from "react";
import styled from "styled-components";
import {NavLink} from "react-router-dom";
import "./styles.scss";


interface StyledMenuProps {
  open: boolean;
}

const StyledMenu = styled.nav<StyledMenuProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #efefefff;
  transform: ${({ open }) => (open ? "translateX(0)" : "translateX(-100%)")};
  height: 100vh;
  text-align: left;
  padding: 2rem;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  transition: transform 0.3s ease-in-out;

  @media (max-width: 576px) {
    width: 100%;
  }

  a {
    font-size: 2rem;
    text-transform: uppercase;
    padding: 2rem 0;
    font-weight: bold;
    letter-spacing: 0.2rem;
    color: #0d0c1d;
    text-decoration: none;
    transition: color 0.3s linear;

    @media (max-width: 576px) {
      font-size: 1.5rem;
      text-align: center;
      width: 75%;
    }

    &:hover {
      color: #343078;
    }
  }
`;


interface MenuProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Menu: React.FC<MenuProps> = ({ open, setOpen }) => {
  return (
    <StyledMenu open={open}>
        <NavLink to="/" onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? "active" : "")}>
            <div className="link">
            <span role="img" aria-label="about us">📌</span> Aktualne
            </div>
        </NavLink>
        <NavLink to="/measurements" onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? "active" : "")}>
            <div className="link">
            <span role="img" aria-label="price">⏳</span> Pomiary
            </div>
        </NavLink>
        <NavLink to="/statistics" onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? "active" : "")}>
            <div className="link">
            <span role="img" aria-label="contact">💹</span> Statystyki
            </div>
        </NavLink>
        <NavLink to="/weather" onClick={() => setOpen(false)}
        className={({ isActive }) => (isActive ? "active" : "")}>
            <div className="link">
            <span role="img" aria-label="contact">🌦️</span> Pogoda
            </div>
        </NavLink>
    </StyledMenu>
  );
};


export default Menu;
