import { useState } from 'react'

const frontendSkills = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS']
const backendSkills = ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'REST APIs']
const appSkills = ['Flutter', 'Dart']
const toolSkills = ['Git', 'GitHub']
const borderColor = 'border-[#a8c1e724]'

function SkillGroup({ icon, title, skills }) {
  return (
    <article className={`min-h-[190px] rounded-2xl border ${borderColor} bg-[#121e31] p-5 transition hover:-translate-y-1 hover:border-[#9bc2ff57] sm:p-[26px]`}>
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-[42px] place-items-center rounded-[10px] bg-[#72a8ff1a] text-[#9bc2ff]" aria-hidden="true">
          <i className={icon}></i>
        </span>
        <h3 className="text-[17px] font-bold">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span className={`rounded-lg border ${borderColor} bg-[#09111f80] px-[11px] py-2 text-[13px] text-[#d1dbea]`} key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="mb-8 max-w-[760px] sm:mb-11">
      <p className="mb-3 text-xs font-black tracking-[2.2px] text-[#72a8ff] uppercase">{eyebrow}</p>
      <h2 className="text-4xl leading-[1.05] font-bold tracking-[-2.4px] text-[#eef4fb] sm:text-[clamp(34px,5vw,54px)]">{title}</h2>
      {description && <p className="mt-4 leading-7 text-[#aab7c8]">{description}</p>}
    </header>
  )
}

function ProjectCard({ children }) {
  return <article className={`overflow-hidden rounded-[18px] border ${borderColor} bg-[#121e31]`}>{children}</article>
}

function ProjectLink({ href }) {
  return (
    <a className="inline-flex items-center gap-2 text-[13px] font-extrabold text-[#9bc2ff] no-underline" href={href} target="_blank" rel="noopener noreferrer">
      View Repository <i className="fa-brands fa-github text-base"></i>
    </a>
  )
}

function ProjectHighlights({ items }) {
  return (
    <ul className="my-[18px] grid list-none grid-cols-1 gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li className="relative pl-[13px] text-xs leading-5 text-[#bdc9d8] before:absolute before:top-[7px] before:left-0 before:size-1 before:rounded-full before:bg-[#72a8ff]" key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function Home() {
  const [formStatus, setFormStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const subject = form.get('subject')
    const message = form.get('message')
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:m.hammassiddique07@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormStatus('Your email application will open with the message details.')
  }

  const inputStyle = `w-full rounded-[9px] border ${borderColor} bg-[#0d1727] px-[13px] py-3 text-sm text-[#eef4fb] outline-none placeholder:text-[#718096] focus:border-[#9bc2ff8c]`
  const labelStyle = 'flex flex-col gap-2 text-xs font-extrabold text-[#cbd6e5]'
  const buttonPrimary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#9bc2ff] px-[18px] text-sm font-extrabold text-[#09111f] no-underline transition hover:-translate-y-0.5 hover:bg-[#c1d8ff]'

  return (
    <>
      <section className="scroll-mt-20 overflow-hidden bg-[#0a1424] px-4 pt-[120px] pb-[70px] sm:px-6 sm:pt-[130px] lg:flex lg:min-h-[780px] lg:items-center lg:py-[70px]" id="home">
        <div className="mx-auto grid w-full max-w-[1180px] items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[60px]">
          <div className="max-w-[680px]">
            <p className={`mb-6 flex w-fit items-center gap-[9px] rounded-full border ${borderColor} bg-[#121e31b8] px-3 py-2 text-xs font-bold text-[#cbd7e7]`}>
              <span className="size-2 rounded-full bg-[#72d49b] shadow-[0_0_0_5px_rgba(114,212,155,0.1)]"></span>
              Available for opportunities
            </p>
            <h1 className="text-[clamp(43px,8vw,78px)] leading-[0.98] font-bold tracking-[-4px] text-[#eef4fb]">
              Hi, I’m <span className="text-[#9bc2ff]">Muhammad Hammas Saddique</span>
            </h1>
            <p className="mt-[22px] text-lg font-bold text-[#d7e2f1]">BS Software Engineering Graduate · Aspiring Web Developer</p>
            <p className="mt-4 max-w-[650px] text-[15px] leading-[1.82] text-[#aab7c8] sm:text-[17px]">
              I’m passionate about building modern, responsive, and user-friendly web applications.
              I enjoy transforming ideas into functional digital experiences through clean code,
              creative problem-solving, and continuous learning.
            </p>
            <div className="mt-[30px] flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <a className={buttonPrimary} href="#projects">View My Projects <i className="fa-solid fa-arrow-right"></i></a>
              <a className={`inline-flex min-h-12 items-center justify-center rounded-[10px] border ${borderColor} bg-[#121e31bf] px-[18px] text-sm font-extrabold text-[#eef4fb] no-underline transition hover:-translate-y-0.5 hover:border-[#9bc2ff8c]`} href="#contact">Contact Me</a>
            </div>
            <div className="mt-7 flex gap-[9px]" aria-label="Professional profiles">
              <a className={`grid size-[42px] place-items-center rounded-[10px] border ${borderColor} bg-[#121e31] text-[#b9c7d9] transition hover:-translate-y-[3px] hover:text-[#9bc2ff]`} href="https://www.linkedin.com/in/muhammad-hammas-519921317" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a className={`grid size-[42px] place-items-center rounded-[10px] border ${borderColor} bg-[#121e31] text-[#b9c7d9] transition hover:-translate-y-[3px] hover:text-[#9bc2ff]`} href="https://github.com/mhammassiddique07-coder" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a className={`grid size-[42px] place-items-center rounded-[10px] border ${borderColor} bg-[#121e31] text-[#b9c7d9] transition hover:-translate-y-[3px] hover:text-[#9bc2ff]`} href="mailto:m.hammassiddique07@gmail.com" aria-label="Email">
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="relative grid min-h-[340px] place-items-center sm:min-h-[410px] lg:min-h-[470px]" aria-label="Developer profile illustration">
            <div className={`absolute size-[300px] rounded-full border ${borderColor} sm:size-[380px] lg:size-[520px]`}></div>
            <div className={`absolute size-[260px] rounded-full border ${borderColor} sm:size-[320px] lg:size-[380px]`}></div>
            <div className={`relative z-10 grid h-[330px] w-[92%] max-w-[430px] place-items-center rounded-[30px] border ${borderColor} bg-[#13213a] shadow-[0_30px_70px_rgba(0,0,0,0.28)] sm:h-[390px] lg:h-[430px]`}>
              <div className={`mt-[-30px] w-[82%] overflow-hidden rounded-2xl border ${borderColor} bg-[#09111f] shadow-xl`}>
                <div className={`flex h-[38px] items-center gap-[7px] border-b ${borderColor} px-[13px]`}>
                  <span className="size-2 rounded-full bg-[#738da9]"></span><span className="size-2 rounded-full bg-[#6385ab]"></span><span className="size-2 rounded-full bg-[#91b9ed]"></span>
                </div>
                <div className="px-5 py-6 font-mono text-[11px] leading-8 text-[#aebacf] sm:text-sm">
                  <p><span className="text-[#79aaf1]">const</span> developer = {'{'}</p>
                  <p>&nbsp;&nbsp;name: <b className="font-normal text-[#c5dbff]">&quot;Hammas&quot;</b>,</p>
                  <p>&nbsp;&nbsp;role: <b className="font-normal text-[#c5dbff]">&quot;Web Developer&quot;</b>,</p>
                  <p>&nbsp;&nbsp;learning: <b className="font-normal text-[#c5dbff]">true</b></p>
                  <p>{'}'};</p>
                </div>
              </div>
              <div className="absolute right-[18px] bottom-4 grid size-[72px] place-items-center rounded-full border border-[#9bc2ff59] bg-[#9bc2ff] text-2xl font-black tracking-[-1.5px] text-[#09111f] shadow-xl sm:right-[26px] sm:bottom-[22px] sm:size-[86px]">MH</div>
            </div>
          </div>
        </div>
      </section>

      <section className={`scroll-mt-20 border-y ${borderColor} bg-[#0c1625] px-4 py-[66px] sm:px-6 sm:py-[100px]`} id="about">
        <div className="mx-auto w-full max-w-[1180px]">
          <SectionHeading eyebrow="About Me" title="A foundation for practical development" />
          <div className="grid gap-7 lg:grid-cols-[1.5fr_0.65fr]">
            <div className={`rounded-[18px] border ${borderColor} bg-[#121e31] p-5 sm:p-[34px]`}>
              <p className="text-[15px] leading-[1.85] text-[#bdc9d8] sm:text-base">
                I am a BS Software Engineering graduate with a strong interest in web development
                and building practical applications. My academic background and internship experience
                have helped me develop a solid foundation in frontend development, responsive interfaces,
                application functionality, and real-world development workflows.
              </p>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#bdc9d8] sm:text-base">
                Through hands-on development tasks and project-based learning, I have worked with
                React.js, MERN stack technologies, Flutter, and modern development tools. I am an
                entry-level developer eager to contribute to development teams, learn modern
                technologies, and continue growing professionally.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className={`flex items-center gap-3 rounded-xl border ${borderColor} bg-[#09111f73] p-3.5`}>
                  <i className="fa-solid fa-graduation-cap grid size-[38px] shrink-0 place-items-center rounded-[9px] bg-[#72a8ff1a] text-[#9bc2ff]"></i>
                  <span className="flex flex-col gap-1 text-[13px]"><b>BS Software Engineering</b><small className="text-[11px] text-[#aab7c8]">Academic foundation</small></span>
                </div>
                <div className={`flex items-center gap-3 rounded-xl border ${borderColor} bg-[#09111f73] p-3.5`}>
                  <i className="fa-solid fa-code grid size-[38px] shrink-0 place-items-center rounded-[9px] bg-[#72a8ff1a] text-[#9bc2ff]"></i>
                  <span className="flex flex-col gap-1 text-[13px]"><b>Web Development</b><small className="text-[11px] text-[#aab7c8]">Modern application development</small></span>
                </div>
              </div>
            </div>
            <aside className={`flex min-h-[280px] flex-col justify-between rounded-[18px] border ${borderColor} bg-[#17243a] p-6 sm:p-[34px]`} aria-label="Professional focus">
              <i className="fa-solid fa-quote-left text-[28px] text-[#72a8ff]"></i>
              <p className="my-7 text-xl leading-[1.55] font-bold text-[#dae4f1]">Focused on learning, practical implementation, and becoming a dependable part of a development team.</p>
              <div className="h-[3px] w-[70px] rounded-full bg-[#72a8ff]"></div>
            </aside>
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 bg-[#09111f] px-4 py-[66px] sm:px-6 sm:py-[100px]" id="skills">
        <div className="mx-auto w-full max-w-[1180px]">
          <SectionHeading eyebrow="Technical Skills" title="Tools and technologies I work with" />
          <div className="grid gap-[18px] md:grid-cols-2">
            <SkillGroup icon="fa-solid fa-window-maximize" title="Frontend Development" skills={frontendSkills} />
            <SkillGroup icon="fa-solid fa-server" title="Backend & Database" skills={backendSkills} />
            <SkillGroup icon="fa-solid fa-mobile-screen" title="App Development" skills={appSkills} />
            <SkillGroup icon="fa-solid fa-code-branch" title="Development Tools" skills={toolSkills} />
          </div>
        </div>
      </section>

      <section className={`scroll-mt-20 border-y ${borderColor} bg-[#0c1625] px-4 py-[66px] sm:px-6 sm:py-[100px]`} id="experience">
        <div className="mx-auto w-full max-w-[1180px]">
          <SectionHeading eyebrow="Internship Experience" title="Practical experience in real development environments" />
          <div className="relative grid gap-[18px] before:absolute before:top-[26px] before:bottom-[26px] before:left-[17px] before:w-px before:bg-[#9bc2ff38] sm:before:left-[21px]">
            <article className="relative grid grid-cols-[36px_1fr] gap-2.5 sm:grid-cols-[44px_1fr] sm:gap-[18px]">
              <div className={`z-10 grid size-9 place-items-center rounded-full border ${borderColor} bg-[#0c1625] sm:size-11`}><span className="grid size-6 place-items-center rounded-full bg-[#9bc2ff] text-xs font-black text-[#09111f] sm:size-7">1</span></div>
              <ExperienceCard company="TechXen Solution" role="Web & App Developer Intern" duration="2 Months" items={[
                'Assisted in developing and improving web and mobile application interfaces.',
                'Worked on practical development tasks, strengthening frontend and application-building skills.',
                'Implemented responsive layouts and created user-friendly interfaces.',
                'Improved problem-solving and debugging abilities through assigned development tasks.',
              ]} />
            </article>
            <article className="relative grid grid-cols-[36px_1fr] gap-2.5 sm:grid-cols-[44px_1fr] sm:gap-[18px]">
              <div className={`z-10 grid size-9 place-items-center rounded-full border ${borderColor} bg-[#0c1625] sm:size-11`}><span className="grid size-6 place-items-center rounded-full bg-[#9bc2ff] text-xs font-black text-[#09111f] sm:size-7">2</span></div>
              <ExperienceCard company="United Insurance Agency" role="MERN Stack Developer Intern" duration="1 Month" items={[
                'Developed the HS Collection e-commerce website with responsive, user-friendly interfaces.',
                'Worked on frontend development using React.js and connected functionality with backend APIs.',
                'Implemented reusable UI components and responsive layouts.',
                'Completed task-based assignments and gained practical experience with development workflows.',
              ]} />
            </article>
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 bg-[#09111f] px-4 py-[66px] sm:px-6 sm:py-[100px]" id="projects">
        <div className="mx-auto w-full max-w-[1180px]">
          <SectionHeading eyebrow="Featured Projects" title="Selected development work" />
          <div className="grid gap-[22px] lg:grid-cols-2">
            <ProjectCard>
              <div className="relative grid h-[280px] place-items-center overflow-hidden border-b border-[#a8c1e724] bg-[#dbe5f1] sm:h-[330px]">
                <div className="h-[210px] w-[82%] overflow-hidden rounded-xl border border-[#09111f26] bg-white shadow-[0_20px_40px_rgba(38,58,82,0.22)] sm:h-[244px]">
                  <div className="flex h-6 items-center gap-[5px] bg-[#f1f4f8] px-[9px]"><i className="size-1.5 rounded-full bg-[#9eabba]"></i><i className="size-1.5 rounded-full bg-[#9eabba]"></i><i className="size-1.5 rounded-full bg-[#9eabba]"></i></div>
                  <div className="h-[calc(100%-24px)] bg-[#fafafa] text-[#171c24]">
                    <div className="flex h-[38px] items-center gap-1 border-b border-[#edf0f3] px-3.5 text-[11px] font-black tracking-[1px]">HS <b>Collection</b><span className="ml-auto text-[6px] font-semibold tracking-normal text-[#7b8390]">Women · Men · Fragrance</span></div>
                    <div className="grid h-[calc(100%-38px)] grid-cols-2 items-center bg-[#edf1ef] p-[18px]">
                      <div><small className="text-[7px] tracking-[1px] text-[#717c75] uppercase">New Season</small><h4 className="my-2 max-w-[150px] font-serif text-[21px]">Discover Your Style</h4><span className="inline-block bg-[#212824] px-2 py-1.5 text-[7px] text-white">Shop Collection</span></div>
                      <div className="grid h-[135px] place-items-center rounded-t-[70px] rounded-b-lg bg-[#b7c1bb] font-serif text-[26px] text-white/70 shadow-[inset_0_0_35px_rgba(255,255,255,0.28)]">HS</div>
                    </div>
                  </div>
                </div>
                <p className="absolute right-2.5 bottom-2 rounded-md bg-white/80 px-2 py-[5px] text-[9px] font-bold text-[#4e5d70]">Project screenshots will be added here</p>
              </div>
              <div className="p-5 sm:p-7">
                <p className="mb-2 text-[11px] font-black tracking-[1.2px] text-[#72a8ff] uppercase">Fashion & Lifestyle E-commerce</p>
                <h3 className="mb-3 text-[28px] font-bold">HS Collection</h3>
                <p className="text-sm leading-7 text-[#aab7c8]">A fashion and lifestyle e-commerce platform featuring women’s clothing, men’s clothing, fragrances, footwear, and personal care products.</p>
                <ProjectHighlights items={['Responsive e-commerce interface', 'Category-based product navigation', 'Reusable React components', 'Product listing and detail pages', 'API integration']} />
                <ProjectLink href="https://github.com/mhammassiddique07-coder/ecomapp" />
              </div>
            </ProjectCard>

            <ProjectCard>
              <div className="relative grid h-[280px] place-items-center overflow-hidden border-b border-[#a8c1e724] bg-[#111d2f] sm:h-[330px]">
                <div className="relative h-[260px] w-[190px] rounded-[28px] border-[7px] border-[#070d18] bg-[#f4f7fb] p-4 shadow-[0_22px_45px_rgba(0,0,0,0.34)]">
                  <div className="absolute top-[5px] left-1/2 h-[5px] w-12 -translate-x-1/2 rounded-md bg-[#070d18]"></div>
                  <div className="flex h-[42px] items-center justify-between text-[13px] font-black text-[#1b2d46]"><span>HemoHeal</span><i className="fa-solid fa-droplet text-[#ed6b81]"></i></div>
                  <div className="grid h-28 content-center justify-items-center gap-[7px] rounded-[14px] bg-[#dceafa] text-[#244362]"><i className="fa-solid fa-heart-pulse text-[28px] text-[#ed6b81]"></i><p className="text-[10px] font-extrabold">Thalassemia care</p></div>
                  <div className="mt-3 grid grid-cols-[28px_1fr] items-center gap-2 rounded-[10px] bg-white p-2 shadow-md"><span className="grid size-7 place-items-center rounded-full bg-[#668caf] text-[10px] text-white"><i className="fa-solid fa-robot"></i></span><p className="text-[8px] font-bold text-[#516174]">Blood donation assistance</p></div>
                </div>
              </div>
              <div className="p-5 sm:p-7">
                <p className="mb-2 text-[11px] font-black tracking-[1.2px] text-[#72a8ff] uppercase">Thalassemia Care Application</p>
                <h3 className="mb-3 text-[28px] font-bold">HemoHeal</h3>
                <p className="text-sm leading-7 text-[#aab7c8]">A Flutter-based thalassemia care application incorporating AI-powered features to support patients and improve access to relevant healthcare assistance.</p>
                <ProjectHighlights items={['Flutter application development', 'AI-powered blood donation chatbot', 'Predictive functionality', 'Healthcare-focused application design']} />
                <ProjectLink href="https://github.com/mhammassiddique07-coder/FYP" />
              </div>
            </ProjectCard>
          </div>
        </div>
      </section>

      <section className={`scroll-mt-20 border-t ${borderColor} bg-[#0c1625] px-4 py-[66px] sm:px-6 sm:py-[100px]`} id="contact">
        <div className="mx-auto w-full max-w-[1180px]">
          <SectionHeading eyebrow="Contact Me" title="Let’s build something meaningful" description="Have an opportunity, internship, or project in mind? I’d be glad to connect." />
          <div className="grid gap-[22px] lg:grid-cols-[0.85fr_1.15fr]">
            <div className={`grid grid-cols-1 rounded-[18px] border ${borderColor} bg-[#121e31] p-3`}>
              <ContactLink href="mailto:m.hammassiddique07@gmail.com" icon="fa-solid fa-envelope" label="Email" value="m.hammassiddique07@gmail.com" />
              <ContactLink href="https://wa.me/923432648364" icon="fa-brands fa-whatsapp" label="WhatsApp" value="03432648364" external />
              <ContactLink href="https://www.linkedin.com/in/muhammad-hammas-519921317" icon="fa-brands fa-linkedin-in" label="LinkedIn" value="View Profile" external />
              <ContactLink href="https://github.com/mhammassiddique07-coder" icon="fa-brands fa-github" label="GitHub" value="View Repositories" external last />
            </div>

            <form className={`flex flex-col gap-4 rounded-[18px] border ${borderColor} bg-[#121e31] p-5 sm:p-[26px]`} onSubmit={handleSubmit}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelStyle}>Name<input className={inputStyle} type="text" name="name" placeholder="Your name" required /></label>
                <label className={labelStyle}>Email<input className={inputStyle} type="email" name="email" placeholder="your@email.com" required /></label>
              </div>
              <label className={labelStyle}>Subject<input className={inputStyle} type="text" name="subject" placeholder="What would you like to discuss?" required /></label>
              <label className={labelStyle}>Message<textarea className={`${inputStyle} min-h-[130px] resize-y`} name="message" rows="5" placeholder="Write your message..." required></textarea></label>
              <button className={`${buttonPrimary} w-fit border-0`} type="submit">Open Email Application <i className="fa-solid fa-arrow-right"></i></button>
              {formStatus && <p className="text-xs text-[#aab7c8]" role="status">{formStatus}</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

function ExperienceCard({ company, role, duration, items }) {
  return (
    <div className={`rounded-2xl border ${borderColor} bg-[#121e31] p-5 sm:p-7`}>
      <div className="mb-5 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between">
        <div><p className="mb-1.5 text-[13px] font-extrabold tracking-[1.2px] text-[#72a8ff] uppercase">{company}</p><h3 className="text-[19px] font-bold sm:text-[21px]">{role}</h3></div>
        <span className={`w-fit shrink-0 rounded-full border ${borderColor} bg-[#09111f73] px-2.5 py-[7px] text-xs font-bold text-[#cbd7e7]`}>{duration}</span>
      </div>
      <ul className="grid list-none gap-2.5 sm:grid-cols-2 sm:gap-x-6">
        {items.map((item) => <li className="relative pl-4 text-sm leading-[1.65] text-[#aab7c8] before:absolute before:top-[9px] before:left-0 before:size-[5px] before:rounded-full before:bg-[#72a8ff]" key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

function ContactLink({ href, icon, label, value, external = false, last = false }) {
  return (
    <a className={`flex items-center gap-3.5 border-b ${borderColor} px-3 py-4 no-underline last:border-0 ${last ? 'border-b-0' : ''}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <span className="grid size-[42px] shrink-0 place-items-center rounded-[10px] bg-[#72a8ff1a] text-[#9bc2ff]"><i className={icon}></i></span>
      <span className="flex min-w-0 flex-col gap-1"><small className="text-[11px] tracking-[1px] text-[#aab7c8] uppercase">{label}</small><b className="break-all text-sm text-[#dbe5f2]">{value}</b></span>
    </a>
  )
}
