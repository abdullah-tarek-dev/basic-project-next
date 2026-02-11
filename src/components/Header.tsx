'use client'

import Link from 'next/link'
import { Facebook, X, Instagram, Search, Home } from 'lucide-react'

export default function Header() {
  return (
    <header className="w-full border-b bg-gray-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="text-2xl font-bold">DigitalNews</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link href="/" className="flex items-center gap-1 hover:text-black hover:underline">
            <Home size={18} /> Home
          </Link>
          <Link href="/posts" className="hover:text-black hover:underline">Posts</Link>
          <Link href="/create-post" className="hover:text-black hover:underline">Create Post</Link>
          <Link href="/about" className="hover:text-black hover:underline">About</Link>
          <Link href="/contact" className="hover:text-black hover:underline">Contact</Link>
        </nav>

        {/* Social + Search */}
        <div className="flex items-center gap-4 text-gray-600">
          <Facebook className="cursor-pointer hover:text-black" size={20} />
          <X className="cursor-pointer hover:text-black" size={20} />
          <Instagram className="cursor-pointer hover:text-black" size={20} />
          <Search className="cursor-pointer hover:text-black" size={20} />
        </div>

      </div>
    </header>
  )
}
