import React, { useRef, useState } from 'react'
import { ToastContainer, toast} from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser'

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
    .sendForm(
      "service_lmm23zu",
      "template_z46b9yk",
      form.current,
      "knwI2JwU8f36YWzy1"
    )
    .then(
      ()=>{
        setIsSent(true);
        form.current.reset();
        toast.success('Message sent successfully! ✅', {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark"
        })
      },
      (error) => {
        toast.error("Error Sending Message.", error);
         toast.success('Failed to send Message. Please try Again', {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark"
        })
      }
    )
  }
  return (
  <section id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      <ToastContainer/>
        {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">Contact</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I'd love to hear from you-reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Form */}
      <div className='mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-white text-center mb-4'>
          Connect With Me 🚀
        </h3>
        <form ref={form} onSubmit={sendEmail} className='flex flex-col space-y-4 mt-4'>
          <input type="email" name='user_email' placeholder='Your Email' className='w-full rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 p-2   ' />
          <input type="text" name='user_name' placeholder='Your Name' className='w-full rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 p-2 mt-4  ' />
          <input type="text" name='subject' placeholder='Subject' className='w-full rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 mt-4 p-2 ' />
          <textarea className='w-full rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 mt-4 p-2' name="message" placeholder='Message' rows='4' id=""  ></textarea>

          {/* Send Button */}
          <button type='submit' className='w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 cursor-pointer transition'> Send</button>
         
        </form>
      </div>

  </section>
  )
}

export default Contact
