import React from 'react'

function Footer() {
  return (
    <>
      <footer className='bg-blue-100 text-black shadow-inner pt-10 py-20'>
        <div className='flex flex-col md:flex-row justify-between gap-8 mx-auto max-w-6xl'>
            {/* 1  */}
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>ICE Nike</h1>
                <p>Welcome to our store</p>
            </div>
            {/* 2 */}
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>About</h1>
                <p>Enjoy shopping for products in our store.</p>
            </div>
            {/* 3 */}
            <div className='flex-1'>
                <h1 className='font-bold text-xl'>Contact</h1>
                <p>Email: omaom5691@gmail.com</p>
                <p>Instragram: ixeaxmm.m</p>
                <p>Phone number: 081-021-6471</p>
            </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
