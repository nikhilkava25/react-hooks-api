import React from 'react'

const MovieDetail = () => {
  return (
    <div>
      <div className='max-w-6xl mx-auto mt-24 px-4'>
        <div className='grid md:grid-cols-3 gap-6'>
            <div className='md:col-span-1'>
                <img src='' alt='Movie ' className='rounded-lg'/>
            </div>
            <div className='md:col-span-2 '>
                <h1 className='text-3xl font-bold' >smaple titel</h1>
                <p className='text-gray-400 mt-1'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
                <p className='mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum suscipit at aperiam ipsam exercitationem, hic obcaecati nesciunt reiciendis dolorum amet?</p>
                <div className='mt-6'>
                    <div className='aspect-w-16 aspect-h-9'>
                        <iframe title='trailer' src='' allowFullScreen='' className='w-full h-[400px] rounded'>

                        </iframe>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail
