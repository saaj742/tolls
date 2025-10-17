import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Button from '../Components/Button'
import { LuShare2 } from "react-icons/lu";
import { LuDot } from "react-icons/lu";
const Background = () => {
    return (
        <>
            <div>
                <Container>
                    <Flex className={'justify-between items-center space-x-6'}>
                       
                        <div className="relative z-10 w-96 p-6 rounded-2xl bg-white/20 backdrop-blur-xl shadow-xl border border-white/30">
                            <h2 className=" font-bold text-black mb-4">Premium Plan</h2>
                            <p className="text-black/80 mb-6">
                                Get access to all advanced features with this premium plan.
                            </p>
                           <div className='flex gap-3'>
                             <div className='w-[50px] h-[50px] bg-violet-700 rounded-full'></div>
                            <h3 className='font-dmfont font-bold'>Animated Black</h3>
                             < LuDot className='text-[50px] text-red-500'/><LuShare2 className='text-2xl '/><p>share</p>
                           </div>
                           
                        </div>
                         <div className="relative z-10 w-96 p-6 rounded-2xl bg-white/20 backdrop-blur-xl shadow-xl border border-white/30">
                            <h2 className=" font-bold text-black mb-4">Premium Plan</h2>
                            <p className="text-black/80 mb-6">
                                Get access to all advanced features with this premium plan.
                            </p>
                           <div className='flex gap-3'>
                             <div className='w-[50px] h-[50px] bg-violet-700 rounded-full'></div>
                            <h3 className=' font-dmfont font-bold'>Animated Black</h3>
                             < LuDot className='text-[50px] text-red-500'/><LuShare2 className='text-2xl '/><p>share</p>
                           </div>
                           
                        </div>
                         <div className="relative z-10 w-96 p-6 rounded-2xl bg-white/20 backdrop-blur-xl shadow-xl border border-white/30">
                            <h2 className=" font-bold text-black mb-4">Premium Plan</h2>
                            <p className="text-black/80 mb-6">
                                Get access to all advanced features with this premium plan.
                            </p>
                           <div className='flex gap-3'>
                             <div className='w-[50px] h-[50px] bg-violet-700 rounded-full'></div>
                            <h3 className=' font-dmfont font-bold'>Animated Black</h3>
                            < LuDot className='text-[50px] text-red-500'/><LuShare2 className='text-2xl '/><p>share</p>

                           </div>
                           
                        </div> 
                       
                    </Flex>
                </Container>
            </div>
        </>
    )
}

export default Background
