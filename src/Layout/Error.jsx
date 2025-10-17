import React from 'react'
import Image from '../Components/Image'
import error from '../assets/error.gif'

const Error = () => {
  return (
  <>
   <Image imgSrc={error} imgAlt={'eeror'} className={'w-full'}/>
  </>
  )
}

export default Error
