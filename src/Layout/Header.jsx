import React from 'react'

import Image from '../Components/Image'
import Logo from '../assets/Logo.png'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Button from '../Components/Button'
import { Link } from 'react-router-dom'
import { GoDotFill } from "react-icons/go";

const Header = () => {
  return (
   <>
   <div className='bg-blue-900'>
   <Container>
     <Flex className={'items-center justify-between'}>
      <div>
         <Image imgSrc={Logo} imgAlt={'Logo'}/>
      
      </div>
      <div>
        <ul className='flex space-x-8'>
           <Link to={"/"}>
            <li className='font-dmfont font-bold duration-500 text-xl gap-8 mt-1 hover:scale-110 text-white hover:text-amber-200 flex'>Home<GoDotFill className='text-blue-200 space-x-6'/></li>
            
           </Link>
            <Link to={"/about"}>
            <li className='font-dmfont font-bold text-xl gap-8 duration-500 mt-1 hover:scale-110 text-white hover:text-amber-200 flex'>About<GoDotFill/></li>
            
           </Link>
            <Link to={"/blug"}>
            <li className='font-dmfont font-bold text-xl gap-8 duration-500 mt-1 hover:scale-110 text-white hover:text-amber-200 flex'>Blug<GoDotFill/></li>
            
           </Link>
            <Link to={"/jurnel"}>
            <li className='font-dmfont font-bold text-xl  gap-8 duration-500 mt-1 hover:scale-110 text-white hover:text-amber-200 flex'>Jurnel<GoDotFill/></li>
            
           </Link>
            <Link to={"/contact"}>
            <li className='font-dmfont font-bold text-xl gap-8 duration-500 mt-1 hover:scale-110 text-white hover:text-amber-200 flex'>Contact<GoDotFill/></li>
            
           </Link>
        </ul>
      </div>
   
      <div>
       <Button btnText={'Contact Me'} className={'bg-sky-800 mt-1'}/>
      </div>
  
     </Flex>
   </Container>
   </div>
   </>
  )
}

export default Header
