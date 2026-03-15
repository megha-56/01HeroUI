import React from 'react'

const Hero=()=>{
    return(
        <div className='flex h-screen '>
            <div className=' w-[85%] pl-7 pt-5 '>
                 <div className='pl-25 pt-20 '>
                    <h1 className=' text-5xl font-semibold '>A new way to learn <br/>& get knowledge</h1></div>
                 <div className='pl-25 pt-7 text-sm font-semibold text-gray-600 text-lg'>
                    <p>EduFlex is here for you with various courses  & <br/> materials from skilled tutors all around the world   </p></div>

                <div className='flex pt-10 pl-25 ' > 
                    <button className='border  text-white bg-purple-300 font-bold rounded-full text-center px-6 py-2 text-sm mr-3'>view course</button>
                    <button className='border  text-gray-600 font-bold rounded-full text-center px-6 py-2 text-sm'>Learn more</button>
                </div>
                <div className='flex  mt-27 pl-25'>
                    <h1 className='text-2xl font-bold border-r pr-5'>15.2k <br/> <h4 className='text-xs text-gray-400'>Active users</h4></h1>
                    <h1 className='text-2xl font-bold pr-5 pl-5 border-r '>4.5K <br/><h4 className='text-xs text-gray-400'>Tutors</h4></h1>
                    <div>
                    <img src='https://www.clipartmax.com/png/middle/468-4687436_were-responsible-natural-resources-logo.png' alt="resources" className='h-8 pr-5 pl-7'/>
                    <h4 className='text-xs text-gray-400 font-bold pl-3'>Resources</h4>
                    </div>

                </div>
                
            </div>

            <div className='w-screen h-screen'>
                <img className=' pb-20  w-screen h-screen' src='https://images.wondershare.com/filmora/images2025/archievement/archievement-banner.png' alt='image'/>
                
            </div>
        </div>

    )
}
export default Hero