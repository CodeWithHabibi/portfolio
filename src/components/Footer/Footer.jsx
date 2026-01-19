import React from 'react'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube} from 'react-icons/fa'


const Footer = () => {

  // Smooth Scroll Function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth"});
    }
  };

  return (
    <footer className='text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
      <div className='container mx-auto text-center'>
        <h2 className='text-xl font-semibold text-purple-500'>
          Muhammad Ayan
        </h2>
        {/* Navigation Links */}
        <nav className='flex flex-wrap justify-center space-x-6 mt-4 sm:space-x-6'>
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item,index)=>(
            <button key={index}
            onClick={()=> handleScroll(item.id)}
            className='hover:text-purple-500 text-sm sm:text-base my-1'>
              {item.name}
            </button>
          ))}

        </nav>

        {/* Social Media Icons */}
        <div className='flex flex-wrap justify-center space-x-4 mt-6'>
          {[
           
            { icon: <FaTwitter/>, link: "https://x.com/muhammad_ayan42"},
            { icon: <FaLinkedin/>, link: "https://www.linkedin.com/in/muhammad-ayan-628b1a3a4"},
            { icon: <FaInstagram/>, link: "https://www.instagram.com/muhammad_ayan42"},
            
          ].map((item,index)=>(
            <a key={index} href={item.link} target='_blank'
            rel='noopener noreferrer'
            className='text-xl hover:text-purple-500 transition-transform transform hover:scale-110'> {item.icon}</a>
          ))}

        </div>

        {/* Copyright text */}
        <p className='text-sm text-gray-400 mt-6'>
          &copy; {new Date().getFullYear()} Muhammad Ayan. All rights reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer
