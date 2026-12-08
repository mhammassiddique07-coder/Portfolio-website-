import { useState } from 'react'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <nav className="fixed left-1/2 top-2.5 z-100 flex h-[62px] w-[calc(100%-20px)] -translate-x-1/2 items-center justify-between gap-6 rounded-2xl border border-[#a8c1e724] bg-[#09111fee] px-4 shadow-[0_14px_40px_rgba(0,0,0,0.22)] backdrop-blur-lg md:top-4 md:h-[68px] md:w-[min(1180px,calc(100%-48px))]" aria-label="Main navigation">
      <a className="flex shrink-0 items-center gap-2.5 no-underline" href="#home" onClick={closeMenu} aria-label="Go to home">
        <span className="grid size-11 place-items-center rounded-xl border border-[#9bc2ff8c] bg-[#9bc2ff] text-sm font-black tracking-tight text-[#09111f]">MH</span>
        <div className="flex flex-col leading-none"><b className="text-[15px]">Hammas</b><small className="mt-1.5 text-[10px] tracking-[1.6px] text-[#aab7c8] uppercase">Developer</small></div>
      </a>

      <button
        className="grid size-11 place-items-center rounded-[10px] border border-[#a8c1e724] bg-[#121e31] text-[#eef4fb] md:hidden"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
      </button>

      <div className={`${menuOpen ? 'flex' : 'hidden'} absolute top-[72px] left-0 w-full flex-col gap-0 rounded-[14px] border border-[#a8c1e724] bg-[#09111f] p-2 shadow-xl md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
        {links.map(([label, id]) => (
          <a className="border-b border-[#a8c1e714] px-3 py-3 text-[13px] font-semibold text-[#ccd6e5] no-underline transition hover:text-[#9bc2ff] last:border-0 md:border-0 md:px-0 md:py-0 md:text-sm" href={`#${id}`} key={id} onClick={closeMenu}>{label}</a>
        ))}
      </div>

      <a className="hidden h-11 items-center gap-2 rounded-[11px] bg-[#9bc2ff] px-4 text-sm font-extrabold whitespace-nowrap text-[#09111f] no-underline transition hover:-translate-y-0.5 hover:bg-[#c1d8ff] md:inline-flex" href="#contact" onClick={closeMenu}>
        Let’s Talk <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    </nav>
  )
}
