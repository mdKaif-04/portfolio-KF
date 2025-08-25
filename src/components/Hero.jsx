import React, { useEffect, useState } from "react";
import profileDP from "../assets/profileDP.jpg";

function DevTitles() {
  const titles = ["Full-Stack", "Frontend", "Backend"];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);
  return <span>{titles[index]}</span>;
}
const Hero = () => {
  return (
    <div id="home" className="flex items-center justify-center flex-col gap-7 mt-15 ">
      <img
        className="rounded-full "
        src={profileDP}
        alt=""
        height={180}
        width={180}
      />
      <div className="w-140">
        <h1 className="text-center  text-2xl font-semibold">
          <span id="textRotate-custom" className=" font-bold text-3xl">
            I'm Mohammed Kaif ,{" "}
          </span>{" "}
          <DevTitles /> Developer based in INDIA
        </h1>
        <p className=" text-center text-xl/relaxed mt-5">
          I am a Web Developer from Rajasthan,India with 2+ years Exprience
        </p>
      </div>
      <div className="flex items-center gap-7 font-semibold mb-12">
        <button id="btns-Custom" className="px-4 py-3 cursor-pointer rounded-2xl hover:border-2 hover:border-white">Connect With me</button>
        {/* <button className="px-4 py-3 cursor-pointer rounded-2xl border-2 border-white hover:border-[#b415ff]">My Resume</button> */}
        <button class="button" type="button">
        <span class="button__text">Resume</span>
        <span class="button__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 35" id="bdd05811-e15d-428c-bb53-8661459f9307" data-name="Layer 2" class="svg"><path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881A1.25,1.25,0,0,1,17.5,22.131Z"></path><path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z"></path><path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,1,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z"></path></svg></span>
       </button>
      </div>
    </div>
  );
};

export default Hero;
