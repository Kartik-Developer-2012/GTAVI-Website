import React, { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'
import { use } from 'react';

const App = () => {
  let [showContent, setShowContent] = useState(false)

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    })
    .to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function(){
        if(this.progress() >= 0.9){
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      }
    })
  });
  useGSAP(() => {
    if(!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "Expo.easeInOut",
    })
    gsap.to(".sky", {
      scale: 1.2,
      rotate: 0,
      duration: 2,
      delay: -.8,
      ease: "Expo.easeInOut",
    })
    gsap.to(".bg", {
      scale: 1.3,
      rotate: 0,
      duration: 2,
      delay: -.6,
      ease: "Expo.easeInOut",
    })
    gsap.to(".girl", {
      scale: 0.7,
      transformOrigin: "50% 50%",
      x: "-50%",
      bottom: "-75%",
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "Expo.easeInOut",
    })

    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function(e){
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.7,
      });
    })
  }, [showContent]);

  return (
    <>
      <div className="svg fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  fontWeight={"bold"}
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./hero-bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className='landing w-full h-screen relative bg-black'>
            <div className='navbar w-full py-10 px-10 absolute top-0 left-0 z-[10]'>
              <div className="logo flex gap-3">
                <div className="lines flex flex-col gap-[4px]">
                  <div className="line w-10 h-1 bg-white"></div>
                  <div className="line w-8 h-1 bg-white"></div>
                  <div className="line w-5 h-1 bg-white"></div>
                </div>
                <h2 className='text-3xl -mt-[8px] leading-none text-white'>Rockstar</h2>
              </div>
            </div>
            <div className='imgsdiv relative overflow-hidden w-full h-screen'>
              <img className='sky scale-[1.8] rotate-[-20deg] w-full h-full object-cover absolute top-0 left-0' src="./sky.png" alt="" />
              <img className='w-full scale-[1.3] rotate-[-3deg] bg h-full object-cover absolute top-0 left-0' src="./hero-bg.png" alt="" />
              <div className="text text-white flex flex-col gap-3 absolute top-20 left-1/2 -translate-x-1/2">
                <h1 className="text-[5rem] leading-none -ml-10">grand</h1>
                <h1 className="text-[5rem] leading-none ml-10">theft</h1>
                <h1 className="text-[5rem] leading-none -ml-10">auto</h1>
              </div>  
              <img className='absolute girl -bottom-[95%] left-1/2 -translate-x-1/2 scale-[2.7] rotate-[-10deg]' src="./hero-main-girl.png" alt="" />
            </div>
            <div className="btmbar w-full py-7 text-white px-10 bg-gradient-to-t from-black to-transparent absolute bottom-0 left-0">
              <div className='flex gap-4 items-center'>
                <i className="ri-arrow-down-line text-1xl"></i>
                <h3 className='font-[Poppins] text-[15px]'>Scroll Down</h3>
              </div>
              <img src="./ps5-xbox.png" className='h-[50px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' alt="" />
            </div>
          </div>
          <div className="w-full h-screen flex items-center justify-center bg-black">
            <div className="cntnr flex text-white w-full h-full mt-30">
              <div className='limg w-1/2 relative h-full'>
               <img className='absolute top-1/2 scale-[0.8] left-1/2 -translate-x-1/2 -translate-y-1/2' src="./fashion-sitted-girl-with-bg.png" alt="" />
              </div>
              <div className="rg w-[45%] px-12 flex flex-col justify-center">
                <h1 className="text-5xl">Still Running,</h1>
                <h1 className="text-5xl">Not Hunting</h1>
                <p className="mt-10 text-[15px] font-[Poppins]">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Distinctio possimus, asperiores nam, omnis inventore nesciunt
                  a architecto eveniet saepe, ducimus necessitatibus at voluptate.
                </p>
                <p className="mt-3 text-[15px] font-[Poppins]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <p className="mt-10 text-[15px] font-[Poppins]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <button className="bg-yellow-500 px-10 py-5 text-black mt-10 text-2xl font-bold rounded-xl">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App