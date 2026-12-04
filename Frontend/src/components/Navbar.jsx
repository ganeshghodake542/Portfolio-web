import React from 'react'
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = ["Home", "About", "Projects", "Experience"];

const Navbar = () => {

    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(false);

    const handleClick = (link) => {
        setActive(true);
        setOpen(false);
    }

    return (
        <div>
            <header className='sticky top-0 z-10 '>
                <nav className='relative mx-auto flex max-6xl items-center justify-between md:justify-around px-5 py-4 '>
                    <a href="/" onClick={() => handleClick("Home")} className='flex items-center gap-3 font-semibold'>
                        <span className="grid size-10 place-items-center rounded-xl bg-text text-bg">G</span>
                        Ganesh Ghodake
                    </a>

                    <ul className={`${open ? "flex" : "hidden"}  absolute  inset-x-0 top-full flex-col gap-5 bg-bg p-5 md:static md:flex md:flex-row md:gap-8 md:p-0 `} >
                        {links.map((link) => (
                            <li key={link}>
                                <a href={`#${link.toLowerCase()}`}
                                 onClick={() => handleClick(link)}
                                 className={`border-b pb-1.5 transition-colors hover:text-text ${
                                    active == link ? "border-text text-text" : "border-transparent text-muted"
                                 } `}>
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className='flex items-center gap-3'>
                        <a href="#contact" className='rounded-full border border-muted/30 px-5 py-2.5'>Contact</a>
                        <button 
                        onClick={()=> setOpen(!open)}
                        className='cursor-pointer md:hidden'
                        >
                            {open ? <X size={22}/> : <Menu size={22}/>}
                        </button>
                    </div>
                </nav>

            </header>
        </div>
    )
}

export default Navbar
