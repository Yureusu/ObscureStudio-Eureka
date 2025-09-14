import AdminLight from "../assets/ui/admin-light.png"
import AdminDark from "../assets/ui/admin-dark.png"

type changeTheme = {
    isDark: boolean;
}

function Admin({isDark} : changeTheme) {
    return (
        <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"} ml-auto`}>
            <img title="Admin Login" src={isDark? AdminDark : AdminLight} className="h-[calc(1.8vw+1.2rem)] w-[calc(2.8vw+2.2rem)] cursor-pointer" alt="" />
        </div>
    )
}

export default Admin
