// The CV, as data. /cv renders all of it, in this order, and it is what goes
// on the PDF sent to employers, so edit the wording here. The home page's
// affiliations and open-source lists are derived from it (bottom of the
// CV section), so the two can't disagree.

export interface Entry {
    title: string;
    organisation: string;
    time: string;
    link?: string;
    url?: string;
}

export const contact = {
    email: 'lemuellee.kl@gmail.com',
    links: [
        {
            label: 'linkedin.com/in/lemuelkl',
            href: 'https://linkedin.com/in/lemuelkl'
        },
        { label: 'github.com/lemuelkl', href: 'https://github.com/lemuelkl' },
        { label: 'lemuellee.com', href: 'https://lemuellee.com' }
    ]
};

export const summary =
    'International quantitative experience in energy markets and systematic finance, with public-sector and academic exposure';

/** One paragraph: a single line, or several lines set tight together. */
export type Paragraph = string | string[];

export interface Role {
    title: string;
    /** One line per period, e.g. 'May – Sep 2025'. */
    dates: string[];
    points: Paragraph[];
    link?: { label: string; href: string };
}

export interface Organisation {
    name: string;
    /** Home page link. */
    href: string;
    location?: string;
    /** What the organisation does, under its name on the CV. */
    about?: string;
    roles: Role[];
}

export const experience: Organisation[] = [
    {
        name: 'Timera Energy',
        href: 'https://timera-energy.com',
        location: 'London',
        about: 'Expert advice & analysis on energy markets and flexible assets',
        roles: [
            {
                title: 'Technical Analyst',
                dates: ['Dec 2025 – Present'],
                points: [
                    'Built end-to-end data, modelling, and cloud compute infrastructure for scalable stochastic valuation and market analytics',
                    'Fullstack development of LNG portfolio optimisation model with client base covering more than 25% of global physical cargo volumes'
                ]
            }
        ]
    },
    {
        name: 'Zendo Energy',
        href: 'https://zendoenergy.com',
        location: 'London',
        about: 'Deep tech startup building the AI Energy OS for data centres',
        roles: [
            {
                title: 'Researcher',
                dates: ['May – Sep 2025'],
                points: [
                    'Built forecasting and clustering models for data centre energy demand to manage tariff risk, carbon intensity, and capacity planning',
                    'Joined in pre-seed round (€2M, Fly Ventures, Octopus Ventures, Pact VC)'
                ]
            }
        ]
    },
    {
        name: 'Low Carbon Contracts Company',
        href: 'https://www.lowcarboncontracts.uk',
        location: 'London',
        about: 'Regulatory counterparty to the UK government CfD scheme',
        roles: [
            {
                title: 'Quantitative Developer Intern',
                dates: ['May – Sep 2023'],
                points: [
                    'Contributed to a PySpark Monte Carlo electricity market cashflow and risk model, helping reduce government energy levies and reserve requirements',
                    'Built Databricks AutoML pipeline for interconnector modelling with automated model selection and retraining',
                    'Delivered audit-ready JIRA documentation and executive-level presentations'
                ]
            }
        ]
    },
    {
        name: 'The University of Hong Kong',
        href: 'https://www.hku.hk',
        location: 'Hong Kong',
        roles: [
            {
                title: 'Teaching Assistant',
                dates: ['2021 – 2023'],
                points: [
                    [
                        'Courses: COMP1117, ENGG1330, ENGG1340',
                        'Topics: Python, C/C++, data structures & algorithms, Unix, separate compilation'
                    ]
                ]
            }
        ]
    },
    {
        name: 'Shatin Pui Ying College',
        href: 'https://www.pyc.edu.hk',
        location: 'Hong Kong',
        roles: [
            {
                title: 'Fullstack Developer',
                dates: ['Jun – Aug 2022'],
                points: [
                    'Architected, developed, and deployed an e-ticketing system using Quasar Vue.js and Supabase, serving over 6,000 individuals to date',
                    'Engineered scheduling algorithms for school timetabling and admin tasks'
                ]
            },
            {
                title: 'Mathematics and Physics Programmer',
                dates: ['Jul – Aug 2022', 'Mar – Aug 2021'],
                points: [
                    'Developed internal tooling, contributing to a TypeScript DSL for question bank generation (typesets, graphs, 3D graphics) and prototyping a Haskell-Pandoc web service for markup conversion'
                ],
                link: {
                    label: 'Featured in Sing Tao Headline, February 2022',
                    href: 'https://www.stheadline.com/parenting/3032886/%E5%8D%87%E5%AD%B8%E6%95%99%E8%82%B2%E6%B2%99%E7%94%B0%E5%9F%B9%E8%8B%B1%E4%B8%AD%E5%AD%B8-STEM%E6%88%90%E8%B3%87%E5%84%AA%E6%95%99%E8%82%B2%E9%87%8D%E9%BB%9E610%E6%9C%9F'
                }
            }
        ]
    }
];

export interface Study {
    name: string;
    /** Shorter name for the CV's narrow column. */
    short?: string;
    href: string;
    dates: string;
    degree: string;
    points: Paragraph[];
}

export const education: Study[] = [
    {
        name: 'Imperial College London',
        href: 'https://www.imperial.ac.uk',
        dates: '2024 – 2025',
        degree: 'MSc Environmental Data Science and Machine Learning',
        points: ['Industry thesis: Decarbonising Computing Power']
    },
    {
        name: 'The University of Hong Kong',
        href: 'https://www.hku.hk',
        dates: '2020 – 2024',
        degree: 'BEng Computer Science, spc. AI & Robotics',
        points: [
            [
                'Minor in Sustaining Cities, Cultures, and the Earth',
                'Thesis: Deep Graph Learning on Cross-border Electricity Trading'
            ],
            [
                'Faculty Peer Mentor for first-year engineering students',
                'Staff-Student Consultative Committee student representative'
            ]
        ]
    },
    {
        name: 'Royal Holloway, University of London',
        short: 'Royal Holloway, U. of London',
        href: 'https://www.royalholloway.ac.uk',
        dates: '2023',
        degree: 'Academic Exchange',
        points: [
            'Fully funded by HKU Worldwide Undergraduate Student Exchange Scholarships'
        ]
    }
    // Off the CV for now:
    // {
    //     name: 'Shatin Pui Ying College',
    //     href: 'https://www.pyc.edu.hk',
    //     dates: '2013 - 2020',
    //     degree: 'GCSE and A-levels Equivalent',
    //     points: [
    //         'Ranked 1st in cohort in Physics and ICT; both awarded top grades in public exams',
    //         'South California Pui Ying Alumni Association Scholarship 2017 & 2019'
    //     ]
    // }
];

export interface Contribution {
    /** Name on the home page. */
    name: string;
    /** owner/name on GitHub; shown on the CV. */
    repo: string;
    description: string;
    /** Year of the contribution. Only dated ones appear on the home page. */
    year?: number;
}

export const contributions: Contribution[] = [
    {
        name: 'NeuralForecast',
        repo: 'Nixtla/neuralforecast',
        description: 'Scalable and user friendly neural forecasting algorithms'
    },
    {
        name: 'entsoe-py',
        repo: 'EnergieID/entsoe-py',
        description: 'Python client for the ENTSO-E API',
        year: 2023
    },
    {
        name: 'raft.github.io',
        repo: 'raft/raft.github.io',
        description: 'Website of the Raft consensus algorithm',
        year: 2024
    },
    {
        name: 'Tailwind CSS',
        repo: 'tailwindlabs/tailwindcss',
        description: 'A utility-first CSS framework for rapid UI development',
        year: 2025
    },
    {
        name: 'MathTree',
        repo: 'd-mok/MathTree',
        description: 'DSL for generating maths MCQ typesets'
    },
    {
        name: 'Unnatural Scroll Wheels',
        repo: 'ther0n/UnnaturalScrollWheels',
        description: 'Mouse movement and scroll customiser for macOS',
        year: 2025
    }
];

export interface Competition {
    organisation: string;
    title: string;
    description: string;
}

export const competitions: Competition[] = [
    {
        organisation: 'Jane Street Capital',
        title: 'Electronic Trading Challenge, 2nd',
        description:
            'Built a high-frequency Python trading bot using order book analysis and mean reversion strategies'
    },
    // {
    //     organisation: 'Jane Street Capital',
    //     title: 'Estimathon',
    //     description:
    //         'Team-based contest on trivia, game theory, and mathematical thinking'
    // },
    {
        organisation: 'Algogene',
        title: 'Algo Crypto Trading Challenge, Finalist',
        description:
            'Top bracket performer in a 5Y backtest & 3M live test with statistical strategy under the random-walk model'
    },
    {
        organisation: 'J.P. Morgan',
        title: 'Code For Good',
        description:
            'Developed and pitched a job-shadowing web app for Junior Achievement Hong Kong'
    },
    // {
    //     organisation: 'Morgan Stanley',
    //     title: 'Scrum Master Competition, Winner',
    //     description:
    //         'Fast-paced team-based town-planning emulation game played in the Scrum methodology'
    // },
    // {
    //     organisation: 'The University of Hong Kong',
    //     title: '6th InnoShow, Selected Project',
    //     description:
    //         'Offensive cyber-security Unity game featuring an emulated Linux shell, file-system, networking, and users'
    // },
    {
        organisation: 'City University of Hong Kong',
        title: 'Mini Robotic Car Competition, 2nd',
        description:
            'Designed, 3D-printed, soldered an Arduino robotic car, and coded an Android app for remote control via Bluetooth LE'
    },
    {
        organisation: 'TiG (ASUS sponsored)',
        title: 'Hong Kong CS 1.6 Retro LAN Showmatch 2023, Invitee',
        description:
            'Competed in a round-robin 5v5 CS 1.6 showmatch with professional players and streamers'
    }
];

// A coursework section, off the CV for now:
// [course, what was built]
// ['Final-year undergraduate thesis project', 'Cross-border electricity trading modelling with spatial-temporal graph NNs: GATs, STGCN, and Transformer'],
// ['Computational Mathematics', 'Python ODE solver by Taylor expansion and piecewise polynomial interpolation'],
// ['Numerical Programming in Python', 'Monte Carlo simulation of magnetic quasi-particle for stable energy configurations'],
// ['Machine Learning', 'Statistical image classifier with HOG, SVM, and PCA at global top 10% accuracy (at the time)'],
// ['Deep Learning', 'Sequence-to-sequence model for time-series imputation, with features derived from statistical heuristics'],
// ['Data analytics for IoT', 'Statistical time-series acoustic sensing of in-door human presence with autocorrelation and Fourier analysis'],
// ['Artificial Intelligence', 'Pacman AI with Bayesian Networks, Hidden Markov Models, and Particle Filters'],
// ['Software Language Engineering', 'External DSL for 3D CAD with BNF parser, elided Structural Operational Semantics rules, and interpreter in action semantics powered by JavaFX'],
//     (cite: A. Johnstone, E. Scott, Translator generation using ART, https://pure.royalholloway.ac.uk/ws/portalfiles/portal/25269180/artTool.pdf)
// ['Principles of Operating Systems', 'C Linux shell with program execution, signals, background processes, piping, and process statistics'],
// ['Distributed and Parallel Computing', 'Multiplayer card game in JavaFX, Java RMI, and JMS and an image processor using AWS SQS, EC2, and S3'],

// For the home page, derived from the CV above.

/** '2021 - 2023' style span from CV dates: earliest to latest year. */
function span(dates: string[]) {
    const text = dates.join(' ');
    const years = (text.match(/\d{4}/g) ?? []).map(Number);
    const from = Math.min(...years);
    const to = Math.max(...years);
    if (/present/i.test(text)) return `${from} - present`;
    return from === to ? `${from}` : `${from} - ${to}`;
}

export const professional: Entry[] = experience.flatMap((org) =>
    org.roles.map((role) => ({
        organisation: org.name,
        link: org.href,
        title: role.title,
        time: span(role.dates)
    }))
);

export const academia: Entry[] = education.map((s) => ({
    organisation: s.name,
    link: s.href,
    title: s.degree,
    time: span([s.dates])
}));

/** Dated contributions, most recent first. */
export const openSource: Entry[] = contributions
    .filter((c) => c.year)
    .sort((a, b) => b.year! - a.year!)
    .map((c) => ({
        title: c.name,
        organisation: c.description,
        time: String(c.year),
        link: `https://github.com/${c.repo}`
    }));

// Older lists, not shown anywhere at present.

export const events: Entry[] = [
    {
        time: '2023',
        url: 'https://csgo.com.hk/2023/12/20/ti-esports-win-cs-1-6-lan-party-december-2023/news/',
        title: 'Invitee, Hong Kong CS 1.6 Showmatch',
        organisation: 'TiG (ASUS sponsored)',
        link: 'https://csgo.com.hk/2023/12/20/ti-esports-win-cs-1-6-lan-party-december-2023/news/'
    },
    {
        time: '2023',
        url: 'https://algogene.com/contest/atccrypto22',
        title: 'Finalist, Algo Crypto Trading Challenge',
        organisation: 'AlgoGene',
        link: 'https://algogene.com/contest/atccrypto22'
    },
    {
        time: '2023',
        url: '',
        title: 'Estimathon',
        organisation: 'Jane Street',
        link: 'https://estimathon.com'
    },
    {
        time: '2022',
        url: 'https://www.linkedin.com/in/lemuelkl/overlay/1635521413764/single-media-viewer/',
        title: '2nd, Electronic Trading Challenge',
        organisation: 'Jane Street',
        link: 'https://www.janestreet.com'
    },
    {
        time: '2022',
        title: 'Winner, Scrum Master Competition',
        organisation: 'Morgan Stanley',
        link: 'https://www.morganstanley.com'
    },
    {
        time: '2022',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:6981847276658860032/',
        title: 'Code For Good',
        organisation: 'J.P. Morgan',
        link: 'https://www.jpmorgan.com'
    },
    {
        time: '2022',
        url: 'https://innoacademy.engg.hku.hk/hack/',
        title: 'Selected Project, HKU 6th InnoShow',
        organisation: 'The University of Hong Kong',
        link: 'https://innoacademy.engg.hku.hk/hack'
    },
    // {
    //     time: '19',
    //     url: 'https://std.stheadline.com/smartparents/article/2572/%E5%91%A8%E5%88%8A%E5%85%A7%E5%AE%B9-%E5%8D%87%E5%AD%B8%E6%95%99%E8%82%B2-%E6%B2%99%E7%94%B0%E5%9F%B9%E8%8B%B1%E4%B8%AD%E5%AD%B8-STEM%E6%88%90%E8%B3%87%E5%84%AA%E6%95%99%E8%82%B2%E9%87%8D%E9%BB%9E-610%E6%9C%9F',
    //     title: 'STEM Camp',
    //     organisation: 'Shatin Pui Ying College'
    // },
    {
        time: '2017',
        url: 'https://www.ee.cityu.edu.hk/events/summer_camp2017',
        title: '2nd, Mini Robotic Car Competition',
        organisation: 'City University of Hong Kong',
        link: 'https://www.ee.cityu.edu.hk/events/summer_camp2017'
    }
];

export const academic: Entry[] = [
    {
        title: 'Bachelor Thesis',
        organisation:
            'Deep Graph Representation Learning on Cross-border Electricity Trading.',
        time: '2024',
        link: 'https://github.com/LemuelKL/fyp23049'
    },
    {
        title: 'Human Presence Detection',
        organisation:
            'Statistical time-series acoustic sensing of in-door human presence with autocorrelation and fourier analysis.',
        time: '2024',
        link: ''
    },
    {
        title: 'Magnetic Monte Carlo',
        organisation:
            'Monte Carlo simulation of magnetic quasi-particle for stable energy configurations.',
        time: '2024',
        link: ''
    },
    {
        title: 'ODE Solver',
        organisation:
            'Python ODE solver by Taylor expansion and piecewise polynomial interpolation.',
        time: '2024',
        link: ''
    },
    {
        title: 'Holloray',
        organisation:
            'JavaFX 3D CAD DSL with BNF parser, elided SOS, and action semantics interpreter.',
        time: '2023',
        link: 'https://github.com/LemuelKL/HolloRay'
    },
    {
        title: 'Pacman AI',
        organisation:
            'Pacman AI with Bayesian Networks, Hidden Markov Models, and Particle Filters.',
        time: '2023',
        link: ''
    },
    {
        title: 'Linux Shell',
        organisation:
            'Linux shell with prog exec, signals, piping, bg processes, and proc stats.',
        time: '2022',
        link: 'https://github.com/LemuelKL/3230shell'
    },
    {
        title: 'Parallel Sample Sort',
        organisation: 'C++ implementation of parallelised sample sort.',
        time: '2022',
        link: 'https://github.com/LemuelKL/COMP3230-PA2'
    },
    {
        title: 'RnaFighter',
        organisation:
            'Command line game with COVID-19 theme, using C++ and NCurses.',
        time: '2021',
        link: 'https://youtu.be/C9JVxHDk_iU'
    }
];

export const personal: Entry[] = [
    {
        title: 'lemuellee.com',
        organisation: 'My personal website, built with Astro and Tailwind CSS.',
        time: 'Present',
        link: 'https://github.com/LemuelKL/lemuellee.com'
    },
    {
        title: 'Bible Reading Challenge',
        organisation:
            'Full stack Bible Reading Challenge PWA & SPA in Vue, Quasar, Supabase, and Netlify.',
        time: '2022 - Present',
        link: 'https://github.com/LemuelKL/bible-reading-challenge'
    },
    {
        title: 'HF Trading Bot',
        organisation:
            'Python high-frequency trading bot for bonds, stocks, and ETFs. Real-time data stream from Jane Street server.',
        time: '2022',
        link: ''
    },
    {
        title: 'Crypto Trading Bot',
        organisation:
            'Python crypto trading bot connected to various exchange APIs and executes on ALGOGENE platform.',
        time: '2022',
        link: ''
    },
    {
        title: 'CSGO Auto Reconnect',
        organisation:
            'Simple Python script to reconnect to a CSGO community server on disconnect.',
        time: '2022',
        link: 'https://github.com/LemuelKL/CSGO-Auto-Reconnect'
    },
    {
        title: 'MathTree',
        organisation:
            'Web editor and JavaScript-based DSL for generating Maths and Physics MCQs',
        time: '2022',
        link: 'https://github.com/d-mok/MathTree'
    },
    {
        title: 'HKU Calendar Takeout',
        organisation:
            'Exports HKU Portal course schedules to ics calendar format.',
        time: '2022',
        link: 'https://github.com/LemuelKL/HKU-Calendar-Takeout'
    },
    {
        title: 'Musical Ticketing',
        organisation: 'Full stack ticketing system for a musical event.',
        time: '2022',
        link: ''
    },
    {
        title: 'Svelte Tetris',
        organisation: 'Tetris in Svelte and Tailwind CSS.',
        time: '2022',
        link: 'https://github.com/LemuelKL/svelte-tetris'
    },
    {
        title: 'HackOS',
        organisation:
            'A sandbox offensive cyber-security simulator game made with Unity.',
        time: '2022',
        link: 'https://innoacademy.engg.hku.hk/hack/'
    },
    {
        title: 'SLMS',
        organisation:
            'School Library Management System written with Qt 5.13.0 and C++11.',
        time: '2020',
        link: 'https://github.com/LemuelKL/SLMS'
    },
    {
        title: 'Bubble Sheet OMR',
        organisation: 'Qt program using OpenCV to process bubble sheets.',
        time: '2018',
        link: 'https://github.com/LemuelKL/Bubble-Sheet-OMR-OpenCV-Qt'
    },
    {
        title: 'Teacher Duty Assigner',
        organisation:
            'Optimal relationship assignment of teachers to students.',
        time: '2018',
        link: 'https://github.com/LemuelKL/1T-MS-GroupAssigning'
    },
    {
        title: 'Mini Robotic Car',
        organisation:
            'Android app to remote control an Arduino robotic car through Bluetooth LE.',
        time: '2017',
        link: 'https://github.com/LemuelKL/Android-Controlled-Arduino-Bluetooth-Car'
    }
];
