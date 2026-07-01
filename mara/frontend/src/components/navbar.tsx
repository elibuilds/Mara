import { useState } from 'react'

type MenuItem = {
  label: string
  href: string
}

const menu: MenuItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Fundamentals', href: '#fundamentals' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'How it Works', href: '#how-it-works' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='fixed inset-x-0 top-0 z-50 px-4 py-5 sm:px-6'>
      <div className='mx-auto w-full rounded-4xl px-4 py-3 bg-[#f9f5ef] shadow-[0_10px_35px_rgba(25,25,25,0.07)] backdrop-blur md:px-6'>
        <div className='grid grid-cols-[auto_1fr_auto] items-center'>
          <a
            href='#home'
            className='flex items-center gap-3 text-xl font-semibold text-neutral-900'
          >
           
            <span className='sm:inline'>Mara</span>
          </a>

          <div className='hidden justify-center lg:flex'>
            <div className='flex items-center gap-2 rounded-full border border-white/80 bg-white p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_rgba(15,23,42,0.06)]'>
              {menu.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-6 py-3 text-sm font-medium transition ${
                    index === 0
                      ? 'bg-[#f4f3f1] text-neutral-900 shadow-[0_4px_14px_rgba(15,23,42,0.06)]'
                      : 'text-neutral-600 hover:bg-[#f4f3f1] hover:text-neutral-900'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className='hidden lg:block'>
            <a
              href='#book-call'
              className='inline-flex items-center rounded-full border  bg-[#1f1f1f] px-6  py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-black'
            >
              Join Waitlist
            </a>
          </div>

          <button
            type='button'
            aria-label='Toggle navigation menu'
            aria-expanded={isOpen}
            className='ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition hover:bg-neutral-100 lg:hidden'
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className='sr-only'>Open menu</span>
            <div className='flex flex-col gap-1.5'>
              <span className='block h-0.5 w-5 rounded-full bg-current' />
              <span className='block h-0.5 w-5 rounded-full bg-current' />
              <span className='block h-0.5 w-5 rounded-full bg-current' />
            </div>
          </button>
        </div>

        {isOpen && (
          <div className='mt-4 flex flex-col gap-3 border-t border-[#e9e4dd] pt-4 lg:hidden'>
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className=' px-4 py-3 text-sm font-medium text-neutral-700 transition hover:bg-[#f4f3f1] hover:text-neutral-950'
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <a
              href='#book-call'
              className='mt-2 inline-flex items-center justify-center rounded-full bg-[#000000] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-black'
              onClick={() => setIsOpen(false)}
            >
              Join Waitlist
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
