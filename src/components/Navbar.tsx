import React from 'react'
import { ModeToggle } from './ModeToggle'
import { CodeIcon } from 'lucide-react'
import Link from 'next/link'
import { Show , UserButton} from '@clerk/nextjs'
import DashboardButton from './DashboardButton'




const Navbar = () => {
  return (
    <nav className = "border-b">
      <div className = "flex h-16 items-center px-4 container mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="mr-6 flex items-center gap-2 font-mono text-2xl font-semibold transition-opacity hover:opacity-80"
        >
          <CodeIcon className = "size-8 text-blue-800" />
          <span className = "bg-linear-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
            InterviaCode
          </span>
        </Link>
        {/* Right Side of the Navbar Actions */}
        <Show when="signed-in">
          <div className='flex items-center space-x-4 gap-2 ml-auto'>
            <DashboardButton/>
            <ModeToggle />
            <UserButton />
          </div>
        </Show>
      </div>
    </nav>
  )
}

export default Navbar