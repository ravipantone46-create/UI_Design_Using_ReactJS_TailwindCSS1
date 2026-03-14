import React from 'react'
import RightCardContent from './RightCardContent'
// import workProffesionalreact from "./workProffesionalreact.jpg"


const RightCard = (props) => {
  return (
    <div className='h-full w-80 shrink-0 overflow-hidden relative   rounded-4xl'>
        <img className='h-full w-full object-cover object-center' src={props.img} alt="" />
        <div className='h-full w-80 absolute top-0 left-0 p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-14 w-14 flex justify-center items-center text-2xl font-semi-bold '>{props.id+1}</h2>
            <RightCardContent   color={props.color} tag ={props.tag} id={props.id}/>
        </div>
    </div>
  )
}

export default RightCard
