import { useEffect, useState } from 'react'

import React from "react";
import ReactDOM from "react-dom/client";

import Burger from "../../menu/Burger";
import Menu from "../../menu/Menu";

import "./styles.scss";


//Menu
const useOnClickOutside = (ref, handler) => {
    React.useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target)) return;
            handler(event);
        };
        document.addEventListener("mousedown", listener);

        return () => {
            document.removeEventListener("mousedown", listener);
        };
    }, [ref, handler]);
};

const Measurements = () => {
  const [open, setOpen] = React.useState(false);
  const node = React.useRef(null);
  useOnClickOutside(node, () => setOpen(false));
  return (

  <div className='heading'>
    <section>
      <h1>
        <span role="img" aria-label="about us">⏳</span>Pomiary
      </h1>
    </section>
    <div ref={node}>
      <Burger open={open} setOpen={setOpen} />
      <Menu open={open} setOpen={setOpen} />
    </div>
  </div>
    
  )
};

export default Measurements