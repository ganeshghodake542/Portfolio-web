import React from 'react'
import { Download } from "lucide-react";
import resume from "../assets/Resume.pdf"


const Contact = () => {
    return (
        <div>
            <section id="contact" className="border-t border-[#e5e5e5]">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-14 md:flex-row md:items-end">
                    <div className="max-w-lg">
                        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Have an interesting problem? Let's talk.</h2>
                        <p className="mt-4 text-muted">Reach out about internships, collaboration, or a technical problem.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="mailto:ganeshghodke542@gmail.com" className="rounded-full bg-text px-6 py-4 font-medium text-bg">Get in touch</a>
                        <a href={resume} download className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-6 py-4 font-medium text-[#111]">
                            Download resume <Download size={18} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact