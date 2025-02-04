import React from 'react'
import { projects } from '../constants'
import { Link } from 'react-router-dom'
import { arrow } from '../assets/icons'
import CTA from '../components/CTA'

function Projects() {
  return (
    <div>
      <section className="max-comtainer pt-16 sm:pt-8 sm:pl-10 sm:pr-4">
        <h1 className="head-text lg:pl-80 lg:pr-80">
         My <span className="blue-gradient_text font-semibold drop-shadow-sm">Projects</span>
        </h1>
      
      <div className="mt-5 flex-col gap-3 text-slate-500 lg:pl-80 lg:pr-80">
        <p>
          I've embarked on numerous projects throughout the years, but these are the ones I hold closest to my heart.
          Many of them are open-source, so if you come across something that piques your interest, feel free to explore the codebase and contribute your ideas for further enhancements. 
          Your collaboration is highly valued!
        </p>
      </div>
      <div className='flex flex-wrap my-20 gap-16 lg:pl-80 lg:pr-80'>
        {projects.map((project)=>(
          <div className='lg:w-[400px] w-full' key={project.name}>
            <div className='block-container w-12 h-12'>
              <div className={`btn-back rounded-xl ${project.theme}`}/>
                <div className='btn-front rounded-xl flex justify-center items-center'>
                  <img src={project.iconUrl} alt="project Icon" className='w-1/2 h-1/2 object-contain' />
                </div>
            </div>
            <div classname='mt-5 flex flex-col'>
                <h4 className="text-2xl font-poppins font-semibold">
                  {project.name}</h4>
                <p className="mt-2 text-slate-500">
                  {project.description}</p>
                <div className= "mt-5 flex items-center gap-2 fomt-pippins">
                  <Link 
                  to={project.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-blue-600'
                  >
                    Live Link
                  </Link>
                  <img 
                  src={arrow} 
                  alt='arrow'
                  classname='w-4 h-4 object-contain' 
                  />
                </div>
            </div>
          </div>
        ))}
      </div >
        <div className="below-700:px-0 lg:pl-80 lg:pr-80">
      <hr className="border-slate-200 "/>
      <CTA />
      </div>
      </section>
    </div>
  )
}

export default Projects
