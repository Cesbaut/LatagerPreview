import { useState } from 'react'
import './App.css'
import Logo from './assets/lata.jsx';

function App() {

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className='flex flex-col sm:flex-row items-center justify-center transition transform duration-500 hover:scale-[1.03]'>
        <Logo className="w-24 h-24 sm:w-40 sm:h-40 md:w-60 md:h-60 mb-4 sm:mb-0 sm:mr-6" />
        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-wider text-center sm:text-left">
          Latager
        </h1>
      </div>
    </div>
  )
}

export default App