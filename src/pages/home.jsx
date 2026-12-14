// import React, { useEffect, useRef } from "react";
// import "./home.css";
// import Navbar from "../component/navbar";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const carouselRef = useRef(null);
//   const listRef = useRef(null);
//   const timeRunningRef = useRef(null);

//   const timeRunning = 3000;
//   const timeAutoNext = 10000;

//   // Auto slideshow reference
//   const autoNextRef = useRef(null);
//   const timeoutRef = useRef(null);

//   const showSlider = (type) => {
//     const carousel = carouselRef.current;
//     const list = listRef.current;
//     const items = list.querySelectorAll(".item");

//     if (type === "next") {
//       list.appendChild(items[0]);
//       carousel.classList.add("next");
//     } else {
//       list.prepend(items[items.length - 1]);
//       carousel.classList.add("prev");
//     }

//     clearTimeout(timeoutRef.current);

//     timeoutRef.current = setTimeout(() => {
//       carousel.classList.remove("next");
//       carousel.classList.remove("prev");
//     }, timeRunning);

//     clearTimeout(autoNextRef.current);
//     autoNextRef.current = setTimeout(() => {
//       showSlider("next");
//     }, timeAutoNext);

//     resetTimeAnimation();
//   };

//   const resetTimeAnimation = () => {
//     const timeBar = timeRunningRef.current;
//     timeBar.style.animation = "none";
//     timeBar.offsetHeight; // reflow
//     timeBar.style.animation = "runningTime 7s linear 1 forwards";
//   };

//   // Start first auto slide and animation
//   useEffect(() => {
//     resetTimeAnimation();
//     autoNextRef.current = setTimeout(() => showSlider("next"), timeAutoNext);
//   }, []);

//   function WebNav(nav){
//     const navi = useNavigate()
//     if(nav === "caro-1"){
//       navi('/biography')
//     }
//     if(nav === "caro-2"){
//       navi('/research')
//     }
//   }

//   return (
//     <>
//     <div className="carousel" ref={carouselRef}>
      
//       <div className="navBackground">
//         <Navbar />
//       </div>

//       {/* IMAGE LIST */}
//       <div className="list" ref={listRef}>
//         {[
//           { img: "/media/h1.png",
//             description: "Marie Curie was a pioneering physicist and chemist, the first woman to win two Nobel Prizes, renowned for discovering radioactivity, polonium, and radium.",
//             buttonClass: "caro-1" 
//           },
//           { img: "/media/h2.png",
//             description: "Solvay Conference (1927), Werner Heisenberg, Charles Eugene, rare, Albert Einstein, Max Planck, brilliant minds, people, 1927, Madame Curie, Erwin Schrodinger, vintage, Brussels Niels Bohr, Auguste Piccard, inventors, Solvay Conference, Geniuses, important, Color, Marie Curie, Scientists, Old graphy, Peter Debye", 
//             buttonClass: "caro-2" 
//           },
//           { img: "/media/h3.png",
//             description: "Marie Curie and her husband, Pierre, working together in their laboratory, surrounded by scientific equipment. It shows their dedication, curiosity, and partnership as they conducted groundbreaking research on radioactivity, highlighting the collaborative spirit that led to their discovery of polonium and radium.", 
//             buttonClass: "caro-2" 
//           },
//           { img: "/media/h4.png",
//             description: "Marie Curie immersed in her laboratory work, surrounded by beakers, test tubes, and scientific instruments. It reflects her focus, determination, and pioneering spirit, capturing the essence of her groundbreaking research on radioactivity and her remarkable contribution to science as a leading female scientist.", 
//             buttonClass: "caro-2"
//           },
//         ].map((item, i) => (
//           <div
//             key={i}
//             className="item"
//             style={{
//               backgroundImage: `
//                 url(${item.img})
//               `
//             }}

//           >
//             <div className="content">
//               <div className="title">Marie Curie</div>
//               <div className="des">{item.description}</div>
//               <div className="btn">
//                 <button className={item.buttonClass} onClick={(e) => WebNav(e.target.className)}>Read more</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Buttons */}
//       <div className="arrows">
//         <button className="prev" onClick={() => showSlider("prev")}>
//           &lt;
//         </button>
//         <button className="next" onClick={() => showSlider("next")}>
//           &gt;
//         </button>
//       </div>

//       {/* time bar */}
//       <div className="timeRunning" ref={timeRunningRef}></div>
//     </div>
//     </>
//   );
// }

import React, { useEffect, useRef } from "react";
import "./home.css";
import Navbar from "../component/navbar";
import { useNavigate } from "react-router-dom";
import { registerVisit, formatCount } from "../component/visitCounter";

// `pos` = which part of the photo stays visible when it is cropped on a
// narrow phone screen (x% y%). Adjust per slide if a face gets cut off.
const SLIDES = [
  {
    img: "/media/h1.png",
    description:
      "Marie Curie was a pioneering physicist and chemist, the first woman to win two Nobel Prizes, renowned for discovering radioactivity, polonium, and radium.",
    buttonClass: "caro-1",
    path: "/biography",
    pos: "38% 50%",
  },
  {
    img: "/media/h2.png",
    description:
      "Solvay Conference (1927), Werner Heisenberg, Charles Eugene, rare, Albert Einstein, Max Planck, brilliant minds, people, 1927, Madame Curie, Erwin Schrodinger, vintage, Brussels Niels Bohr, Auguste Piccard, inventors, Solvay Conference, Geniuses, important, Color, Marie Curie, Scientists, Old graphy, Peter Debye",
    buttonClass: "caro-2",
    path: "/research",
    pos: "50% 50%",
  },
  {
    img: "/media/h3.png",
    description:
      "Marie Curie and her husband, Pierre, working together in their laboratory, surrounded by scientific equipment. It shows their dedication, curiosity, and partnership as they conducted groundbreaking research on radioactivity, highlighting the collaborative spirit that led to their discovery of polonium and radium.",
    buttonClass: "caro-2",
    path: "/research",
    pos: "45% 50%",
  },
  {
    img: "/media/h4.png",
    description:
      "Marie Curie immersed in her laboratory work, surrounded by beakers, test tubes, and scientific instruments. It reflects her focus, determination, and pioneering spirit, capturing the essence of her groundbreaking research on radioactivity and her remarkable contribution to science as a leading female scientist.",
    buttonClass: "caro-2",
    path: "/research",
    pos: "28% 50%",
  },
  {
    img: "/media/Irene_and_Marie_Curie_1925.jpg",
    description:
      "Marie Curie and her daughter Irène working side by side in the laboratory in 1925. Irène followed her mother into science and, with her husband Frédéric Joliot, won the Nobel Prize in Chemistry in 1935.",
    buttonClass: "caro-2",
    path: "/biography",
    pos: "50% 35%",
    dim: true, // bright photo: darkened in CSS to match the other slides
  },
];

// The carousel CSS shows the 2nd item as the active slide (the 1st is the
// "previous" backdrop). Putting the last slide first makes slide 1 the one
// you see on load, like the Figma design.
const ORDERED = [SLIDES[SLIDES.length - 1], ...SLIDES.slice(0, -1)];

const TIME_RUNNING = 3000;
const TIME_AUTO_NEXT = 10000;

export default function Home() {
  const navigate = useNavigate();

  const carouselRef = useRef(null);
  const listRef = useRef(null);
  const timeRunningRef = useRef(null);
  const counterRef = useRef(null);

  const autoNextRef = useRef(null);
  const timeoutRef = useRef(null);

  const resetTimeAnimation = () => {
    const timeBar = timeRunningRef.current;
    if (!timeBar) return;
    timeBar.style.animation = "none";
    timeBar.offsetHeight; // reflow
    timeBar.style.animation = "runningTime 7s linear 1 forwards";
  };

  const showSlider = (type) => {
    const carousel = carouselRef.current;
    const list = listRef.current;
    if (!carousel || !list) return;

    const items = list.querySelectorAll(".item");

    if (type === "next") {
      list.appendChild(items[0]);
      carousel.classList.add("next");
    } else {
      list.prepend(items[items.length - 1]);
      carousel.classList.add("prev");
    }

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      carousel.classList.remove("next");
      carousel.classList.remove("prev");
    }, TIME_RUNNING);

    clearTimeout(autoNextRef.current);
    autoNextRef.current = setTimeout(() => {
      showSlider("next");
    }, TIME_AUTO_NEXT);

    resetTimeAnimation();
  };

  // Start the first auto slide + progress animation
  useEffect(() => {
    resetTimeAnimation();
    autoNextRef.current = setTimeout(() => showSlider("next"), TIME_AUTO_NEXT);

    return () => {
      clearTimeout(autoNextRef.current);
      clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Visit counter badge: add this visit, then show the total
  useEffect(() => {
    let cancelled = false;
    registerVisit().then((total) => {
      if (!cancelled && counterRef.current) {
        counterRef.current.textContent = formatCount(total);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="carousel" ref={carouselRef}>
      <div className="navBackground">
        <Navbar />
      </div>

      {/* visit counter (the black "003" circle in the design) */}
      <div className="slideCount" title="Total visits" aria-label="Total visits">
        <span ref={counterRef}>···</span>
      </div>

      {/* IMAGE LIST */}
      <div className="list" ref={listRef}>
        {ORDERED.map((item) => (
          <div
            key={item.img}
            className={`item${item.dim ? " dim" : ""}`}
            style={{
              backgroundImage: `url(${item.img})`,
              backgroundPosition: item.pos,
            }}
          >
            <div className="content">
              <div className="title">Marie Curie</div>
              <div className="des">{item.description}</div>
              <div className="btn">
                <button
                  type="button"
                  className={item.buttonClass}
                  onClick={() => navigate(item.path)}
                >
                  Read more
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="arrows">
        <button
          type="button"
          className="prev"
          aria-label="Previous slide"
          onClick={() => showSlider("prev")}
        >
          &lt;
        </button>
        <button
          type="button"
          className="next"
          aria-label="Next slide"
          onClick={() => showSlider("next")}
        >
          &gt;
        </button>
      </div>

      {/* time bar */}
      <div className="timeRunning" ref={timeRunningRef}></div>
    </div>
  );
}