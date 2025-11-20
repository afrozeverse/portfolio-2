import React from 'react'
import avatar from '../../assets/portfolio_avatar1.svg'
import TextChange from '../../components/TextChange'
function Home() {
    return (
        <div className='text-white flex w-full justify-between items-start p-10 md:p-20 '>
            <div className='md:w-2/4 md:pt-10'>
                <h1 className='text-4xl text-bold md:text-6xl '><TextChange/></h1>
                <p className='text-sm md:text-2xl tracking-tight'>Afroze Ali, a Computer Science student skilled in coding and web development, loves creating projects.</p>
                <button className='mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697'>Contact Me</button>
            </div>
            <div><img className='' src={avatar} alt="avatar" /></div>
        </div>
    )
}

export default Home