import LogoLight from "../assets/ui/logo-light.png"
import LogoDark from "../assets/ui/logo-dark.png"
import TitleLight from "../assets/ui/eureka-light.png"
import TitleDark from "../assets/ui/eureka-dark.png"
import ThemeButton from "./ThemeButton"
import Seek from "./Seek"
import Admin from "./Admin"

type changeTheme = {
    isDark: boolean;
    setIsDark: React.Dispatch<React.SetStateAction<boolean>>
}

function Header({isDark, setIsDark} : changeTheme) {
  return (
    <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)] border-b-1 border-[var(--bg-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)] border-b-1 border-[#CFD8DC]"} 
      z-2 sticky top-0 h-auto w-full flex flex-row items-center justify-start p-2 border-b-2 border-[#CFD8DC]`}>
      <img title="Eureka" src={isDark?  LogoDark : LogoLight} alt="" className="h-[calc(2vw+1.6rem)] w-[calc(2vw+1.6rem)] cursor-pointer" />
      <img title="Eureka" src={isDark? TitleDark : TitleLight} alt="" className="h-[calc(2.4vw+2rem)] w-[calc(5vw+3.6rem)] cursor-pointer" />
      <div className="flex flex-row items-center justify-center gap-[calc(2vw+1rem)] ml-auto">
        <Seek isDark={isDark} />
        <Admin isDark={isDark} />
        <ThemeButton isDark={isDark} setIsDark={setIsDark}/>
      </div>
    </div> 
  )
}

export default Header
