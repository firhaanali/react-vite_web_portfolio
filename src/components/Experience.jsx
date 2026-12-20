const experienceData = [
    {
        id: 1,
        role: "Technology Assurance & Data Analytics",
        company: "CIMB Niaga",
        period: "Dec 2025 - Present",
        location: "Tangerang, Indonesia",
        type: "Full-time",
        icon: "bx-buildings",
        color: "bg-blue-500",
        points: [],
    },
    {
        id: 3,
        role: "Apple Foundation Program",
        company: "Apple",
        period: "Nov 2025",
        location: "Indonesia",
        type: "Program",
        icon: "bxl-apple",
        color: "bg-gray-700",
        points: [],
    },
    {
        id: 2,
        role: "Data Analyst",
        company: "D'Busana",
        period: "Jan 2024 - May 2025",
        location: "Sidoarjo, Indonesia",
        type: "E-commerce",
        icon: "bx-line-chart",
        color: "bg-purple-500",
        points: [
            "Analyzed sales data for a fashion brand selling on TikTok Shop",
            "Optimized TikTok Shop advertising",
            "Built sales dashboards",
            "Final project: sales forecasting with XGBoost and Bayesian optimization on the company's data",
        ],
    },
];

const Experience = () => (
    <section className="py-20 bg-gray-50 dark:bg-gray-800 overflow-hidden" id="experience">
        <div className="container">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12" data-aos="fade-up">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                        Work <span className="text-blue-600 dark:text-blue-400">Experience</span>
                    </h2>
                </div>

                <ol className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-4 space-y-8">
                    {experienceData.map((item) => (
                        <li key={item.id} className="ml-8" data-aos="fade-up">
                            <span className={`absolute -left-[21px] flex h-10 w-10 items-center justify-center rounded-full ${item.color} text-white shadow-lg`}>
                                <i className={`bx ${item.icon} text-xl`}></i>
                            </span>
                            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.role}</h3>
                                        <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{item.company}</p>
                                    </div>
                                    <span className="px-3 py-1 bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold">
                                        {item.type}
                                    </span>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                    <span className="flex items-center"><i className="bx bx-calendar mr-1"></i>{item.period}</span>
                                    <span className="flex items-center"><i className="bx bx-map mr-1"></i>{item.location}</span>
                                </div>
                                {item.points.length > 0 && (
                                    <ul className="mt-4 space-y-1.5">
                                        {item.points.map((p) => (
                                            <li key={p} className="flex items-start text-gray-600 dark:text-gray-400">
                                                <i className="bx bx-check text-blue-500 mr-2 mt-1 flex-shrink-0"></i>
                                                <span>{p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    </section>
);

export default Experience;
