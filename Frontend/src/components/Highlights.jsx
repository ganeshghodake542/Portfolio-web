import React from 'react'
import { Server, Database, Monitor, Brain } from "lucide-react";

const items = [
    { Icon: Monitor, title: "Frontend Development", text: "Building responsive user interfaces using React.js, JavaScript, Tailwind CSS and HTML/CSS." },
    { Icon: Server, title: "Backend Development", text: "Developing REST APIs, authentication and server-side logic using Node.js and Express.js." },
    { Icon: Database, title: "Database Management", text: "Working with MongoDB and Mongoose for data modelling, relationships and CRUD operations." },
    { Icon: Brain, title: "Problem Solving & DSA", text: "Practising data structures, algorithms and logical problem-solving using Java." },
];

const Highlights = () => {
    return (
        <div>
            <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 sm:grid-cols-2 lg:grid-cols-4">
                {items.map(({ Icon, title, text }) => (
                    <div key={title} className="flex gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Icon size={18} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold">{title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default Highlights