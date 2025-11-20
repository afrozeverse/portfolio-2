import React from 'react'
import AboutImg from '../../assets/about.svg'
// import { IoArrowForward } from '@remixicon/react'

function About() {
  return (
    <div className="text-white overflow-hidden bg-black/30 shadow-xl mx-0 md:mx-20 rounded-lg p-12" id='About'>
      <h2 className="text-2xl md:text-4xl font-bold mb-6 text-center md:text-left">About</h2>

      {/* Main container: flex-col on small, flex-row on medium+ */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        
        {/* Image part */}
        <div className="shrink-0">
          <img
            className="h-60 md:h-80 rounded-lg"
            src={AboutImg}
            alt="about_image"
          />
        </div>

        {/* Text part */}
        <div className="space-y-6 md:w-1/2">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold leading-normal">
              Frontend Developer
            </h1>
            <p className="text-sm md:text-md leading-tight">
              I’m Afroze Ali, a passionate Computer Science student and full stack web developer. I enjoy creating useful web applications, teaching others, and continuously learning new technologies to improve my skills.
            </p>
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-semibold leading-normal">
              Backend Developer
            </h1>
            <p className="text-sm md:text-md leading-tight">
              I’m Afroze Ali, a passionate Computer Science student and full stack web developer. I enjoy creating useful web applications, teaching others.
            </p>
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-semibold leading-normal">
              Fullstack Developer
            </h1>
            <p className="text-sm md:text-md leading-tight">
              I enjoy creating useful web applications, teaching others, and continuously learning new technologies to improve my skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
