import React, { useState } from 'react';
import { RiMenu2Line, RiCloseLine } from "@remixicon/react";

function Navbar() {
  const [menu, openMenu] = useState(false);
  const [showMenu, setShowMenu] = useState(true);

  return (
    <nav className='flex flex-wrap justify-between md:items-center text-white px-10 pt-6 md:px-20 relative z-50'>
      <span className='text-xl font-bold tracking-wide'>Portfolio</span>

      {/* Menu Links (Desktop) */}
      <ul className={`${menu ? "block" : "hidden"} md:flex md:gap-6 gap-5 font-semibold transition-all duration-300 md:static absolute right-10 top-16 md:top-auto md:right-auto bg-black/40 md:bg-transparent rounded-2xl p-5 md:p-0 backdrop-blur-sm`}>
        <a href="#About" onClick={() => { openMenu(false); setShowMenu(true); }}>
          <li className='text-md transition-all duration-300 p-1 md:p-0'>About</li>
        </a>
        <a href="#Skills_Experience" onClick={() => { openMenu(false); setShowMenu(true); }}>
          <li className='text-md transition-all duration-300 p-1 md:p-0'>Experience</li>
        </a>
        <a href="#Projects" onClick={() => { openMenu(false); setShowMenu(true); }}>
          <li className='text-md transition-all duration-300 p-1 md:p-0'>Projects</li>
        </a>
        <a href="#Footer" onClick={() => { openMenu(false); setShowMenu(true); }}>
          <li className='text-md transition-all duration-300 p-1 md:p-0'>Contacts</li>
        </a>
      </ul>

      {/* Menu Icons */}
      {
        showMenu ? (
          <RiMenu2Line
            size={30}
            className="md:hidden absolute right-10 top-6 cursor-pointer transition-all duration-300"
            onClick={() => {
              openMenu(true);
              setShowMenu(false);
            }}
          />
        ) : (
          <RiCloseLine
            size={30}
            className="md:hidden absolute right-10 top-6 cursor-pointer transition-all duration-300"
            onClick={() => {
              openMenu(false);
              setShowMenu(true);
            }}
          />
        )
      }
    </nav>
  );
}

export default Navbar;
