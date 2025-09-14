import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='px-2 md:px-40 py-1 md:py-2'>
    <div className='mb-3 text-black flex justify-between items-center'>
        <div>
            <h1 className=' text-xl md:text-2xl font-bold'>Kashful Quraan</h1>
        </div>
        <div className='hidden md:absolute md:top-2 md:left-1/2 md:-translate-x-1/2 md:flex md:items-center md:gap-2 text-2xl font-bold'>
            logo
        </div>
        <div className='flex  gap-2 md:gap-8 items-center'>
            <Link href="/login">Login</Link>
            <Button className='bg-green-600 text-white hover:bg-green-700 md:px-4 md:py-5 px-2 py-3 rounded-full'>
                Registration
                <span className="bg-white rounded-full p-1">
        <ArrowUpRight className="h-4 w-4 text-green-600" />
      </span>
            </Button>
        </div>
    </div>
    <div className='mt-3 md:px-10 flex gap-1 md:gap-8 text-sm md:text-lg font-medium text-gray-600 justify-around'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/division">Division</Link>
        <Link href="/admission">Admission</Link>
        <Link href="/address">Address</Link>
        <Link href="/speciality">Speciality</Link>
        <Link href="/media">Media</Link>
        <Link href="/contact">Contact</Link>
    </div>
    </div>
  )
}

export default Navbar