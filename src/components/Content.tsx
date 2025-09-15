import LandingAnimation from "../style/LandingAnimation"

type changeTheme = {
    isDark: boolean;
}

function Content({isDark} : changeTheme) {

  return (
    <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"} h-screen w-full
        flex flex-col items-center justify-start overflow-y-scroll snap-y snap-mandatory scroll-smooth
        [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden `}>
        <div className="snap-start h-full w-full">
          <LandingAnimation isDark={isDark}/>
        </div>
        <div className="snap-start h-full w-full">
          <LandingAnimation isDark={isDark}/>
        </div>
    </div>
  )
}

export default Content
