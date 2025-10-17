import React from 'react'
import Trail from '../Components/Trail'

const New = () => {
    return (
        <div className="min-h-screen bg-[#f9f9ff] relative overflow-hidden flex justify-center items-center">
            {/* Outer Background SVG wave */}
            <svg
                className="absolute top-0 left-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1440 320"
            >
                <path
                    fill="none"
                    stroke="#3b82f6"   // blue line color
                    strokeWidth="2"
                    d="M0,160 C480,300 960,20 1440,160 L1440,320 L0,320 Z"
                />
            </svg>

            {/* Inner Card */}
            <Trail />
        </div>



    )
}

export default New
