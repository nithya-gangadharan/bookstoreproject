import React, { useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot,faPhone,faEnvelope,faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify'
function Contact() {
    const form = useRef();
     const sendEmail = (e) => {
    e.preventDefault();

   const {name,email,message}=form.current
   console.log(name.value,email.value,message.value);
   
   if(name.value&&email.value&&message.value){
     emailjs.sendForm(import.meta.env.VITE_SERVICE_ID,import.meta.env.VITE_TEMPLATE_ID, form.current, {
        publicKey:import.meta.env.VITE_PUBLIC_KEY,
      })
      .then(
        () => {
          console.log('SUCCESS!');
          toast.success("thank you for contacting with us our team will get back to you!")
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
   }
   else{
    toast.warning("fill the form completely")
   }
  };
  return (
    <>
      <UserHeader/>
      <section className="bg-white min-h-screen py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-10">
            <h1 className="text-2xl md:text-3xl font-bold">Contacts</h1>
            <p className="text-gray-500 mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere commodi iure eveniet dolores aperiam culpa ipsa ullam nulla sapiente, assumenda accusantium aut, sit expedita nobis laudantium eos, numquam amet totam!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div className="flex items-center gap-4 p-5">
              <FontAwesomeIcon icon={faLocationDot} className="text-xl"/>
              <div>
                <p className="font-semibold">FindIt Support Desk</p>
                <p className="text-gray-500">Kozhikode, Kerala, India</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <FontAwesomeIcon icon={faPhone} className="text-xl"/>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-gray-500">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <FontAwesomeIcon icon={faEnvelope} className="text-xl"/>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-500">support@findit.in</p>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <div className="bg-gray-200 shadow rounded-2xl p-6">
              <form ref={form} onSubmit={sendEmail}>
              <h2 className="text-lg font-bold text-center mb-6">Send me Message</h2>

              <div className="space-y-4">
                <input name='name' type="text" placeholder="Name" className="w-full p-3 rounded-lg border outline-none"/>
                <input name='email' type="email" placeholder="Email ID" className="w-full p-3  border rounded-lg outline-none"/>
                <textarea name='message' placeholder="Message" rows="4" className="w-full p-3 rounded-lg border outline-none resize-none"></textarea>

                <button type='submit' className="w-full p-3 bg-black hover:bg-[#102D4D] text-white rounded-lg flex justify-center items-center gap-2">
                  Send
                  <FontAwesomeIcon icon={faPaperPlane}/>
                </button>
              </div>
              </form>
            </div>

            <div>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125218.54684735388!2d75.72841332197618!3d11.255555506749628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65938563d4747%3A0x32150641ca32ecab!2sKozhikode%2C%20Keralam!5e0!3m2!1sen!2sin!4v1795355050193!5m2!1sen!2sin" className="w-full h-full min-h-80 border-0" loading="lazy"></iframe>
            </div>

          </div>
        </div>
      </section>
      <Footer/>
    </>
  )
}

export default Contact