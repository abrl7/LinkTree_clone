"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NavBar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname=usePathname()
    const showNavbar=["/","generate"].includes(pathname)
    return (
        <>
            
{showNavbar&&
            <nav className="w-[90vw] fixed top-10 right-[5vw] bg-white border-b border-gray-200 mx-auto rounded-full p-3">
                <div className="max-w-6xl mx-auto  px-2 sm:px-3 lg:px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="text-xl font-bold text-green-500 tracking-tight">
                            <div className="logo">
                                <img src="https://linktr.ee/_marketing/_next/image?url=%2Fimages%2Fmisc%2Flinktree-8048a397.svg&w=256&q=75" height={100} width={100} alt="" />
                            </div>
                        </Link>

                        {/* Desktop nav */}
                        <div className="hidden md:flex items-center gap-6">
                            <Link href="/marketplace" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                Products
                            </Link>
                            <Link href="/marketplace" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                Templates
                            </Link>
                            <Link href="/marketplace" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                Marketplace
                            </Link>
                            <Link href="/learn" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                Learn
                            </Link>
                            <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                Pricing
                            </Link>
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                href="/login"
                                className="text-sm font-medium text-gray-700 bg-[#eef0ec] p-4 rounded-xl hover:text-gray-900 transition-colors"
                                >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="text-sm font-semibold bg-black text-white px-4 py-4 rounded-full hover:bg-gray-800 transition-colors"
                                >
                               Sign up free
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            >
                            {menuOpen ? (
                                // X icon
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                // Hamburger icon
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden border-t border-gray-200 px-4 py-4 flex flex-col gap-4 bg-white">
                        <Link href="/marketplace" className="text-sm text-gray-700 hover:text-gray-900" onClick={() => setMenuOpen(false)}>
                            Marketplace
                        </Link>
                        <Link href="/learn" className="text-sm text-gray-700 hover:text-gray-900" onClick={() => setMenuOpen(false)}>
                            Learn
                        </Link>
                        <Link href="/pricing" className="text-sm text-gray-700 hover:text-gray-900" onClick={() => setMenuOpen(false)}>
                            Pricing
                        </Link>
                        <hr className="border-gray-200" />
                        <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900" onClick={() => setMenuOpen(false)}>
                            Log in
                        </Link>
                        <Link
                            href="/register"
                            className="text-sm font-semibold bg-black text-white px-4 py-2 rounded-full text-center hover:bg-gray-800 transition-colors"
                            onClick={() => setMenuOpen(false)}
                            >
                            Sign up free
                        </Link>
                    </div>
                )}
            </nav>
    }
        </>
    )
}

export default NavBar