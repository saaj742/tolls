import React from 'react'
import Image from '../Components/Image'
import card1 from '../assets/card1.png'
import card2 from '../assets/card2.png'
import card3 from '../assets/card3.png'
import card4 from '../assets/card1.png'
import { FaGooglePlay } from "react-icons/fa";
import { FaApple } from "react-icons/fa6";

const Bgpik = () => {
  return (
    <div className='relative'>
      <div className="bg-[url(../public/pic.png)] py-[300px]  bottom-4  "></div>

      

     
      <Image imgSrc={card2} imgAlt={'card2'}className="absolute bottom-10 left-[35%] w-[200px]  rounded-2xl shadow-xl z-10"
      />
       <Image imgSrc={card2} imgAlt={'card2'}className="absolute bottom-0 right-[50%] w-[200px]  rounded-2xl shadow-xl z-10"
      />
     <Image imgSrc={card2} imgAlt={'card2'}className="absolute bottom-15 right-[59%] w-[200px]  rounded-2xl shadow-xl z-0"
      />
       <Image imgSrc={card2} imgAlt={'card2'}className="absolute bottom-0 left-[49%] w-[200px]  rounded-2xl shadow-xl z-0"
      />
         <Image imgSrc={card2} imgAlt={'card2'}className="absolute bottom-10 left-[53%] w-[200px]  rounded-2xl shadow-xl z-0"
      />
         <Image imgSrc={card2} imgAlt={'card2'}className="absolute top-30 left-[40%] w-[200px]  rounded-2xl shadow-xl z-0"
      />
      <Image imgSrc={card2} imgAlt={'card2'}  className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[260px] rounded-2xl shadow-2xl z-30"/>
    </div>
  )
}

export default Bgpik
