import React from 'react';

const Navbar = () => {
    return (
        <>
            <div className="w-11/12 mx-auto navbar border-2 bg-white">
                <div className="navbar-start">
                    <a className="btn btn-ghost text-xl">CS — Ticket System</a>
                </div>
                <div className="navbar-center hidden lg:flex navbar-end">
                    <ul className="menu menu-horizontal px-1">
                        <li><a>Home</a></li>
                        <li><a>FAQ</a></li>
                        <li><a>Changelog</a></li>
                        <li><a>Blog</a></li>
                        <li><a>Download</a></li>
                        <li><a>Contact</a></li>
                    </ul>
                    <a className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-lg"> + New Ticket</a>
                </div>
            </div>
        </>
    );
};

export default Navbar;