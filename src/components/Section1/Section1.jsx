import React from 'react'
import Navbar from './Navbar.jsx'
import Page1conetent from './page1content.jsx'  

const Section1 = (props) => {
  console.log();
  
  return (
    <div className='h-screen w-full'>
      
      <Navbar />
      <Page1conetent users={props.users} />
      
    </div>
  )
}

export default Section1
