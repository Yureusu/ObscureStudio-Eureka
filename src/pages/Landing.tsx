import Header from "../components/Header"
import { useState } from "react";


function Landing() {

    const [isDark, setIsDark] = useState(false);

    return (
        <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"} p-2 h-[100vh] w-full flex-col items-center justify-start`}>
            <Header isDark={isDark} setIsDark={setIsDark} />
            <p className="p-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis molestias sint sequi nisi numquam cupiditate dolorum hic eum odit dolor suscipit, debitis, veniam totam assumenda, eaque accusamus aliquid commodi dolore.
            </p>
       </div>
    )
}

export default Landing
