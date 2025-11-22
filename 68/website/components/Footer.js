import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className='flex justify-around bg-slate-800 text-white p-4'>
              <div className="text-center">Copyright &copy; Facebook reserved</div>
        {/* <ul className='flex gap-2 text-sm'>
            <a href="/"><li className='text-x5'>Home</li></a>
            <a href="/about"><li className='text-x5'>About</li></a>
            <a href="/contact"><li className='text-x5'>Contact</li></a>
        </ul> */}
      </footer>
    </div>
  )
}

export default Footer