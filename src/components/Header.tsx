import React from 'react'
import { useTheme } from '@/context/theme-provider'

import { Link } from 'react-router-dom'
import logo1 from '../assets/logo1.png'
import logo2 from '../assets/logo2.png'
import { Moon, Sun } from 'lucide-react'

const Header = () => {
  const {theme,setTheme} = useTheme();
  const isDark = theme === "dark";
  return (
    <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur py-2 supports-[backdrop-filter]:bg-background/60'>
      <div className='container mx-auto flex h-16 items-center justify-between px-4'>
        <Link to={"/"}>
         <img src={isDark ? logo2 : logo1} alt="Logo" className='h-14 rounded-br-lg rounded-tl-lg  border-1' />
        </Link>

        <div onClick={() => setTheme(isDark ? "light" : "dark")} className={`cursor-pointer flex items-center transition-transfrom duration-500 ${isDark ? "rotate-180" : "rotate-0"}`}>
          {/* toggle button */}
          {
            isDark ? <Sun className='  text-yellow-300'/> : <Moon className='text-blue-500'/>
          }
        </div>
      </div>
    </header>
  )
}

export default Header
