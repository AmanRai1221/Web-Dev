import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className="flex justify-between px-4 bg-slate-800 text-white p-4">
            <div className='logo font-bold'>Facebook</div>
            <ul className='flex gap-4'>
                <Link href="/"><li className='text-x5'>Home</li></Link>
                <Link href="/about"><li className='text-x5'>About</li></Link>
                <Link href="/contact"><li className='text-x5'>Contact</li></Link>
            </ul>
        </nav>
    )
}

export default Navbar
