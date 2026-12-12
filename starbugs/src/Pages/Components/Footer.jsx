
import React from 'react'
import { FaFacebook,   FaSpotify,FaPinterest,FaInstagram, FaYoutube,FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <hr className="footer-line" />      <footer className='w-full bg-white px-9 py-10 shadow-lg'>
                <div className="flex flex-col md:flex-row justify-between gap-10">
                    <div>
                        <h2 className="text-xl font-medium mb-6" >About Us</h2>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Our Company</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Our Coffee</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Our Starbucks</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Starbucks Archive</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Investor Relations</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Customers Service</p>
                        <p className='mb-5 text-gray-500 hover:text-black cursor-pointer'>Contact Us</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-medium mb-6">Careers</h2>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Culture and Values</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Belonging at StarBucks</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>College Achievemment Plan</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Alumni Community</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>U.S. Careers</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>International Careers</p>

                    </div>
                    <div>
                        <h2 className="text-xl font-medium mb-6">Social Impact</h2>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Communities</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Starbucks Foundation</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Sastainability</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Environmental and Social Impact Reeporting</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-medium mb-6">For Business Partner</h2>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'> LandLord Support Center</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'> Supliers</p>
                        <p className='mb-5   text-gray-500 hover:text-black cursor-pointer'>Corporate Gift Card Sales</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Office and Foodservice Coffee</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-medium mb-6">Way to Shop</h2>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Order on the App</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Order on the Web</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Delivery</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Starbucks Shop</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Order and Pick Up Options</p>
                        <p className='mb-5  text-gray-500 hover:text-black cursor-pointer'>Explore and Find Coffee for Home</p>

                    </div>
                </div>
                <hr className='base-line' />
                <div>
                    <div className='flex flex-6 gap-5 text-3xl my-9'>
                        <a href="https://open.spotify.com/" target="_blank">
                            <FaSpotify />
                        </a>
                        <a href="https://www.facebook.com/" target="_blank">
                        <FaFacebook />
                        </a>
                        <a href="https://in.pinterest.com/" target="_blank">
                            <FaPinterest />
                        </a>
                        <a href="https://www.instagram.com/" target="_blank">
                            <FaInstagram />
                        </a>
                        <a href="https://www.youtube.com/" target="_blank">
                            <FaYoutube />
                        </a>

                        <a href="https://x.com/" target="_blank">
                            <FaTwitter />
                        </a>

                    </div>

                    <div className='text-l font-semibold' >
                        <p  className='mb-5 hover:underline'>Privacy Notice</p>
                        <p className='mb-5 hover:underline'>Consumer Health Privacy Notice</p>
                        <p className='mb-5 hover:underline'>Terms of Use</p>
                        <p className='mb-5 hover:underline'>Do Not Sell or Share My Personal Information</p>
                        <p className='mb-5 hover:underline'>Starbucks Transparency in Supply Chains Statement</p>
                        <p className='mb-5 hover:underline'>Accessibility</p>
                        <p className='mb-5 hover:underline'>Cookie Preferences</p>
                    </div>
                    <div>
                        <p className='text-gray-500'>© 2026 Starbucks Coffee Company. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;
