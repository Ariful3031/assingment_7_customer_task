import React from 'react';
import { FaLinkedinIn } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { TiSocialFacebook } from "react-icons/ti";
import { MdEmail } from "react-icons/md";


const Footer = () => {
    return (
        <>
            <div className='w-12/13 mx-auto grid gap-6 md:gap-5 grid-cols-2 md:grid-cols-6 py-20'>
                <div className='col-span-2'>
                    <h2 className='footer-css'>CS — Ticket System</h2>
                    <p className='footer-color'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className=''>
                    <h2 className='footer-css'>Company</h2>
                    <p className='footer-color'>About Us</p>
                    <p className='footer-color'>Our Mission</p>
                    <p className='footer-color'>Contact Saled</p>
                </div>
                <div className=''>
                    <h2 className='footer-css'>Services</h2>
                    <p className='footer-color'>Products & Services</p>
                    <p className='footer-color'>Customer Stories</p>
                    <p className='footer-color'>Download Apps</p>

                </div>
                <div className=''>
                    <h2 className='footer-css'>Information</h2>
                    <p className='footer-color'>Privacy Policy</p>
                    <p className='footer-color'>Terms & Conditions</p>
                    <p className='footer-color'>Join Us</p>

                </div>
                <div className=''>
                    <h2 className='footer-css'>Social Links</h2>
                    <div className='flex'>
                        <div className='footer-icons'>
                            <FiX />
                        </div>
                        <p className='footer-color ml-2'>@CS — Ticket System</p>
                    </div>
                    <div className='flex'>
                        <div className='footer-icons'>
                            <FaLinkedinIn />
                        </div>
                        <p className='footer-color ml-2'>@CS — Ticket System</p>
                    </div>
                    <div className='flex'>
                        <div className='footer-icons'>
                            <TiSocialFacebook />
                        </div>
                        <p className='footer-color ml-2'>@CS — Ticket System</p>
                    </div>
                    <div className='flex'>
                        <div className='footer-icons'>
                            <MdEmail />
                        </div>
                        <p className='footer-color ml-2'>@CS — Ticket System</p>
                    </div>
                </div>

            </div>
            <div className=' w-12/13 mx-auto'>
                <p className='footer-color pb-4  text-center'>© 2025 CS — Ticket System. All rights reserved.</p>
            </div>
        </>
    );
};

export default Footer;
