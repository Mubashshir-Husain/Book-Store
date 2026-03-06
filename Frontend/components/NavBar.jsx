import React from 'react'
import { Link } from "react-router-dom"
import { BookOpen, House, BookMarked, ShieldCheck } from "lucide-react"

export default function NavBar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-wide">
                <BookOpen className="w-6 h-6 text-blue-400" />
                Books Store
            </h2>
            <ul className="flex gap-6 list-none m-0 p-0">
                <li>
                    <Link to='/' className="flex items-center gap-1 hover:text-blue-400 transition-colors duration-200">
                        <House className="w-4 h-4" />
                        Home
                    </Link>
                </li>
                <li>
                    <Link to='/books' className="flex items-center gap-1 hover:text-blue-400 transition-colors duration-200">
                        <BookMarked className="w-4 h-4" />
                        Books
                    </Link>
                </li>
                <li>
                    <Link to='/admin' className="flex items-center gap-1 hover:text-blue-400 transition-colors duration-200">
                        <ShieldCheck className="w-4 h-4" />
                        Admin
                    </Link>
                </li>
            </ul>
        </nav>
    )
}