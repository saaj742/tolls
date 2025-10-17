import React from 'react'

const Faq = () => {
  return (
    <div>
      <div className="w-full bg-[#f9f9ff] py-16 px-6 flex flex-col md:flex-row items-center justify-center gap-10">
      
      {/* Left Circle with Play Button */}
      <div className="relative flex justify-center items-center">
        <div className="w-72 h-72 rounded-full bg-purple-400 flex justify-center items-center shadow-lg">
          <div className="w-20 h-20 bg-white rounded-full flex justify-center items-center shadow-md">
            {/* Play Button (triangle) */}
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-purple-500 border-b-[10px] border-b-transparent"></div>
          </div>
        </div>
      </div>

      {/* Right FAQ Content */}
      <div className="max-w-xl text-left">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold">How to start using Upload Application?</h3>
            <p className="text-gray-600 text-sm">
              Veniam accusam clita et eos et stet. Et et est eos et dolore accusam no. 
              Dolor stet sit justo est diam diam ipsum lorem amet.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">How can I register?</h3>
            <p className="text-gray-600 text-sm">
              Registration is very simple. Just fill in the required form and you are ready to go.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Can I use free plan permanently?</h3>
            <p className="text-gray-600 text-sm">
              Yes, the free plan is available for everyone with limited features.
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Faq
