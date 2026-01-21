import React from 'react'
import RightCard from './RightCard'
const RightContent = (props) => {
   console.log(props);
   
  return (
    <div className='h-full w-2/3 p-4 overflow-x-auto flex-nowrap gap-2 flex justify-end'>
      {props.users.map((user, index) => (
        <RightCard key={index} user={user} index={index + 1} />
      ))}
    </div>
  )
}

export default RightContent
