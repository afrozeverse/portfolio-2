import React from 'react'
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiDjango,
  SiMysql,
  SiLeetcode,
} from "react-icons/si";
import { TbStack } from "react-icons/tb";      // used for "STL" (stack/library)
import { MdFunctions } from "react-icons/md"; // used for "DSA" (algorithms/math)
import { MdApi } from "react-icons/md";


function Skills_Experience() {
  return (
    <div id='Skills_Experience' className='p-10 md:p-24' >
      <h1 className='text-2xl md:text-4xl text-white font-bold'>Skills</h1>
      <div className='flex flex-wrap items-center justify-around'>
        <div className="flex flex-wrap md:w-4/5 gap-8 md:p-12 py-10 ">
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiC color="#A8B9CC" size={50} /> {/* C – light bluish gray */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiCplusplus color="#00599C" size={50} /> {/* C++ – deep blue */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiPython color="#3776AB" size={50} /> {/* Python – blue */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiHtml5 color="#E34F26" size={50} /> {/* HTML – orange */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiCss3 color="#1572B6" size={50} /> {/* CSS – blue */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiJavascript color="#F7DF1E" size={50} /> {/* JavaScript – yellow */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiReact color="#61DAFB" size={50} /> {/* React – cyan */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiDjango color="#092E20" size={50} /> {/* Django – dark green */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiMysql color="#4479A1" size={50} /> {/* MySQL – teal blue */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            < SiLeetcode color="#4479A1" size={50} /> {/* STL – orange (symbolic for stack / dev tools) */}
          </span>

          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
           <MdApi color="#00B0FF" size={50} />
          </span>
        </div>

      </div>
    </div>
  )
}

export default Skills_Experience