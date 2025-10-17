import React from 'react'

const Desh = () => {
    return (
        <div>
            <a
                href="#"
                className="flex items-center gap-2 border border-orange-500 text-orange-500 font-medium px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:bg-orange-50 transition-all duration-300"
            >
                <FaApple className="text-2xl" />
                <div className="text-left leading-tight">
                    <p className="text-xs">Download on the</p>
                    <p className="text-sm font-semibold">APP STORE</p>
                </div>
            </a>
        </div>
    )
}

export default Desh
