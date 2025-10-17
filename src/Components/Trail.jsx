import React from 'react'

const Trail = () => {
  return (
    <div className="relative flex justify-center items-center min-h-screen">
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white rounded-2xl p-10 shadow-lg max-w-lg text-center">
        <p className="uppercase text-xs text-orange-400 tracking-wide">Trendy Application</p>
        <h2 className="text-3xl font-bold mt-2">
          Get A Free Trial <br /> For <span className="text-orange-400">30 Days</span>
        </h2>
        <button className="mt-6 bg-orange-400 text-white px-6 py-2 rounded-full hover:bg-orange-500 transition">
          Get A Free Trial
        </button>
      </div>
    </div>

  )
}

export default Trail
