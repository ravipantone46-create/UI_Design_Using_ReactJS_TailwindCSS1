import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  
  return (
    <div className='h-full  flex-nowrap rounded-4xl flex overflow-x-auto gap-10 p-6 w-3/4 '>
      {props.users.map(function(elem,idx)
      {
        return <RightCard key={idx} id={idx} img={elem.img} color={elem.color} tag={elem.tag} intro={elem.intro}/>
      })}
      
       

    </div>
  )
}

export default RightContent
