import Header from "../components/Header"
import { useState } from "react";
import Content from "../components/Content";
import Footer from "../components/Footer";

function Landing() {

    const [isDark, setIsDark] = useState(false);

    return (
        <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"} 
            p-2 h-auto w-full flex flex-col items-center justify-center`}>
            <Header isDark={isDark} setIsDark={setIsDark} />
            <Content isDark={isDark} />
            <Footer isDark={isDark} />
       </div>
    )
}

export default Landing
