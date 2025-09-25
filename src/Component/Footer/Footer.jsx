import React from 'react';

const Footer = () => {
    return (
        <>
            <div className='w-12/13 mx-auto grid  grid-cols-2 gap-4   md:gap-12 Md:grid-cols-6 py-20'>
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
                    <p className='footer-color'>@CS — Ticket System</p>
                    <p className='footer-color'>@CS — Ticket System</p>
                    <p className='footer-color'>@CS — Ticket System</p>
                    <p className='footer-color'>@CS — Ticket System</p>
                </div>

            </div>
            <div className=' w-12/13 mx-auto'>
                <p className='footer-color pb-4  text-center'>© 2025 CS — Ticket System. All rights reserved.</p>
            </div>
        </>
    );
};

export default Footer;
