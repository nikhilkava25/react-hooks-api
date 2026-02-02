import React from 'react'

const moviesCard = () => {
  return (
    <div>
      <div className='block transform hover:scale-105 transition-transfrom w-[150px]'>
        <img src='' alt='demo' className='w-full rounded-lg'/>
        <div className='mt-2 text-sm'>
            <div className='font-medium line-clamp-1'>Sample Movies</div>
            <div className='text-xs text-gray-400 '>2024</div>
        </div>
      </div>
    </div>
  )
}

export default moviesCard
