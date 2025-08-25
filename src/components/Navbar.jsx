import React, { useState } from "react";
import logo from "../assets/logo1.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  return (
    <div className="flex items-center justify-between px-20  mt-5 ">
      <img
        src={logo}
        alt=""
        height={55}
        width={55}
        className="rounded-full mix-blend-plus-lighter"
      />
      <ul className="flex items-center list-none gap-7 cursor-pointer text-xl ml-25">
        <li> <AnchorLink href="#home">
          <p
            onClick={() => setMenu("home")}
            className={
              menu === "home"
              ? "underline text-teal-500  scale-110 underline-offset-4"
              : ""
            }
            >
            Home
          </p>
            </AnchorLink>
        </li>
        <li> <AnchorLink href="#about" offset={50}>

          <p
            onClick={() => setMenu("about")}
            className={
              menu === "about"
              ? "underline text-teal-500 scale-110 underline-offset-4"
              : ""
            }
            >
            About
          </p>
            </AnchorLink>
        </li>
        <li> <AnchorLink href="#services" offset={50}>

          <p
            onClick={() => setMenu("services")}
            className={
              menu === "services"
                ? "underline text-teal-500 scale-110 underline-offset-4"
                : ""
            }
          >
            Services
          </p>
              </AnchorLink>
        </li>
        <li> <AnchorLink href="#projects" offset={50}>

          <p
            onClick={() => setMenu("projects")}
            className={
              menu === "projects"
              ? "underline text-teal-500 scale-110 underline-offset-4"
              : ""
            }
            >
            Projects
          </p>
            </AnchorLink>
        </li>
        <li>
          <AnchorLink href="#contact" offset={50}>
            <p
              onClick={() => setMenu("contact")}
              className={
                menu === "contact"
                  ? "underline text-teal-500 scale-110 underline-offset-4"
                  : ""
              }
            >
              Contact
            </p>
          </AnchorLink>
        </li>
      </ul>

      
    </div>
  );
};

export default Navbar;
