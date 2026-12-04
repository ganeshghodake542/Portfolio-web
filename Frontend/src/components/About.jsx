import React from 'react'
import portfolioimg from "../assets/portfolioimg.png";

const stats = [
    { value: "3+", label: "Projects built" },
    { value: "MERN", label: "Core stack" },
    { value: "∞", label: "Still learning" },
];

const About = () => {
    return (
        <div>
            <section id="about" className="mx-auto max-w-6xl px-5 pb-8">
                <div className="grid items-center gap-10 rounded-[30px] bg-slate-900 bg-cover bg-center p-8 text-white md:grid-cols-2 md:p-12"
                    style={{ backgroundImage: `linear-gradient(rgba(15,23,42,.85), rgba(15,23,42,.75)), url(${portfolioimg})` }}>
                    <div>
                        <p className="mb-3 text-[13px] tracking-[0.15em] text-gray-300">ABOUT ME</p>
                        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Developer focused<br />on real-world impact.</h2>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-300">I like turning real problems into working products, from the database to the interface.</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <p className="text-3xl font-bold md:text-4xl">{stat.value}</p>
                                <p className="mt-2 text-xs text-gray-300">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About