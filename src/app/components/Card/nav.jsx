"use client"

import { useState } from "react"
import Link from "next/link"
import Subheading from "../Subheading"
import Image from 'next/image'


export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () =>{
    setIsOpen(!isOpen)
  }
  return (
    <nav className="px-6 py-4 md:py-6 bg-pink-100">
      <div className="flex items-center justify-between w-full">
        <Image  
			    src="/assets/logo1-2048x521.png"
			    width={120}   
			    height={120}      
			    alt="Wikipedia logo"
		      />
        <ul className="hidden md:flex space-x-6 font-[montserrat]">
          <li>
            <Link href="/" className="text-pink-900 hover:text-pink-400">Home</Link>
          </li>
          <li>
            <Link href="/artistry" className="text-pink-900 hover:text-pink-400">Artistry</Link>
          </li>
          <li>
            <Link href="/Musicalstyles" className="text-pink-900 hover:text-pink-400">Musical styles</Link>
          </li>
        </ul>
        <button
          className="text-sm py-4 md:hidden md:pt-6 text-pink-900 hover:text-pink-400 font-[montserrat]"
          onClick={handleClick}>
          Menu
        </button>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-60 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2'
        } sm:hidden`}>
        <ul className="flex flex-col items-center text-center space-y-4 p-4 mb-2 mx-auto font-[montserrat]">
          <li>
            <Link href="/" className="text-pink-900 hover:text-pink-400">Home</Link>
          </li>
          <li>
            <Link href="/artistry" className="text-pink-900 hover:text-pink-400">Artistry</Link>
          </li>
          <li>
            <Link href="/Musicalstyles" className="text-pink-900 hover:text-pink-400">Musical styles</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
