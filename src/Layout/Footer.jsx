import React from 'react'
import Button from '../Components/Button'
import Container from '../Components/Container'

const Footer = () => {
  return (
   <div className=''>
    <Container>
       <div className='quiz Counter  w-[200px] h-[200px]  rounded-lg text-center shadow-md'>
      <h2 className='question'>QuistionTag</h2>
      <ul>
        <li>
          <input type='radio' name='answer' id='a' className='answer'></input>
          
          <label for="a" id="a_text">Answer</label>
            
         
        </li>
         <li>
          <input type='radio' name='answer' id='b' className='answer'></input>
          
          <label for="b" id="b_text">Answer</label>
            
         
        </li>
         <li>
          <input type='radio' name='answer' id='c' className='answer'></input>
          
          <label for="c" id="c_text">Answer</label>
            
         
        </li>
         <li>
          <input type='radio' name='answer' id='d' className='answer'></input>
          
          <label for="d" id="d_text">Answer</label>
            
         
        </li>
      </ul>
          <button className='bg-green-700 py-5 px-10 rounded-lg mt-20'>submit</button>
    
    </div>
    </Container>
   </div>
  )
}

export default Footer
