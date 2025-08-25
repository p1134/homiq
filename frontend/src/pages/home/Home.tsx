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

const Home = () => {
  const [open, setOpen] = React.useState(false);
  const node = React.useRef(null);
  useOnClickOutside(node, () => setOpen(false));

//Pobieranie danych z firebase
const [dane, setDane] = useState<any>(null)
  useEffect(() => {
          fetch('/api/aktualne')
            .then(res => res.json())
            .then(data => setDane(data))
            .catch(err => console.error('Błąd API:', err))
        }, [])


        if (!dane) return <p>Ładowanie danych...</p>

        return (
          
        <div className="home">
          <div className='heading'>
            <section>
              <h1>
                <span role="img" aria-label="about us">📌</span>Aktualne
              </h1>
            </section>
            <div ref={node} className="menu__container">
              <Burger open={open} setOpen={setOpen} />
              <Menu open={open} setOpen={setOpen} />
            </div>
          </div>

          <div className="content">

            <div className="content__row">
              <div className="text">    
                <div className="circle">
                  <img src="../temperature.svg" alt="" className='img img--temperature'/>
                </div>
                <div className="circle__text">
                  <p>Temperatura</p>
                </div>
              </div>
              <div className="measure__text">{dane.temperature} ℃</div>
            </div>

            <div className="content__row">
              <div className="text">    
                <div className="circle">
                  <img src="../humidity.svg" alt="" className='img img--humidity'/>
                </div>
                <div className="circle__text">
                  <p>Wilgotność</p>
                </div>
              </div>
              <div className="measure__text">{dane.humidity} %</div>
            </div>
           
            <div className="content__row">
              <div className="text">    
                <div className="circle">
                  <img src="../pressure.svg" alt="" className='img img--pressure'/>
                </div>
                <div className="circle__text">
                  <p>Ciśnienie</p>
                </div>
              </div>
              <div className="measure__text">{Math.round(dane.reducedPressure)} hPa</div>
            </div>

            <div className="content__row">
              <div className="text">    
                <div className="circle">
                  <img src="../gases.svg" alt="" className='img img--gases'/>
                </div>
                <div className="circle__text">
                  <p>Gazy Łatwopalne</p>
                </div>
              </div>
              <div className={`measure ${dane.gases == 0 ? "measure--bad" : "measure--good"}`}></div>
            </div>

            <div className="content__row">
              <div className="text">    
                <div className="circle">
                  <img src="../air.svg" alt="" className='img img--air'/>
                </div>
                <div className="circle__text">
                  <p>Jakość powietrza</p>
                </div>
              </div>
              <div className={`measure 
                ${dane.airquality <= 300 ? "measure--good" : ""}
                ${dane.airquality > 300 && dane.air < 500 ? "measure--medium" : ""}
                ${dane.airquality >= 500 ? "measure--bad" : ""}
                `}></div>
            </div>

          </div>
        </div>
  
  );




      // const [dane, setDane] = useState<any>(null)
    
      // useEffect(() => {
      //   fetch('/api/pomiar')
      //     .then(res => res.json())
      //     .then(data => setDane(data))
      //     .catch(err => console.error('Błąd API:', err))
      // }, [])
    
      // if (!dane) return <p>Ładowanie danych...</p>
    
      // return (
      //   <div>
      //     <h2>Dane z Firebase (przez Symfony)</h2>
      //     <pre>{JSON.stringify(dane, null, 2)}</pre>
      //   </div>
      // )
}

export default Home
