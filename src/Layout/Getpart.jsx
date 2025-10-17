import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'

import Image from '../Components/Image'
import icon from '../assets/icon.png'
import icon1 from '../assets/icon1.png'
import icon2 from '../assets/icon2.png'

const Getpart = () => {
  return (
   <>
   <div>
    <Container>
        <h3 className='text-center font-dmfont font-bold text-[30px] pb-52'>See what you will get with us</h3>
        <Flex className={'justify-center space-x-8'}>
      <div className='shadow-lg hover:scale-110 p-7 duration-1000 rounded-lg'>
        <Image imgSrc={icon} imgAlt={'icon'}/>
        <h3>Development courses</h3>
        <p className='w-[280px] text-primary'>Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p>
      </div>
       <div className='shadow-lg hover:scale-110 p-7 duration-1000 rounded-lg'>
        <Image imgSrc={icon1} imgAlt={'icon'}/>
        <h3>Money saving services</h3>
        <p className='w-[280px] text-primary'>Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p>
      </div>
       <div className='shadow-lg hover:scale-110 p-7 duration-1000 rounded-lg'>
        <Image imgSrc={icon2} imgAlt={'icon'}/>
        <h3>Development courses</h3>
        <p className='w-[280px] text-primary'>Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p>
      </div>
    

        </Flex>
    </Container>
   </div>
   </>
  )
}

export default Getpart
