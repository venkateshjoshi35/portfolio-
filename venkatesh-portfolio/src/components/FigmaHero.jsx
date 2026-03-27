const heroNavItems = [
  { label: 'Home', href: '#hero', icon: HomeIcon },
  { label: 'About', href: '#overview', icon: PersonIcon },
  { label: 'Work', href: '#ui-design', icon: WorkIcon },
  { label: 'Contact', href: '#conclusion', icon: CallIcon },
]

export function FigmaHero() {
  return (
    <section
      id="hero"
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#cdb4db]"
    >
      <div className="w-full lg:relative lg:h-[619px]">
        <div className="bg-[#cdb4db] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[560px]" />

        <div className="relative bg-[#cdb4db] pb-0 pt-4 lg:hidden">
          <div className="flex flex-col gap-4">
            <div className="inline-flex h-[52px] items-center rounded-r-[10px] bg-[#560b83] px-8 text-[20px] text-white">
              Portfolio
            </div>

            <nav className="ml-auto w-[min(88vw,420px)] rounded-bl-[18px] rounded-tl-[18px] bg-[#560b83] px-5 py-3 text-white">
              <ul className="flex flex-wrap items-center justify-center gap-4 text-sm">
                {heroNavItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-2 text-white/95 transition hover:text-white"
                      >
                        <Icon />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-12 grid gap-10">
            <div className="overflow-hidden px-5 text-[#470576] sm:px-8 md:px-10">
              <h1 className="flex flex-nowrap items-start gap-x-2 whitespace-nowrap leading-none sm:gap-x-3">
                <span className="inline-block pt-[6px] text-[clamp(1.35rem,3.7vw,2.5rem)]">
                  Hi, I am
                </span>
                <span
                  className="inline-block text-[clamp(1.65rem,4.25vw,3rem)] font-bold"
                  style={{ fontFamily: 'Piazzolla, serif' }}
                >
                  VENKATESH J JOSHI
                </span>
              </h1>

              <p className="mt-7 text-[26px] leading-[1.1] sm:text-[32px]">
                UI/UX &amp; VISUAL DESIGNER
              </p>

              <p className="mt-7 max-w-[556px] text-[18px] leading-[1.5] sm:text-[20px]">
                Designing intuitive and impactful user experiences with a focus
                on simplicity and function
              </p>
            </div>

            <div className="relative h-[300px]">
              <div className="absolute bottom-0 left-0 h-[48px] w-[52%] bg-[#e7ecef]" />
              <div className="absolute bottom-0 right-0 h-[84px] w-[88%] rounded-l-[10px] bg-[#560b83]" />

              <img
                src="/figma-hero-cubes.png"
                alt="Decorative UI UX cubes"
                className="absolute bottom-[42px] left-[10%] w-[98px]"
              />

              <div className="absolute bottom-[46px] right-[8%] h-[176px] w-[176px] overflow-hidden rounded-full sm:h-[210px] sm:w-[210px]">
                <img
                  src="/figma-hero-profile.png"
                  alt="Venkatesh portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden h-[619px] lg:block">
          <div className="absolute left-0 top-[17px] inline-flex h-[63px] w-[198px] items-center rounded-br-[10px] rounded-tr-[10px] bg-[#560b83] pl-[50px] text-[24px] leading-none text-white">
            Portfolio
          </div>

          <nav className="absolute left-[783px] right-0 top-[17px] h-[86px] rounded-bl-[10px] rounded-tl-[10px] bg-[#560b83] text-white">
            <ul className="absolute left-[93px] top-[31px] flex items-center gap-[35px] text-[20px] leading-none">
              {heroNavItems.map((item) => {
                const Icon = item.icon

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-[5px] text-white/95 transition hover:text-white"
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="absolute left-[100px] top-[213px] h-[226px] w-[659px] text-[#470576]">
            <div className="flex items-start whitespace-nowrap">
              <p className="mt-[14px] h-[40px] whitespace-nowrap text-[40px] font-normal leading-[40px]">
                Hi, I am
              </p>
              <p
                className="ml-[18px] h-[67px] w-[498px] whitespace-nowrap text-[48px] font-bold leading-[67px]"
                style={{ fontFamily: 'Piazzolla, serif' }}
              >
                VENKATESH J JOSHI
              </p>
            </div>
            <p className="mt-[30px] text-[36px] font-normal leading-[40px]">
              UI/UX &amp; VISUAL DESIGNER
            </p>
            <p className="mt-[30px] h-[59px] w-[556px] text-[20px] font-normal leading-[30px]">
              Designing intuitive and impactful user experiences with a focus on
              simplicity and function
            </p>
          </div>

          <div className="absolute left-[783px] right-0 top-[247px] h-[372px]">
            <div className="absolute bottom-0 left-0 h-[118px] w-full rounded-bl-[10px] rounded-tl-[10px] bg-[#560b83]" />

            <img
              src="/figma-hero-cubes.png"
              alt="Decorative UI UX cubes"
              className="absolute left-[8px] top-[122px] w-[205px]"
            />

            <div className="absolute left-[262px] top-0 h-[298px] w-[298px] overflow-hidden rounded-full">
              <img
                src="/figma-hero-profile.png"
                alt="Venkatesh portrait"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-[59px] w-[783px] bg-[#e7ecef]" />
        </div>

        <div className="h-[48px] bg-[#e7ecef] lg:hidden" />
      </div>
    </section>
  )
}

function HomeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 fill-current"
      viewBox="0 0 24 24"
    >
      <path d="M12 3.3 4 9.7v10h5.6v-5.8h4.8v5.8H20v-10l-8-6.4Z" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 fill-current"
      viewBox="0 0 24 24"
    >
      <path d="M12 12.4a4.2 4.2 0 1 0-4.2-4.2 4.2 4.2 0 0 0 4.2 4.2Zm0 2.1c-4.2 0-7.6 2.2-7.6 4.9v1.3h15.2v-1.3c0-2.7-3.4-4.9-7.6-4.9Z" />
    </svg>
  )
}

function WorkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 fill-current"
      viewBox="0 0 24 24"
    >
      <path d="M7.4 3.8h9.2v2H20a2 2 0 0 1 2 2v10.4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7.8a2 2 0 0 1 2-2h3.4Zm1.8 2h5.6v-1H9.2Zm10.8 6H4v6.4h16Zm0-2V7.8H4v2Z" />
    </svg>
  )
}

function CallIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 fill-current"
      viewBox="0 0 24 24"
    >
      <path d="M6.6 10.6a15.7 15.7 0 0 0 6.8 6.8l2.3-2.3a1 1 0 0 1 1-.2c1 .3 2.1.5 3.2.5a1 1 0 0 1 1 1v3.7a1 1 0 0 1-1 1C10.8 21.1 2.9 13.2 2.9 3.9a1 1 0 0 1 1-1H7.6a1 1 0 0 1 1 1c0 1.1.2 2.2.5 3.2a1 1 0 0 1-.2 1Z" />
    </svg>
  )
}
