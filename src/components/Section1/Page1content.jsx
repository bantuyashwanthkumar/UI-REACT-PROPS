import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'   

const page1content = (props) => {
  return (
    <div className='py-10 h-[90vh] bg-white-500 gap-x-0 flex items-center justify-between px-18'>
          <LeftContent /> 
          <RightContent users={props.users} />          
    </div>
  )
}

export default page1content
