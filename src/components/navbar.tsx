'use client'
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-24 items-center justify-between px-4">
        
        <Link href="/" className="flex items-center space-x-2">
          <div className="px-2 py-4 sm:px-8">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-muted-foreground uppercase">
              Camberley · Surrey
            </p>
            <p className="mt-1 font-heading text-sm sm:text-base md:text-xl font-semibold">
              Camberley Wellness &amp; Massage
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-lg font-medium text-slate-600">
          <Link href="/#treatments" className="hover:text-slate-900 transition-colors">
            Services
          </Link>
          <Link href="/#reviews" className="hover:text-slate-900 transition-colors">
            Reviews
          </Link>
          <Link href="/#contact" className="hover:text-slate-900 transition-colors">
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center">
          <Button asChild className="px-8 py-6 font-medium bg-slate-900 text-white hover:bg-slate-800">
            <Link href="/book">Book Treatment</Link>
          </Button>
        </div>

        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center px-4 py-2 border rounded-md text-sm font-medium text-slate-700 border-slate-300 hover:bg-slate-50 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            Menu
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 flex flex-col gap-3 shadow-lg">
          <Link
            href="/#treatments"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Services
          </Link>
          <Link
            href="/#reviews"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Reviews
          </Link>
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Contact
          </Link>

          <Button asChild className="mt-2 w-full py-3 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800">
            <Link href="/book" onClick={() => setIsOpen(false)}>
              Book Treatment
            </Link>
          </Button>
        </div>
      )}
    </header>
  );
}