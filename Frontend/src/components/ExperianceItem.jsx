import React from 'react'

const ExperianceItem = ({ company, role, period, place, text }) => {
    return (
        <li className="group relative flex gap-4 pb-10 pl-6 last:pb-0">
            <span className="absolute left-0 top-4 h-2.5 w-2.5 rounded-full bg-blue-600" />
            <span className="absolute -bottom-3 left-1 top-8 w-px bg-gray-200 group-last:hidden" />
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e5e5e5] font-bold">{company[0]}</div>
            <div className="flex-1">
                <div className="flex flex-col justify-between gap-1 text-sm sm:flex-row">
                    <div>
                        <h3 className="font-semibold">{company}</h3>
                        <p className="text-gray-500">{role}</p>
                    </div>
                    <div className="text-gray-500 sm:text-right">
                        <p>{period}</p>
                        <p>{place}</p>
                    </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">{text}</p>
            </div>
        </li>
    )
}

export default ExperianceItem