import React from "react";
import theme_pattern from "../assets/theme_pattern.svg";
import arrow from "../assets/arrow_icon.svg";

const Services = () => {
  return (
    <div id="services" className="flex flex-col items-center h-[100vh] max-w-[100vw] justify-center gap-4 px-45">
      <div className="relative ">
        <h1 className="py-0 px-2 text-[60px] font-semibold">My Services</h1>
        <img
          src={theme_pattern}
          alt=""
          className="absolute bottom-2  right-[-4px] z-[-1]"
          width={160}
        />
      </div>
      <div className="grid grid-cols-3 mb-12 gap-6 mt-6 h-[70%]  ">
        <div id="service" className="rounded-xl  cursor-pointer  border-2 p-4">
          <h3 className="">01</h3>
          <h2 className=" ">Web Design</h2>
          <p>Web development is the process of building, programming...</p>
           <div className=" mt-5 flex items-center gap-2">
            <p className="text-lg ">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
        <div id="service" className="rounded-xl cursor-pointer border-2 p-4">
          <h3>02</h3>
          <h2>Web Developement</h2>
          <p>Web development is the process of building, programming...</p>
           <div className="mt-5 flex items-center gap-2">
            <p className="text-lg">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
        <div id="service" className="rounded-xl cursor-pointer border-2 p-4">
          <h3>03</h3>
          <h2>Graphic Design</h2>
          <p>Web development is the process of building, programming...</p>
           <div className="mt-5 flex items-center gap-2">
            <p className="text-lg">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
        <div id="service" className="rounded-xl cursor-pointer border-2 p-4">
          <h3>04</h3>
          <h2>Software Design</h2>
          <p>Web development is the process of building, programming...</p>
           <div className="mt-5 flex items-center gap-2">
            <p className="text-lg">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
        <div id="service" className="rounded-xl cursor-pointer border-2 p-4 ">
          <h3>05</h3>
          <h2>Web Hosting</h2>
          <p>Web development is the process of building, programming...</p>
           <div className="mt-5 flex items-center gap-2">
            <p className="text-lg">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
        <div id="service" className="rounded-xl cursor-pointer border-2 p-4 ">
          <h3>06</h3>
          <h2>Project Maintance</h2>
          <p>Web development is the process of building, programming...</p>
          <div className="mt-5 flex items-center gap-2">
            <p className="text-lg">Read more</p>
            <img src={arrow} alt="" className="h-5 w-5 mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
