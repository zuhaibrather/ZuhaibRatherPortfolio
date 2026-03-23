import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
      <nav className="mb-20 flex item-center justify-between py-6">
        <div className="m-8 flex flex-shrink-0 items-center text-4xl">
          <p className="mx-2 w-10">PORTFOLIO</p>
        </div>
        <div className="m-8 flex items-center justify-center gap-4 text-2xl">
          <FaInstagram className="text-white" />
          <FaLinkedin className="text-white" />
          <FaGithubSquare className="text-white" />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
