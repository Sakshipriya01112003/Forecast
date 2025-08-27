import React, { type PropsWithChildren } from 'react'
import { MdCopyright } from "react-icons/md";
import Header from './Header';

const Layout = ({children}: PropsWithChildren) => {
  return (
    <div className='bg-gradient-to-br from-background to-muted'>
      <Header/>
      <main className='min-h-screen container mx-auto px-4 py-8'>
        {children}
      </main>

      <footer className='border-t backdrop-blur py-12 supports-[backdrop-filter]:bg-background/60'>
        <div className='container mx-auto  text-gray-500 flex items-center justify-center gap-1'>
          <p><MdCopyright size={18}/></p>
          <p>2025 Sakshi Priya</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
