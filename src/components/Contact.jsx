import React from "react";
import theme_pattern from "../assets/theme_pattern.svg";
import { IoIosMail } from "react-icons/io";
import { FiPhoneCall } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";

const Contact = () => {
  return (
    <div id="contact" className="flex flex-col h-[100vh] max-w-[100vw] items-center ">
      <div className="relative">
        <h1 className=" text-[60px]">Get in touch</h1>
        <img
          src={theme_pattern}
          alt="hello"
          width={160}
          className=" absolute bottom-3 right-[-30px] z-[-1]"
        />
      </div>
      <div className="grid grid-cols-2 justify-between  w-full h-full px-35 pt-12">
        <div className=" w-4/5">
          <h1 id="textRotate-custom" className="text-5xl font-semibold tracking-wide">Let's talk</h1>
          <p className="mt-4">I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
          <div className="flex flex-col">
            <p className="flex text-xl mt-4 gap-2"><IoIosMail size={34} className="text-gray-300"/> <span className="mt-1">md04kaif@gmail.com</span> </p>
            <p className="flex text-xl mt-4 gap-4"><FiPhoneCall size={31} className="text-gray-300"/> <span>+91 &nbsp;1231231203</span></p>
            <p className="flex text-xl mt-4 gap-2"><FaLocationDot size={31} className="text-gray-300"/><span>Jaipur,Rajasthan,INDIA </span></p>
          </div>
        </div>




        <div className="pr-14 mb-8">
          <form className="flex flex-col gap-3">
            <label htmlFor="name" className="text-[#a8a2a2] tracking-widest text-xl ">Your Name</label>
            <input type="text" id="name" name="name" placeholder="enter your name" className="py-5 px-3 tracking-wider  rounded-xl bg-[#32323c] border-none outline-none"/>
            <label htmlFor="email" className="text-[#a8a2a2] tracking-widest text-xl ">Your Email</label>
            <input type="email" id="email" name="email" placeholder="enter your Email" className="py-5 px-3 tracking-wider  rounded-xl bg-[#32323c] border-none outline-none"/>
            <label htmlFor="msg" className="text-[#a8a2a2] tracking-widest text-xl ">Write your message here</label>
            <textarea name="msg" id="msg"  rows="6" placeholder="Enter your message here" className="py-5 px-3 tracking-wider  rounded-xl bg-[#32323c] border-none outline-none"></textarea>
            <button id="btns-Custom" type="submit" className="px-6 py-3  left-0  w-fit font-medium mt-4 hover:scale-110  hover:delay-200 hover:transition-transform cursor-pointer tracking-wide text-lg rounded-full">Submit Now</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
