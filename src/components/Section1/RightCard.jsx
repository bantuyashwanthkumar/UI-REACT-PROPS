import React from 'react'
import RightCardcontent from './RightCardcontent'

const RightCard = ({ user, index }) => {
  return (
    <div className='h-full w-80 relative rounded-4xl overflow-hidden'>
      <img className='h-full w-full gap-20 object-cover' src={user.img} alt={`User ${index}`} />
      <RightCardcontent intro={user.intro} tag={user.tag} index={index} />
    </div>
  )
}

export default RightCard
