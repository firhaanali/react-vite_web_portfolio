export const links = {
    linkedin: "https://www.linkedin.com/in/firhanalisofi/",
    github: "https://github.com/firhaanali",
    email: "mailto:firhanalisofi58@gmail.com",
    emailText: "firhanalisofi58@gmail.com",
    whatsapp: "https://wa.me/6282132296483",
};

export const experience = [
    {
        role: "Technology Assurance & Data Analytics",
        org: "CIMB Niaga",
        period: "Dec 2025 – present",
        place: "Tangerang",
        points: [],
    },
    {
        role: "Apple Foundation Program",
        org: "Apple",
        period: "Nov 2025",
        place: "Indonesia",
        points: [],
    },
    {
        role: "Data Analyst",
        org: "D'Busana",
        period: "Jan 2024 – May 2025",
        place: "Sidoarjo",
        points: [
            "Analyzed sales data for a fashion brand selling on TikTok Shop",
            "Optimized TikTok Shop advertising",
            "Built sales dashboards",
            "Final project: sales forecasting with XGBoost and Bayesian optimization on the company's data",
        ],
    },
];

export const education = {
    degree: "Bachelor of Computer Science, Informatics",
    school: "Universitas Pembangunan Nasional \"Veteran\" Jawa Timur",
    period: "2021 – 2025",
    place: "Surabaya",
    gpa: "3.85 / 4.00",
    summary: "Focused on data analysis, machine learning and Python and SQL development. Final project: an XGBoost model with hyperparameter optimization to forecast sales at D'Busana.",
    courses: ["Data Mining", "Machine Learning", "Database Systems", "Artificial Intelligence", "Big Data Analytics"],
    programs: [
        {
            name: "Bangkit Academy, Mobile Development",
            org: "Google, Tokopedia, Gojek and Traveloka · Kampus Merdeka",
            when: "Semester 5 · 2023 – 2024",
            detail: "24-week program in Android development with Kotlin, Jetpack Compose and Firebase. Capstone: a real-time road damage detection app.",
        },
        {
            name: "IBM SkillsBuild for AI & Cybersecurity",
            org: "IBM and Skilvul · Kampus Merdeka",
            when: "Semester 6 · 2024",
            detail: "Fundamentals of artificial intelligence and cybersecurity, with practical modules and a project-based final exam.",
        },
    ],
    school2: { name: "SMA Negeri 1 Waru", detail: "Mathematics and Natural Sciences", period: "2018 – 2021", place: "Sidoarjo" },
    certifications: [{ name: "Google Data Analytics Professional Certificate", issuer: "Coursera", year: "2025" }],
};

export const skills = [
    { group: "Data analysis", items: ["Python", "SQL", "Excel", "Power BI", "Pandas", "Matplotlib"] },
    { group: "Machine learning", items: ["XGBoost", "LightGBM", "CatBoost", "Random Forest", "Optuna", "Bayesian optimization"] },
    { group: "Engineering", items: ["FastAPI", "PostgreSQL", "React", "Next.js", "Laravel", "PHP", "MySQL", "REST APIs"] },
    { group: "Marketplace & marketing", items: ["TikTok Ads Manager", "GMV Max", "Shopee campaigns", "Google Analytics", "Meta Business Suite", "Canva", "Email marketing"] },
];

export const featured = [
    {
        title: "Marketplace Sales Analytics",
        repo: "https://github.com/firhaanali/marketplace-sales-analytics",
        problem: "A fashion seller on TikTok Shop, Shopee and Lazada had no single view of real profit, stock and promotions.",
        built: [
            "Order and settlement ETL from three marketplace APIs, with Excel exports as a fallback",
            "Profit anchored to the settlement that reaches the bank, with dated cost of goods",
            "Warehouse stock ledger mirrored to every channel, and price writes guarded by break-even",
        ],
        facts: [["Marketplaces", "3"], ["Tests in CI", "767"], ["Runs on", "Railway · Vercel · Supabase"]],
        stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    },
    {
        title: "Comparative Forecasting Models",
        repo: "https://github.com/firhaanali/comparative-forecasting-models",
        problem: "Which tree ensemble, and which tuning method, forecasts sales best on the same data?",
        built: [
            "Random Forest, XGBoost, LightGBM and CatBoost on one dataset and code structure",
            "Each tuned with Grid Search, Random Search, Bayesian optimization and Optuna",
            "Compared on MSE, RMSE, MAE, R² and tuning time, with an 80/10/10 split",
        ],
        facts: [["Models", "4"], ["Tuning methods", "4"], ["Metrics", "MSE · RMSE · MAE · R²"]],
        stack: ["Python", "XGBoost", "LightGBM", "CatBoost", "Optuna"],
    },
    {
        title: "E-commerce Customer Analysis",
        repo: "https://github.com/firhaanali/ecommerce-rfm-cohort-marketbasket-analysis",
        problem: "Who are the best customers, do they come back, and what do they buy together?",
        built: [
            "Customer segmentation with RFM",
            "Retention by cohort analysis",
            "Purchase patterns with market basket analysis",
        ],
        facts: [["Methods", "RFM · Cohort · Basket"]],
        stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    },
];

export const moreProjects = [
    { title: "Sales Forecasting", note: "Monthly fashion sales forecast with XGBoost and Bayesian optimization", stack: "Python", repo: "https://github.com/firhaanali/optimized-sales-forecasting" },
    { title: "D'Busana Dashboard", note: "E-commerce sales dashboard with marketplace data and stock analysis", stack: "React · Node.js · PostgreSQL", repo: "https://github.com/firhaanali/dashboard_dbusana" },
    { title: "Clipper", note: "Cuts long campaign videos into subtitled vertical clips, approved on Telegram", stack: "Python · Whisper", repo: "https://github.com/firhaanali/clipper" },
    { title: "KUDSMarket", note: "Marketplace website backend for a cooperative", stack: "Laravel · Vue.js · MySQL", repo: "https://github.com/firhaanali/berniaga-KUDSMarket" },
    { title: "D'Busana Company Profile", note: "Company profile website for a fashion business", stack: "Next.js · TypeScript", repo: "https://github.com/firhaanali/company-profile" },
    { title: "Tidy", note: "Safe disk cleaner CLI for developer caches on macOS", stack: "Go", repo: "https://github.com/firhaanali/tidy" },
];
