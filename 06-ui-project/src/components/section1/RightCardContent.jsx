 import React from 'react'
  import { ArrowRight } from 'lucide-react';



 const RightCardContent = (props) => {
   return (
     <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between '>
      <h2 className='bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center '>{props.id+1}</h2>
      <div>
        <p className='text-xl leading-normal text-white mb-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis nisi quasi voluptatum, nam dolores iure facere fugiat? Quidem, illum laboriosam.</p>
        <div className='flex justify-between'> 
          <button style={{backgroundColor:props.color}} className='text-white font-medium px-8 py-2 rounded-full '>{props.tag}</button>
          <button className=' text-white font-medium px-3 py-2 rounded-full'><ArrowRight /></button>
        </div>
      </div>

       </div>
   )
 }
 
 export default RightCardContent
 