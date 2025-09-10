import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

export const Contact = () => {

    const [name, setName] =useState('');
    const [email, setEmail] =useState('');
    const [message, setMessage] =useState('');

    const handlesubmit = (e) =>{
        e.preventDefault();

        const serviceId = 'service_o9kv3ir';
        const templateId = 'template_82ewad3';
        const publicKey = 'uKIwlWrISyMscCal1';

        const templateParams = {
            from_name: name,
            from_email: email,
            to_name: 'madumerepreciouschukwuka@gmail.com',
            message: message
        };

        emailjs.send(serviceId, templateId, templateParams, publicKey).then(
  (response) => {
    toast.success('Message sent!')
    setName('');
    setEmail('');
    setMessage('');
})
.catch((error)=>{
    toast.error('Message not sent...', error);
});
    }

  return (
    <motion.div
    initial={{opacity: 0, x: -200}}
    transition={{duration: 1}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}
    className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
        <p className='text-gray-500 max-w-80 text-center mb-8 mx-auto'>
            Ready to Make a Move? Let's Build Your Future Together
        </p>

        <form onSubmit={handlesubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left'>
                    Your Name
                    <input onChange={(e)=> setName(e.target.value)} value={name} className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
                    type="text" name='Name' placeholder='Your Name' required />
                </div>

                <div className='w-full md:w-1/2 text-left md:pl-4'>
                    Your Email
                    <input onChange={(e)=> setEmail(e.target.value)} value={email} className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
                    type="email" name='Email' placeholder='Your Email' required />
                </div>
            </div>

            <div className='my-6 text-left'>
                Message
                <textarea onChange={(e)=> setMessage(e.target.value)} value={message} className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
                 name="Message" placeholder='Message' required></textarea>
            </div>

            <button type='submit' className='bg-blue-600 text-white py-2 px-12 mb-10 rounded'>
                Send Message
            </button>
                
        </form>

    </motion.div>
  )
}

export default Contact