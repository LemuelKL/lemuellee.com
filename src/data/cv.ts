export interface Entry {
    title: string;
    organisation: string;
    time: string;
    link?: string;
    url?: string;
}

export const professional: Entry[] = [
    {
        organisation: 'Timera Energy',
        link: 'https://timera-energy.com',
        title: 'Technical Analyst',
        time: '2025 - present'
    },
    {
        organisation: 'Zendo Energy',
        link: 'https://zendoenergy.com',
        title: 'Researcher',
        time: '2025'
    },
    {
        organisation: 'Low Carbon Contracts Company',
        link: 'https://www.lowcarboncontracts.uk',
        title: 'Quantitative Developer Intern',
        time: '2023'
    },
    {
        organisation: 'The University of Hong Kong',
        link: 'https://www.hku.hk',
        title: 'Teaching Assistant',
        time: '2021 - 2023'
    },
    {
        organisation: 'Shatin Pui Ying College',
        link: 'https://www.pyc.edu.hk',
        title: 'Fullstack Developer',
        time: '2022'
    },
    {
        organisation: 'Shatin Pui Ying College',
        link: 'https://www.pyc.edu.hk',
        title: 'Maths and Physics Programmer',
        time: '2021 - 2022'
    }
];

export const academia: Entry[] = [
    {
        organisation: 'Imperial College London',
        link: 'https://www.imperial.ac.uk',
        title: 'MSc Environmental Data Science and Machine Learning',
        time: '2024 - 2025'
    },
    {
        organisation: 'The University of Hong Kong',
        link: 'https://www.hku.hk',
        title: 'BEng Computer Science',
        time: '2020 - 2024'
    },
    {
        organisation: 'Royal Holloway, University of London',
        link: 'https://www.royalholloway.ac.uk',
        title: 'Study Abroad',
        time: '2023'
    }
];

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

export const openSource: Entry[] = [
    {
        title: 'Tailwind CSS',
        organisation: 'A utility-first CSS framework for rapid UI development.',
        time: '2025',
        link: 'https://github.com/tailwindlabs/tailwindcss'
    },
    {
        title: 'Unnatural Scroll Wheels',
        organisation: 'MacOS helper app for scrolling with mouse and trackpad.',
        time: '2025',
        link: 'https://github.com/ther0n/UnnaturalScrollWheels'
    },
    {
        title: 'Raft Website',
        organisation: 'Website of the Raft Consensus Algorithm.',
        time: '2024',
        link: 'https://github.com/raft/raft.github.io'
    },
    {
        title: 'ENTSOE Py',
        organisation:
            'Python API client for European Network of Transmission System Operators for Electricity.',
        time: '2023',
        link: 'https://github.com/EnergieID/entsoe-py'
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
