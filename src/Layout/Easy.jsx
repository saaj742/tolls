import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'

import { FaGooglePlay } from "react-icons/fa";
import { IoLogoApple } from "react-icons/io5";
import Desh from '../Components/Desh';
import { RiNumber9 } from "react-icons/ri";
const Easy = () => {
  return (
    <>
      <div>
        <Container>
          <Flex className={'justify-between'}>
            <div className='w-[1/2] mt-44 pb-16'>
              <h2 className='w-[457px] font-dmfont font-bold text-[50px]'>Easy Download  And Ready To Use</h2>
              <p className='w-[457px]'>Velit occaecat duis occaecat nostrud. Veniam occaecat id ea Lorem est officia excepteur cupidatat consectetur. Labore do nulla ipsum dolore ipsum. Proident excepteur ex aliqua cupidatat adipisicing.</p>

              <div className="flex flex-wrap gap-4 mt-24">

                <a
                  href="#"
                  className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-medium px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <FaGooglePlay className="text-3xl hover:text-lime-500 hover:scale-110" />
                  <div className="text-left hover:text-blue-600 hover:scale-110 duration-500 font-semibold leading-tight">
                    <p className="text-xs">Download on the</p>
                    <p className="text-2xl ">GOOGLE PLAY</p>
                  </div>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-2 border border-orange-500 text-indigo-800 font-medium px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:bg-orange-50 hover:scale-110 hover:text-fuchsia-700 transition-all duration-300"
                >
                  <IoLogoApple className="text-2xl" />
                  <div className="text-left leading-tight">
                    <p className="text-2xl">Download on the</p>
                    <p className="text-2xl font-semibold font-dmfont">APP STORE</p>
                  </div>
                </a>


              </div>



            </div>

            <div className=' mt-52'>
              <div className="w-72 rounded-2xl border border-gray-200 p-6 shadow-sm hover:scale-125 duration-1000">
                {/* Plan Name */}
                <p className="text-sm font-semibold text-orange-500 uppercase tracking-wide">
                  Basic
                </p>

                {/* Price */}
                <h2 className="mt-2 text-4xl font-bold text-gray-900">
                  $12<span className="align-top text-lg">.99</span>
                </h2>
                <p className="text-gray-500 text-sm">/per month</p>

                <div className="my-4 border-t border-dotted border-gray-300"></div>

                {/* Features */}
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">•</span> Proident excepteur
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">•</span> Veniam occaecat id ea
                  </li>
                  <li className="flex items-center gap-2 font-semibold text-gray-800">
                    <span className="text-orange-500">•</span> Labore do nulla ipsum
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-500">•</span> Culpa non ex tempor qui
                  </li>
                </ul>
              </div>
            </div>
            <div className="w-72 rounded-2xl border mt-52 mb-48 border-gray-200 p-6 shadow-sm hover:scale-125 duration-1000">
              {/* Plan Name */}
              <p className="text-sm font-semibold text-orange-500 uppercase tracking-wide">
                Basic
              </p>

              {/* Price */}
              <h2 className="mt-2 text-4xl font-bold text-gray-900">
                $12<span className="align-top text-lg">.99</span>
              </h2>
              <p className="text-gray-500 text-sm">/per month</p>

              <div className="my-4 border-t border-dotted border-gray-300"></div>

              {/* Features */}
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">•</span> Proident excepteur
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">•</span> Veniam occaecat id ea
                </li>
                <li className="flex items-center gap-2 font-semibold text-gray-800">
                  <span className="text-orange-500">•</span> Labore do nulla ipsum
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">•</span> Culpa non ex tempor qui
                </li>
              </ul>
            </div>

          </Flex>
        </Container>
      </div>

    </>
  )
}

export default Easy
