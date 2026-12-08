export default function Footer() {
  return (
    <footer className="border-t border-[#a8c1e724] bg-[#070d18]">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] grid-cols-2 gap-x-6 gap-y-9 py-12 md:w-[min(1180px,calc(100%-48px))] md:grid-cols-[2fr_1fr_1fr] md:gap-[60px] md:py-[58px]">
        <div className="col-span-2 md:col-span-1">
          <a className="flex shrink-0 items-center gap-2.5 no-underline" href="#home">
            <span className="grid size-11 place-items-center rounded-xl border border-[#9bc2ff8c] bg-[#9bc2ff] text-sm font-black tracking-tight text-[#09111f]">MH</span>
            <div className="flex flex-col leading-none"><b className="text-[15px]">Hammas</b><small className="mt-1.5 text-[10px] tracking-[1.6px] text-[#aab7c8] uppercase">Developer</small></div>
          </a>
          <p className="mt-[18px] max-w-[400px] text-sm leading-7 text-[#aab7c8]">Building modern, responsive, and user-focused digital experiences.</p>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="mb-1 text-sm font-bold tracking-[1.4px] text-[#eef4fb] uppercase">Explore</h3>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="#about">About</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="#skills">Skills</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="#experience">Experience</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="#projects">Projects</a>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="mb-1 text-sm font-bold tracking-[1.4px] text-[#eef4fb] uppercase">Connect</h3>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="mailto:m.hammassiddique07@gmail.com">Email</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="https://www.linkedin.com/in/muhammad-hammas-519921317" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="https://github.com/mhammassiddique07-coder" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="w-fit text-sm text-[#aab7c8] no-underline hover:text-[#9bc2ff]" href="https://wa.me/923432648364" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="mx-auto flex min-h-[62px] w-[min(1180px,calc(100%-32px))] flex-col justify-center gap-2 border-t border-[#a8c1e724] py-[18px] text-[13px] text-[#7f8da1] sm:flex-row sm:items-center sm:justify-between md:w-[min(1180px,calc(100%-48px))] md:py-0">
        <p>© {new Date().getFullYear()} Muhammad Hammas Saddique</p>
        <a className="no-underline" href="#home">Back to top <i className="fa-solid fa-arrow-up ml-1.5 text-[#72a8ff]"></i></a>
      </div>
    </footer>
  )
}
