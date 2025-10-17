import React from 'react'
import Button from '../Components/Button'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Image from '../Components/Image'
import joynobw from '../assets/joynobw.png'
import { Link } from 'react-router-dom'

const Cv = () => {
    return (
        <>
            <div className='py-[100px]'>
                <Container>
                    <Flex className={'justify-between items-center'}>
                        <div className=''>
                            <h1 className='text-3xl font-dmfont font-bold'>Joynob Akter</h1>
                            <p className='text-2xl font-dmfont font-bold'>Fontend Developer</p>
                            <p className='text-xl font-dmfont font-bold'>joynobsaaj@gmail.com</p>
                            <a
                                href="https://github.com/saaj742?tab=repositories"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button btnText={'Github'} className={'bg-gray-700 cursor-pointer py-6 rounded-[10px] text-blue-200 px-10 mt-14'} />
                            </a>
                        </div>
                        <div className=''>
                            <Image imgSrc={joynobw} imgAlt={'joynobw'} className={'h-[200px] w-[200px] rounded-full bg-gray-200'} />
                        </div>

                    </Flex>
                    <Flex className={'justify-between items-center'}>
                        <div>
                            <p className='w-[215px]'>Work Experience</p>
                            <p>Codiaum - Frontend Developer
                                2019  - 2020 - Dhaka, Bangladesh</p>
                            <p className='w-[215]'>I worked on a SASS product called Appointment Booking System. My role is to fetch API data and present data on the website, maintaining the exact UI. Optimising and scalability is the part of my job.</p>
                            <div className='mt-16'>
                                <h3>Ingenious - Frontend Developer
                                    2021  - 2022 - Dhaka, Bangladesh</h3>
                                <p>I worked on a WordPress theme. My role is to convert UI using Gutenberg with React JS. The company does Gutenberg React JS setup. I just flipped the UI to code.</p>

                            </div>
                        </div>
                        <div className=''>
                            <p>DoatKolom - Frontend Developer
                                2020  - 2021 - Dhaka, Bangladesh</p>
                            <p>My role is to convert UI to code with pixel perfection and maintain compatibility with all browsers. Add animation to keep the user experience. Optimising and scalability are my primary role.</p>

                            <div className='mt-18'>
                                <h3>Creative Limited - React Developer
                                    2018  - 2022 - Dhaka, Bangladesh</h3>

                                <p>I work as a react js. I love to teach people about technology. I teach React JS, Redux, Context API, Node JS, Express JS, MongoDB, Firebase, Rest API, and JWT.</p>

                            </div>
                        </div>




                    </Flex>
                </Container>
            </div>
        </>
    )
}

export default Cv
