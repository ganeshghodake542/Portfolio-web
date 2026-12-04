import React from 'react'
import resume from "../assets/Resume.pdf"

const Footer = () => {
    return (
        <footer className="border-t border-[#e5e5e5]">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-10 text-sm text-muted sm:flex-row">
                <p>© {new Date().getFullYear()} Your Name. Open to opportunities.</p>
                <div className="flex gap-5">
                    <a href="https://github.com/ganeshghodake542">GitHub</a>
                    <a href="https://www.linkedin.com/in/ganesh-ghodake-9972b3341/">LinkedIn</a>
                    <a href={resume}>Resume</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer