import React from "react";
import theme_pattern from "../assets/theme_pattern.svg";
import profileDP from "../assets/profileDP.jpg";

const AboutMe = () => {
  return (
    <div id="about" className="flex items-center flex-col justify-center gap-20 my-20 mx-40">
      <div className="relative">
        <h1 className=" px-5 font-semibold text-[60px]">About me</h1>
        <img
          src={theme_pattern}
          alt=""
          height={100}
          width={120}
          className="absolute bottom-3 right-0 z-[-1]"
        />
      </div>
      <div className="flex flex-row gap-20  ">
        <div className="w-6/10">
          <img
            src={profileDP}
            alt=""
            height={350}
            width={350}
            className="rounded-2xl"
          />
        </div>
        <div className="w-8/5">
          <div className="mb-4">
            <p className="text-[24px] font-extralight leading-6">
              I am an experienced Frontend Developer with over a decade of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.{" "}
              <p>
                My passion for frontend development is not only reflected in my
                extensive experience but also in the enthusiasm and dedication I
                bring to each project.
              </p>
            </p>
          </div>
          <div className=" flex flex-col-2 gap-3">
            <div className="w-full cursor-pointer  ">
              <div className="font-semibold flex gap-3  tracking-widest hover:delay-100 hover:scale-105 ">
                <p className="">HTML & CSS</p>
              <hr className=" mt-2" id="skillHr" style={{ width: "80%" }} />
              </div>
              <div className="font-semibold flex gap-3 tracking-widest hover:delay-100 hover:scale-105 ">
                <p className="">JavaScript</p>
              <hr className="ml-3 mt-2" id="skillHr" style={{ width: "70%" }} />
              </div>
              <div className="font-semibold flex gap-3 tracking-widest hover:delay-100 hover:scale-105 ">
                <p >React JS</p>
              <hr className="ml-8 mt-2" id="skillHr" style={{ width: "60%" }} />
              </div>
              <div className="font-semibold flex gap-3 tracking-widest hover:delay-100 hover:scale-105 ">
                <p className="">Node.js</p>
              <hr className="ml-10 mt-2" id="skillHr" style={{ width: "73%" }} />
              </div>
              <div className="font-semibold flex gap-3 tracking-widest hover:delay-100 hover:scale-105 ">
                <p className="">Express.js</p>
              <hr className="ml-4 mt-2" id="skillHr" style={{ width: "67%" }} />
              </div>
              <div className="font-semibold flex gap-3 tracking-widest hover:delay-100 hover:scale-105 ">
                <p className="">MongoDB</p>
              <hr className="ml-6 mt-2" id="skillHr" style={{ width: "73%" }} />
              </div>
            </div>
            
          </div>
        </div>
      </div>
      <div className="flex w-full justify-around mb-8 ">
        <div id="achivements" className="flex flex-col items-center hover:scale-105 hover:delay-100 cursor-pointer">
          <h1>2+ </h1>
          <p className="text-lg font-medium">Years Exprience</p>
        </div>
          <hr id="achiveHr" />
        <div id="achivements" className="flex flex-col items-center hover:scale-105 hover:delay-100 cursor-pointer">
          <h1>10+</h1> <p className="text-lg font-medium">Projects completed</p>
        </div>  
        <hr id="achiveHr" />
        <div id="achivements" className="flex flex-col items-center  hover:scale-105 hover:delay-100 cursor-pointer">
          <h1>5+</h1>
          <p className="text-lg font-medium">Happy Clients</p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
