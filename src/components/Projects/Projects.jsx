import React from 'react'
import ProjectCard from './ProjectCard/ProjectCard'

function Projects() {
  return (
    <div id='Projects' className='p-10 md:p-24 text-white'>
        <h1 className='text-2xl md:text-4xl text-white font-bold'>Projects</h1>
        <div className='py-12 px-8 flex flex-wrap gap-5'>
          <ProjectCard title="Blogging Website" main="This is a blogging website designed for personal blogs, where users can write, edit, and share their thoughts, experiences, and stories. It offers a simple and user-friendly interface to create and manage blog posts easily." />

          <ProjectCard title="Portfolio Website" main="This is a portfolio website that showcases personal projects, skills, and achievements. It helps users present their work professionally and connect with potential employers or collaborators." />

          <ProjectCard title="Quiz Platform" main="This is an online quiz platform where users can create, take, and share quizzes on various topics. It includes features like timers, scoring, and performance tracking for an engaging experience." />
        </div>
    </div>
  )
}

export default Projects