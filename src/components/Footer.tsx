import obscureLight from "../assets/ui/obscure-light.png"
import obscureDark from "../assets/ui/obscure-dark.png"

type changeTheme = {
    isDark: boolean;
}

function Footer({isDark} : changeTheme) {
    return (
        <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)] border-t-2 border-[var(--bg-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)] border-t-2 border-[#CFD8DC]"}
            flex flex-row items-end justify-start p-2 h-auto w-full flex-wrap`}>
            <img src={isDark? obscureDark : obscureLight} alt="" className="h-[calc(4vw+3rem)] w-[calc(7vw+6rem)] cursor-pointer"/>
            <section className="flex flex-row items-center justify-start ml-auto
                gap-[calc(1.2vw+0.8rem)] text-[calc(0.6vw+0.4rem)] flex-wrap mt-[calc(1.2vw+0.8rem)]">
                <p className="cursor-pointer">© 2025 eureka, obscure studio</p>
                <p className="cursor-pointer">terms of service</p>
                <p className="cursor-pointer">all rights reserved</p>
            </section>
        </div>
    )
}

export default Footer
