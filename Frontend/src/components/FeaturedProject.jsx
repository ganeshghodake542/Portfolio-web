import React from 'react'
import ProjectCard from "./ProjectCard";
import { projects } from "../data/project";

const FeaturedProjects = () => {
    return (
        <section id="projects" className="mx-auto max-w-6xl px-5 pb-16">
            <p className="mb-3 text-[13px] tracking-[0.15em] text-muted">FEATURED PROJECTS</p>
            <h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">Some things I've built</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} {...project} />
                ))}
            </div>
        </section>
    )
}

export default FeaturedProjects