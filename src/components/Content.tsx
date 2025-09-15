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
        <div className="snap-start h-full w-screen">
          <iframe className="w-full h-screen"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12080.73732861526!2d-74.0059418!3d40.7127847!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMDA2JzEwLjAiTiA3NMKwMjUnMzcuNyJX!5e0!3m2!1sen!2sus!4v1648482801994!5m2!1sen!2sus">
          </iframe>
        </div>
    </div>
  )
}

export default Content
