import React from 'react'
import Image from '../Components/Image'
import phone from '../assets/phone.png'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Button from '../Components/Button'
import { GoDotFill } from "react-icons/go";



const Banner = () => {
  return (
    <>

      <div className=" relative  bg-[url(../public/bannerbg.png)] py-[300px] bg-no-repeat bg-cover bg-center ">

        <Container>
          <p className='text-red-600 flex'><GoDotFill className='text-2xl'/> trendy application</p>
          <Flex>
            <div className='w-[567px]'><h1 className=' text-[80px]  font-dmfont font-extrabold text-white '>work faster with powerful tools</h1>
            <p className='w-[538px] text-[16px] text-white'>Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p></div>
           <div className='absolute top-140 left-7/12'> <Image imgSrc={phone} imgAlt={'phone'} className={' hight-[690px] w-[330px] '} /></div>
           
          </Flex>
           <Button btnText={'Lern More'} className={'bg-amber-600 py-5 text-[20px] px-8 rounded-md font-bold font-dmfont mt-20 hover:text-fuchsia-900 hover:bg-emerald-900 hover:scale-110 duration-500 '}/>

        </Container>

      </div>






    </>
  )
}

export default Banner
