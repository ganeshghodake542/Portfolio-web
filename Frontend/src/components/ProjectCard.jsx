import React from 'react'
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ slug, title, text, tags = [], boxes = [] }) => {
    return (
        <article className="group flex flex-col">
            <div className="flex h-52 flex-wrap content-center justify-center gap-3 rounded-2xl bg-slate-100 px-6 transition group-hover:-translate-y-1">
                {boxes.map((box) => (
                    <span key={box} className="rounded-lg border border-[#e5e5e5] bg-white px-5 py-2 text-xs font-medium text-[#111]">{box}</span>
                ))}
            </div>
            <h3 className="mt-5 font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">{tag}</span>
                    ))}
                </div>
                <Link to={`/projects/${slug}`} aria-label={`Open ${title}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#111]">
                    <ArrowRight size={15} />
                </Link>
            </div>
        </article>
    )
}

export default ProjectCard