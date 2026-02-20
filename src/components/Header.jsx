import { CiDark, CiLight, CiGlobe } from "react-icons/ci";

export default function Header({theme, setTheme}) {
    return (
        <nav className='w-[95%] flex items-center justify-between mt-2 px-4 py-2 border  rounded-md shadow-md'>
            <h1 className='font-mono font-bold text-2xl'>
                <span className="text-cyan-400 text-shadow-2xs text-shadow-black">Curren</span>
                <span>Sync</span>
            </h1>
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className={`w-10 h-7 flex items-center justify-center rounded-md border-blue-500 hover:border-2 ${theme === "light" ? 'bg-gray-800 text-white' : 'bg-amber-500 text-black'}`}>
                {theme === "light" ? <CiDark size={19} /> : <CiLight size={19} />}
            </button>
        </nav>
    );
}
