
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoLocationSharp, IoMenu, IoClose } from "react-icons/io5"

function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <nav className='w-full bg-white shadow-sm'>

                <div className='flex items-center justify-between px-5 md:px-10 lg:px-14 py-4'>

                    {/* Logo and Desktop Menu */}
                    <div className='flex items-center gap-12'>

                        <Link to="/" onClick={() => setIsOpen(false)}>
                            <div className='w-14 h-14 md:w-16 md:h-16'>
                                <img
                                    src="/images/str logo.svg"
                                    alt="Starbucks Logo"
                                    className='w-full h-full object-contain'
                                />
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <ul className='hidden md:flex items-center gap-8 font-bold tracking-widest'>

                            <li>
                                <Link to="/menu" className='hover:text-green-900'>MENU</Link>
                            </li>

                            <li>
                                <Link to="/rewards" className='hover:text-green-900'>REWARDS</Link>
                            </li>

                            <li>
                                <Link to="/gift-cards" className='hover:text-green-900'>GIFT CARDS</Link>
                            </li>

                            <li>
                                <Link to="/shop" className='hover:text-green-900'>STARBUCKS® SHOP</Link>
                            </li>

                        </ul>
                    </div>

                    {/* Desktop Right Side */}
                    <div className='hidden md:flex items-center gap-5'>

                        <Link to="/find-cafe" className='flex items-center gap-2'>
                            <IoLocationSharp />
                            <span className='font-bold text-sm'>Find a café</span>
                        </Link>

                        <Link to="/signin" className='border border-black rounded-full px-4 py-1.5 font-bold text-sm hover:bg-gray-200'>
                            Sign in
                        </Link>

                        <Link to="/join" className='border-2 border-black text-white rounded-full px-4 py-1 bg-black font-bold text-sm hover:bg-gray-600'>
                            Join now
                        </Link>

                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        className='md:hidden text-3xl'
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <IoClose /> : <IoMenu />}
                    </button>

                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className='md:hidden bg-white px-6 py-5 shadow-md'>

                        <ul className='flex flex-col gap-6 font-bold tracking-wide'>

                            <li>
                                <Link to="/menu" onClick={() => setIsOpen(false)}>MENU</Link>
                            </li>

                            <li>
                                <Link to="/rewards" onClick={() => setIsOpen(false)}>REWARDS</Link>
                            </li>

                            <li>
                                <Link to="/gift-cards" onClick={() => setIsOpen(false)}>GIFT CARDS</Link>
                            </li>

                            <li>
                                <Link to="/shop" onClick={() => setIsOpen(false)}>STARBUCKS® SHOP</Link>
                            </li>

                        </ul>

                        <hr className='my-5' />

                        <div className='flex flex-col gap-5'>

                            <Link to="/find-cafe" onClick={() => setIsOpen(false)}
                                className='flex items-center gap-2 font-bold text-sm'>
                                <IoLocationSharp />
                                Find a café
                            </Link>

                            <div className='flex items-center gap-3'>

                                <Link to="/signin" onClick={() => setIsOpen(false)}
                                    className='border border-black rounded-full px-5 py-2 font-bold text-sm'>
                                    Sign in
                                </Link>

                                <Link to="/join" onClick={() => setIsOpen(false)}
                                    className='bg-black text-white rounded-full px-5 py-2 font-bold text-sm'>
                                    Join now
                                </Link>

                            </div>

                        </div>

                    </div>
                )}

            </nav>
        </>
    )
}

export default Navbar
