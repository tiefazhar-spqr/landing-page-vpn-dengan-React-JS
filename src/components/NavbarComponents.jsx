import React from 'react'

const NavbarComponents = () => {
  return (
<header className='w-full mb-10'>
    <nav className='w-full'>
        <div className='flex items-center justify-between p-3 pb-6'>
            <img src="/public/Logo.png" alt="Logo Lasles-VPN" />
            <ul className='flex items-center justify-center'>
                <li className='px-2 gap-3'>
                    <a href='#About'>About</a>
                </li>
                <li className='px-2 gap-3'>
                    <a href='#Features'>Features</a>
                </li>
                <li className='px-2 gap-3'>
                    <a href='#Pricing'>Pricing</a>
                </li>
                <li className='px-2 gap-3'>
                    <a href='#Testimonials'>Testimonials</a>
                </li>
                <li className='px-2 gap-3'>
                    <a href='#Help'>Help</a>
                </li>
            </ul>
            <div className='flex items-center gap-6'>
                <button className='flex items-center gap-2 p-2  text-gray-600 font-bold hover:scale-105 transition'>Sign In</button>
                <button className='flex items-center gap-2 p-4 px-6 py-2 rounded-full bg-gradient-to-red from-red-500 to-red-800  text-gray-600 font-bold shadow-lg hover:shadow-red-500/40 hover:scale-105 transition'>Sign Up</button>
            </div>
        </div>
    </nav>
</header>


  )
}

export default NavbarComponents