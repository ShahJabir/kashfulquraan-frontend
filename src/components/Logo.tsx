import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <div>
        <Image
            src="/Kashful_Logo_New.svg"
            alt="Kashful Quraan Logo"
            width={100}
            height={100}
        />
    </div>
  )
}

export default Logo