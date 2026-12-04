import { ArrowRight, Download } from "lucide-react";

import resume from "../assets/Resume.pdf"


const hero = () => {
    return (
        <div>
            <section className="mx-auto grid max-w-6xl item-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.3fr_1fr] md:gap-16 md:pt-16 ">
                <div>
                    <p className="mb-5 text-[13px] tracking-[0.15em] text-muted ">FULL-STACK DEVELOPER</p>
                    <h1 className="mb-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[64px]">
                        Building
                        <br />
                        scalable web apps
                        <br />
                        <span className="text-muted">and useful products.</span>
                    </h1>

                    <p className="mb-8 max-w-md text-lg leading-8 text-muted">
                        I'm a full-stack developer working with the MERN stack. I enjoy
                        solving real problems and turning ideas into useful products.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-text bg-text px-6 py-4 font-medium text-bg transition-opacity hover:opacity-85">
                            View my work <ArrowRight size={18} />
                        </a>
                        <a href={resume} className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5]  bg-white px-6 py-4 font-medium text-[#111] transition-all transition-opacity hover:opacity-85 ">
                            {/* {window.innerWidth < 768 ? "Resume" : "Download resume"} <Download size={18} /> */}
                            <span className="inline-flex items-center gap-2 md:hidden">Resume <Download size={18}/> </span>
                            <span className="hidden md:inline-flex items-center gap-2">Download resume <Download size={18}/></span>
                        </a>
                    </div>
                </div>
                <div>
                    <div className="max-w-[1100px] w-full  md:flex flex-row items-start gap-8 md:gap-10">

                        {/* Image */}
                        <div className="h-full md:w-full md:w-[65%]">
                            <img
                                src="https://images.openai.com/static-rsc-4/PnCi1lmq1bKQcLoGdIP_wh1pe_24uP3jSno_XZ8qLe0u2yXbPop6lHqbIsRekdTjy-CjiKO4RG9AtizZeikgb5d5-khuyVqRHOt3tqFXtKqk2Db_XmnX-lBsV-dPpDCQg_xaLSKVRBGOjBLPWMueddCfE3K69hlvp-0TAe3ULLXwHNkl09867baxG2FQ1JEW?purpose=fullsize"
                                alt="Person watching a mountain lake at sunset"
                                className="w-full md:mt-15 md:aspect-square md:object-cover rounded-[30px]"
                            />
                        </div>


                        <div className="w-full hidden md:flex-1 md:flex flex-col items-end pt-2 md:pt-2">
                            <p className="font-['Caveat',cursive] text-[#55545b] text-2xl md:text-[26px] leading-[1.25] text-right">
                                curious about
                                <br />
                                systems, people
                                <br />
                                and ideas
                            </p>

                            {/* Hand-drawn arrow */}
                            <svg
                                width="55"
                                height="85"
                                viewBox="0 0 55 85"
                                fill="none"
                                className="mt-3 mr-1"
                            >
                                <path
                                    d="M35 3 C48 28 39 52 12 65"
                                    stroke="#55545b"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M12 65 L29 59 M12 65 L8 48"
                                    stroke="#55545b"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}

export default hero
