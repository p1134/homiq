import React from "react";
import styled from "styled-components";

interface StyledBurgerProps {
  open: boolean;
}

const StyledBurger = styled.button`
  position: absolute;
  top: 5%;
  right: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 2rem;
  height: 2rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 11;

  &:focus {
    outline: none;
  }
`;

interface LineProps {
  open: boolean;
  index: number;
}

const BurgerLine = styled.div<LineProps>`
  width: 2rem;
  height: 0.25rem;
  background: ${({ open }) => (open ? "#0D0C1D" : "#efefefff")};
  border-radius: 10px;
  transition: all 0.3s linear;
  position: relative;
  transform-origin: 1px;

  ${({ index, open }) =>
    index === 0 &&
    `transform: ${open ? "rotate(45deg)" : "rotate(0)"}`};

  ${({ index, open }) =>
    index === 1 &&
    `
    opacity: ${open ? "0" : "1"};
    transform: ${open ? "translateX(20px)" : "translateX(0)"};
  `};

  ${({ index, open }) =>
    index === 2 &&
    `transform: ${open ? "rotate(-45deg)" : "rotate(0)"}`};
`;

interface BurgerProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Burger: React.FC<BurgerProps> = ({ open, setOpen }) => {
  return (
    <StyledBurger onClick={() => setOpen(!open)}>
      {[0, 1, 2].map((i) => (
        <BurgerLine key={i} open={open} index={i} />
      ))}
    </StyledBurger>
  );
};

export default Burger;
