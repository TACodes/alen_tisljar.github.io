/*
 * All CV content lives here. Both the game screen and the PDF are built from
 * this one object, so edit only this file to update your CV, then run
 * tools/build-cv-pdf.sh to rebuild assets/pdf/Alen_Tisljar_CV.pdf.
 */
const CV = {
  name: 'Alen Tišljar',
  title: 'Software Developer',
  location: 'Zagreb, Croatia',
  email: 'alen.tisljar@gmail.com',
  linkedin: { label: 'linkedin.com/in/alen-tišljar', url: 'https://www.linkedin.com/in/alen-tišljar' },
  github: { label: 'github.com/TACodes', url: 'https://github.com/TACodes' },
  careerStart: 2017,

  profile: 'A father. Enthusiastic Developer. Looking to leverage strong programming skills and to help generate forward-thinking creative solutions. Lifelong learner',

  stack: [
    { name: 'Python', color: '#ffd84a' },
    { name: 'Erlang', color: '#ff5f7e' },
    { name: 'Elixir', color: '#b26bff' },
    { name: 'Java', color: '#ff9f43' },
    { name: 'SQL', color: '#5ec8ff' },
    { name: 'C', color: '#4ee0a0' },
    { name: 'JavaScript', color: '#f4f1ff' }
  ],

  skillGroups: [
    { name: 'Languages', text: 'Python, Java, Erlang, Elixir, C, SQL, JavaScript' },
    { name: 'AI-assisted engineering', text: 'Claude Code (scripting, refactoring, test generation, codebase exploration), local LLM inference (llama.cpp)' },
    { name: 'Testing & quality', text: 'Automated test suites in Python, Java, EUnit / Common Test' },
    { name: 'Data', text: 'SQL (PostgreSQL), Python and Java data processing, Mnesia/ETS, Riak' },
    { name: 'Tools & platforms', text: 'Linux (CLI), Docker, Rebar3, Phoenix, Agile SDLC' }
  ],

  items: [
    { name: 'Claude Code', kind: 'AI tool', color: '#ff79c6' },
    { name: 'llama.cpp', kind: 'Local LLM', color: '#ffd84a' },
    { name: 'Docker', kind: 'Containers', color: '#5ec8ff' },
    { name: 'Linux CLI', kind: 'Platform', color: '#4ee0a0' },
    { name: 'PostgreSQL', kind: 'Database', color: '#7aa2ff' },
    { name: 'Mnesia / ETS', kind: 'Erlang storage', color: '#ff5f7e' },
    { name: 'Riak', kind: 'Distributed DB', color: '#ff9f43' },
    { name: 'Phoenix', kind: 'Elixir web', color: '#b26bff' },
    { name: 'Rebar3', kind: 'Erlang build', color: '#f4f1ff' },
    { name: 'EUnit / Common Test', kind: 'Testing', color: '#9be564' }
  ],

  experience: [
    {
      role: 'Software Developer', company: 'Pontis Technology', place: 'Croatia', years: '2023 – present', current: true,
      bullets: [
        'Design, build and maintain backend services and automation scripts in Python and Java for a financial platform',
        'Develop and maintain fault-tolerant distributed systems in Erlang/Elixir',
        'Build automated test suites in Python and Erlang (EUnit/Common Test) that guard the correctness and data integrity of the platform',
        'Process and analyse platform data with Python scripts to support troubleshooting and feature work',
        'Use Claude Code to automate my own workflow: generating and refactoring scripts, writing tests, exploring unfamiliar code and drafting technical documentation',
        'Work with developers and BAs to turn business workflows into technical requirements and implementation approaches'
      ]
    },
    {
      role: 'Software Developer', company: 'Ericsson', place: 'Croatia', years: '2017 – 2023',
      bullets: [
        'Wrote efficient code in Erlang and C with EUnit/Common Test coverage for large-scale telecom systems',
        'Developed, maintained and executed automated tests for software and hardware products in Java',
        'Troubleshot Erlang software in complex distributed environments',
        'Wrote object-oriented code in Python and Java',
        'Created and maintained documentation on development operations; took part in every phase of the Agile SDLC'
      ]
    },
    {
      role: 'Business Analyst', company: 'Mannai Corporation', place: 'Qatar', years: '2014 – 2015',
      bullets: [
        'Queried and managed data in SQL databases and produced management reports from it',
        'Ran market research and data analysis for the internationalisation of medical products'
      ]
    }
  ],

  projects: [
    {
      name: 'PS1 disc image editor (Winning Eleven 2002)',
      bullets: [
        'Decoded an undocumented binary record layout inside a PlayStation disc image',
        'Built a Python editor that patches the image and correctly recomputes CD-ROM EDC/ECC sectors'
      ]
    },
    {
      name: 'Local LLM inference benchmarking',
      bullets: [
        'Benchmarked llama.cpp (Vulkan) on an AMD iGPU: prefill vs. decode, KV-cache depth, flash attention',
        'Back-solved effective memory bandwidth from measurements (~80% of theoretical)'
      ]
    },
    {
      name: 'Self-hosted home lab',
      bullets: [
        'Run Pi-hole + Unbound DNS filtering, Vaultwarden, Tailscale, nginx and Docker services on Raspberry Pi, managed entirely via CLI'
      ]
    }
  ],

  education: [
    { degree: "Master's Degree", school: 'University of Zagreb', years: '2012 – 2013' },
    { degree: "Bachelor's Degree", school: 'University of Zagreb', years: '2007 – 2012' }
  ],

  certificates: [
    { name: 'Introduction to Computational Thinking and Data Science (2021), MIT', text: 'Computation and problem solving with Python.' },
    { name: 'C Programming with Linux (2019), Dartmouth College', text: 'Writing, reading and debugging C programs on Linux.' }
  ],

  languages: 'English (fluent) · German · Italian',
  interests: 'Self-hosting · Music · Travel · Reading · Sport'
};
