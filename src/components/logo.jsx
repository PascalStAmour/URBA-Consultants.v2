const Logo = () => {
  return (
    <div className="flex items-center gap-4">
        <a
            aria-label="URBA+ Consultants, accueil"
            onClick={() => setIsOpen(false)}
            className="flex shrink-0 items-baseline gap-[9px] whitespace-nowrap text-red-700 leading-[0.9] no-underline"
        >
            <span className="text-3xl font-extrabold tracking-[-0.07em]">
                URBA<span className="font-normal">+</span>
            </span>
            <small className="text-[16.5px] font-bold tracking-[0.09em]">
                CONSULTANTS
            </small>
        </a>
    </div>
  )
}

export default Logo