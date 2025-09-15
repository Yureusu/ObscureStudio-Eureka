
type changeTheme = {
    isDark: boolean;
}

function LandingAnimation({isDark} : changeTheme) {
  return (
    <div className={`${isDark? "text-[var(--bg-color)] bg-[var(--text-color)]" : "text-[var(--text-color)] bg-[var(--bg-color)]"}
        scroll-smooth h-screen w-full flex flex-col items-start justify-center gap-[calc(0.6vw+0.4rem)] flex-wrap cursor-crosshair`}>
        <section className="px-[calc(1.2vw+0.8rem)] flex flex-row items-center justify-start gap-[calc(0.4vw+0.2rem)] text-[calc(2.2vw+1.8rem)] font-bold w-full">
          <p className={`animate-[fade-in_0.3s_ease-in-out_0.3s_both]`}>F</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_0.6s_both]`}>i</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_0.9s_both]`}>n</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_1.2s_both] `}>d</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_1.5s_both] ml-auto`}>&</p>
        </section>
        <section className="px-[calc(1.2vw+0.8rem)] flex flex-row items-center justify-start gap-[calc(0.4vw+0.2rem)] text-[calc(2.2vw+1.8rem)] font-bold">
          <p className={`animate-[fade-in_0.3s_ease-in-out_1.8s_both]`}>R</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_2.1s_both]`}>e</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_2.4s_both]`}>c</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_2.7s_both] `}>o</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_3s_both]`}>v</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_3.3s_both]`}>e</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_3.6s_both]`}>r</p>
        </section>

        <div className="px-[calc(1.2vw+0.8rem)] flex flex-row items-center justify-start gap-[calc(1.2vw+0.8rem)] text-[calc(2.2vw+1.8rem)] font-bold w-full">
          <section className="flex flex-row items-center justify-start gap-[calc(0.4vw+0.2rem)]">
          <p className={`animate-[fade-in_0.3s_ease-in-out_3.9s_both]`}>W</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_4.2s_both]`}>i</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_4.5s_both]`}>t</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_4.8s_both] `}>h</p>
        </section>
        <section className="px-[calc(1.2vw+0.8rem)] flex flex-row items-center justify-start gap-[calc(0.4vw+0.2rem)] ml-auto">
          <p className={`animate-[fade-in_0.3s_ease-in-out_5.1s_both]`}>E</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_5.4s_both]`}>a</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_5.7s_both]`}>s</p>
          <p className={`animate-[fade-in_0.3s_ease-in-out_6s_both]`}>e</p>
        </section>
        </div>

        <section className="px-[calc(1.2vw+0.8rem)] flex flex-row items-start justify-center gap-[calc(0.4vw+0.2rem)] m-[calc(2.4vw+1.6rem)] w-full">
           <p className={`animate-[fade-in_1s_ease-in-out_6.3s_both] text-[calc(0.6vw+0.4rem)] font-normal`}>[Experience effortless recovery with our dedicated lost & found service.]</p>
        </section>
    </div>
  )
}

export default LandingAnimation

