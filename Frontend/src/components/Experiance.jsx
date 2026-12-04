import React from 'react'
import ExperianceItem from "./ExperianceItem";

const journey = [
    { company: "KJ College of Engineering", role: "ECE (Advanced Communication Technology)", period: "2024 – 2028", place: "Pune, India", text: "College projects and relevant coursework." },
];

const Experiance = () => {
    return (
        <div>
            <section id="experience" className="mx-auto max-w-6xl px-5 pb-8">
                <div className="rounded-[30px] border border-[#e5e5e5] bg-white p-6 text-[#111] md:p-8">
                    <p className="mb-3 text-[13px] tracking-[0.15em] text-gray-500">EXPERIENCE</p>
                    <h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">My journey</h2>
                    <ol>
                        {journey.map((item) => (
                            <ExperianceItem key={item.company} {...item} />
                        ))}
                    </ol>
                </div>
            </section>
        </div>
    )
}

export default Experiance