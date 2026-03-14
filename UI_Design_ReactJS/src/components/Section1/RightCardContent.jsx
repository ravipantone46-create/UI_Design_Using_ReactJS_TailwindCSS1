import React from 'react'

const RightCardContent = (props) => {
  
  return (
     <div>
                <p className='text-xl text-shadow-2xs  text-white leading-normal mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt dignissimos odio vel neque laboriosam consectetur.</p>
        
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' rounded-full  text-lg py-3 px-7 text-white font-semibold'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className='bg-blue-600 rounded-full  text-lg py-2 px-4 text-white font-semibold'><i className="ri-arrow-right-line"></i></button>
            </div>
            </div>
  )
}

export default RightCardContent
