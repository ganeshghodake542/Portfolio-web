import React, { useState } from 'react'
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { projects } from "../data/project";

const Tags = ({ items }) => (
    <div className="flex flex-wrap gap-2">
        {items.map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-200">{tag}</span>
        ))}
    </div>
);

const ProjectDetails = () => {
    const { slug } = useParams();
    const [active, setActive] = useState("");
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return (
            <div className="mx-auto max-w-6xl px-5 py-20">
                Project not found. <Link to="/" className="underline">Go home</Link>
            </div>
        );
    }

    const menu = [...project.sections, { id: "technology", title: "Technology" }, { id: "links", title: "Links" }];
    const current = menu.some((m) => m.id === active) ? active : menu[0].id;

    return (
        <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
            <article className="rounded-3xl bg-[#121820] text-white shadow-xl">
                <div className="grid gap-8 border-b border-white/10 p-6 md:grid-cols-2 md:p-10">
                    <div>
                        <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                            <ArrowLeft size={16} /> Projects
                        </Link>
                        <p className="mb-3 text-xs tracking-[0.15em] text-gray-400">{project.category}</p>
                        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{project.title}</h1>
                        <p className="mt-4 text-gray-300">{project.text}</p>
                        <p className="mb-5 mt-2 text-sm text-gray-400">{project.meta}</p>
                        <Tags items={project.tags} />
                    </div>
                    <div className="flex min-h-56 flex-wrap content-center justify-center                                                                                                                                                                                                                     gap-3 self-start rounded-2xl bg-slate-50 p-6">
                        {project.boxes.map((box) => (
                            <span key={box} className="rounded-lg bg-blue-100 px-5 py-3 text-sm text-blue-800">{box}</span>
                        ))}
                    </div>
                </div>

                <div className="grid gap-8 p-6 md:grid-cols-[200px_minmax(0,1fr)] md:p-10">
                    <nav className="hidden md:block">                                                                       
                        <div className="sticky top-6 flex flex-col gap-1">
                            {menu.map((m) => (
                                <a key={m.id} href={`#${m.id}`} onClick={() => setActive(m.id)}
                                    className={`rounded-lg px-3 py-2 text-sm ${current === m.id ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}>
                                    {m.title}
                                </a>
                            ))}
                        </div>
                    </nav>

                    <div className="space-y-12">
                        {project.sections.map((section, index) => (
                            <section key={section.id} id={section.id} className="scroll-mt-6">
                                <h2 className="mb-4 text-xl font-semibold">{section.title}</h2>
                                {section.body.map((para) => (
                                    <p key={para} className="mb-4 max-w-2xl leading-7 text-gray-300">{para}</p>
                                ))}
                                {index === 0 && project.flow.length > 0 && (
                                    <div className="mt-6 grid gap-3 lg:grid-cols-3">
                                        {project.flow.map((step) => (
                                            <div key={step.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                                <h3 className="text-sm font-semibold">{step.name}</h3>
                                                <p className="mt-2 text-xs leading-5 text-gray-400">{step.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>
                        ))}
                        <section id="technology" className="scroll-mt-6">
                            <h2 className="mb-4 text-xl font-semibold">Technology</h2>
                            <Tags items={project.tags} />
                        </section>
                        <section id="links" className="scroll-mt-6">
                            <h2 className="mb-4 text-xl font-semibold">Links</h2>
                            <a href={project.source} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">Source</a>
                        </section>
                    </div>
                </div>
            </article>
        </div>
    )
}

export default ProjectDetails
