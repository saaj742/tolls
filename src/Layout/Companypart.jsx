import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Image from '../Components/Image'
import like from '../assets/like.png'
import { FaRegCheckCircle } from "react-icons/fa";
import aka from '../assets/aka.png'
import pata from '../assets/pata.png'
import ball from '../assets/ball.png'


const Companypart = () => {
  return (
   <>
   <div className='py-[100px]'>
    <Container>
        <Flex className={'justify-between'}>
            <div className='w-[1/2] relative'>
                <Image imgSrc={like} imgAlt={'like'}/>
                <Image imgSrc={aka} imgAlt={'aka'} className={'absolute bottom-0 right-10'}/>
                <Image imgSrc={pata} imgAlt={'pata'} className={'absolute bottom-15 right-2'}/>
            </div>
            <div>
                <h3 className='mb-10 text-3xl font-bold w-[457px] font-dmfont'>The most popular application 2021</h3>
                <h4 className='mb-17 text-xl font-bold w-[457px] font-dmfont'>Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum.</h4>

                <p className='flex gap-2 mt-3 w-[417px] text-primary'>< FaRegCheckCircle className='text-red-600'/>Elit mollit aliqua quis ad sint nulla Lorem commodo reprehenderit.</p>
                <p className='flex gap-2 w-[417px] text-primary mt-10'>< FaRegCheckCircle className='text-red-600'/>Tempor consectetur aliqua aute veniam occaecat eu do esse adipisicing ut. </p>
                <p className='flex gap-2 mt-10 w-[417px] text-primary'>< FaRegCheckCircle className=' text-red-500'/> Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p>
            </div>
        </Flex>
    </Container>
   </div>
   </>
  )
}

export default Companypart
