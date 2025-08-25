import React from "react";
import logo from "../assets/logo1.jpg";
import theme_pattern from "../assets/theme_pattern.svg";
import { LuUserRound } from "react-icons/lu";

const Footer = () => {
  return (
    <div className="mx-35 mt-25 h-65   ">
      <div className="flex flex-cols justify-between  ">
        <div className="flex flex-col ">
            <div className="relative flex items-center justify-center w-fit">
                <h1 className="text-5xl"> Mohammed Kaif</h1>
          <img src={theme_pattern} alt="" className="h-8 absolute right-[-24px] bottom-[-6px] z-[-1] " />

            </div>
          <p className="mt-5">
            I am a Full-Stack-MERN developer from, India with 2+ years of
            experience in
          </p>
          <p>companies like Microsoft, Tesla and Apple.</p>
        </div>
        <div className="flex gap-3 mt-16">
          <div className="flex  bg-[#32323c] rounded-full h-12 items-center   gap-4 px-8">
            <LuUserRound size={17} />
            <input
              type="email"
              placeholder="Enter Your Email"
              className="outline-none border-none bg-transparent"
            />
          </div>
          <div id="btns-Custom" className=" h-12 rounded-full px-6 flex items-center justify-center">Subscribe</div>
        </div>
      </div>
      <hr className="mt-5 mb-5 border-1" />

      <div className=" mb-12 flex items-center justify-between ">
        <p>© 2025 Mohammed Kaif. All rights reserved.</p>
        <div className="flex gap-6 mr-12 cursor-pointer ">
          <p className="hover:scale-115 delay-200">Terms of Services</p>
          <p className="hover:scale-115 delay-200">Privacy Policy</p>
          <p className="hover:scale-115 delay-200">Connect With Me</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
