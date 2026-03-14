import React from 'react'

const Navbar=()=>{
    return(
        <>
        <div className='flex h-20 w-screen bg- justify-around'>
            <div className='text-lg pt-7 text-purple-900 opacity-40 font-bold'><h2>EduFlex.</h2></div>
            <div className='flex justify-evenly gap-10 text-xs text-gray-500 font-bold'>
                <button className=''>Course</button>
                <button>Pricing</button>
                <button>Tutor</button>
                <button>Admission</button>
                <button>About</button>
            </div>
            <div className='pt-6'>
                <button className='border text-xs text-gray-500 font-bold rounded-full text-center px-6 py-1.5'>Connect</button>
            </div>
        </div> 
        
        </>
    )
}
export default Navbar