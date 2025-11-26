'use client'
import error404 from '../../public/notfound.json'
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Lottie from "lottie-react"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Button asChild className="mt-10">
        <Link href="/">Go back home</Link>
      </Button>
      <Lottie animationData={error404} loop={true} className="w-1/2" />
      
    </div>
  )
}