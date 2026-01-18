import React from 'react'
import pottery from '../../assets/pottery-one.jpg'
import { Contact } from './Contact'
import { Link } from 'react-router-dom'

export const Home = () => {
    return (
        <>
            <div className="relative h-screen w-full flex items-center justify-center text-center max-md:justify-start max-md:items-start max-md:text-left">
                {/* Background Image */}
                <img 
                    src={pottery} 
                    alt="Pottery display" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay (for readability) */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Text Content */}
                <div className="relative z-10 max-w-2xl px-6 py-20">
                    <h1 className="text-5xl font-black text-white max-lg:text-4xl max-md:text-3xl">
                        Style Your Space
                    </h1>
                    <h1 className="text-5xl font-black text-white mt-2 max-lg:text-4xl max-md:text-3xl">
                        With beautiful plants
                    </h1>
                    <p className="mt-4 text-lg text-gray-200 max-md:text-base">
                        Discover planters designed to elevate your home &amp; garden. 
                        Beautiful, and rooted in nature.
                    </p>
                    <Link to="/product">
                        <button className="mt-6 bg-purple-main-69 px-6 py-2 text-white rounded-lg shadow-lg hover:bg-purple-700 transition">
                            Shop Plants Now
                        </button>
                    </Link>
                </div>
            </div>

            {/* Contact Section */}
            <Contact />
        </>
    )
}
