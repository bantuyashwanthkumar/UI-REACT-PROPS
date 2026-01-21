import { Tag } from 'lucide-react'
import React from 'react'

const RightCardcontent = ({ index, intro, tag }) => {
    return (
        <div>
            <div className='absolute top-0 left-0 p-7'>
                <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center font-bold text-black'>{index}</h2>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 text-lg leading-6 ">
                <p className='pl-pb-10 text-white'>{intro}</p>
                <div className='flex justify-between mt-4'>
                    <button className="bg-blue-600 rounded-full px-4 py-2 font-semibold text-white">{tag}</button>
                    <button><i className="ri-arrow-right-up-line bg-blue-600 rounded-full px-2 py-2 font-semibold text-white"></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardcontent
