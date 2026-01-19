import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile3.jpg'


const About = () => {
  return (
    <section id='about' className='py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'>
      <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
        {/* left */}
        <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-8'>
          {/* Greeting */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'> Hi, I am</h1>
          {/* Name */}
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
            Muhammad Ayan
          </h2>
          {/* Skills heading with typing effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>

            <Typewriter
              words={[
                'Fullstack Developer',
                'App Developer',
                'UI/UX Designer',
                'Coder',
                'Web Developer',
                'MERN Stack Developer',

              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h3>
          {/* About me paragraph */}
          <p className=" text-base sm:text-lg md:text-lg text-gray-400 mb-10 leading-relaxed mt-8">
            As a fresher, I have built multiple personal and academic projects that demonstrate my skills in full-stack web development.
            I have hands-on experience working with modern frontend and backend technologies, building responsive UIs, integrating APIs, and managing databases.
            I am highly motivated, quick to learn, and eager to contribute to real-world projects while continuously improving my technical and problem-solving skills.
          </p>
          {/* Resume Btn */}
          <a href="https://drive.google.com/file/d/1xxwutwd3MPGG8n0f8tOqqV8h4nnPSrLm/view?usp=sharing"
          target='_blank'
          rel='noopener noreferer'
          className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105'
          style={{
            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec'
          } }
          > DOWNLOAD CV</a>
        </div>

        {/* right side */}
        <div className="md:-w-1/2">
        <Tilt className='w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
        tiltMaxAngleX={20}
        tiltMaxAngleY={20}
        perspective={1000}
        scale={1.05}
        transitionSpeed={1000}
        gyroscope={true}
        >

        <img src={profileImage} alt="Muhammad Ayan" className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0,5)]' />
      </Tilt> 
      </div>
      </div>
    </section>
  )
}

export default About
