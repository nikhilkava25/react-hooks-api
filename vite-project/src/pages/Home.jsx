import React from 'react'
import Hero from '../componets/Hero'
import CategoryRow from '../componets/CategoryRow'

const Home = () => {
  return (
    <div>
      <main>
        <Hero/>
        <div className='max-w-6xl mx-auto'>
            <CategoryRow title="Trending Now"/>
            <CategoryRow title="Top Rated"/>
            <CategoryRow title="Action"/>
            <CategoryRow title="Comdey"/>
            
        </div>
      </main>
    </div>
  )
}

export default Home
