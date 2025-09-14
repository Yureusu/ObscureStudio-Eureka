import SeekLight from "../assets/ui/seek-light.png"
import SeekDark from "../assets/ui/seek-dark.png"

type changeTheme = {
    isDark: boolean;
}

function Seek({isDark} : changeTheme) {
    return (
        <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"} ml-auto`}>
            <img title="Find Lost Items" src={isDark? SeekDark : SeekLight} className="h-[calc(1.8vw+1.2rem)] w-[calc(3vw+2.4rem)] cursor-pointer" alt="" />
        </div>
    )
}

export default Seek
