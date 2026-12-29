// SkillSprint's matching engine. It runs in the browser, and in api/generate.js if you host that too.
// Career types come from John Holland's RIASEC model.

const HOLLAND_KEYWORDS = {
  R: [
    "sport","gym","fitness","boxing","running","cycling","swimming","football","rugby",
    "basketball","climbing","hiking","martial arts","dance","yoga","pilates","keep fit",
    "physical","outdoor","build","fix","repair","craft","woodwork","mechanics","cook",
    "cooking","garden","gardening","practical","hands on","hardware","construction","warehouse","driving","diy","decorating","cleaning","walking","tennis","sewing","knitting","baking"
  ],
  I: [
    "research","science","biology","chemistry","physics","maths","mathematics","statistics",
    "data","analysis","investigate","experiment","read","reading","study","history",
    "psychology","philosophy","genetics","medicine","health","medical","tech","technology",
    "python","code","coding","programming","bioinformatics","genomics","algorithm",
    "machine learning","ai","artificial intelligence","sql","spreadsheet","excel"
  ],
  A: [
    "art","acting","theatre","drama","music","sing","singing","dance","dancing","write",
    "writing","creative","design","photography","film","video","podcast","storytelling",
    "poetry","fiction","novel","drawing","illustration","paint","painting","graphic",
    "fashion","styling","blog","journalism","content","media","performance","improv",
    "comedy","directing","producing","animation","sculpture","ceramics"
  ],
  S: [
    "volunteer","volunteering","mentor","mentoring","care","caring","support","teach",
    "teaching","coach","coaching","community","charity","ngo","social","help","helping",
    "fundraise","fundraising","youth","children","elderly","disability","mental health",
    "counselling","welfare","outreach","befriend","befriending","nursing","health visitor",
    "support worker","social work","carer","parent","mum","dad","babysit","babysitting","neighbour","school","customers","listening","education","tutor","tutoring"
  ],
  E: [
    "lead","leading","leadership","manage","managing","organise","organising","event",
    "events","sell","selling","sales","business","entrepreneur","startup","freelance",
    "pitch","present","presenting","negotiate","campaign","market","marketing","promote",
    "promotion","captain","president","chair","committee","society","club","project",
    "initiative","hustle","network","networking","brand","influence","sponsor","retail","shop","market stall","supervisor","committee"
  ],
  C: [
    "admin","administration","data entry","spreadsheet","excel","finance","accounts",
    "bookkeeping","schedule","scheduling","plan","planning","filing","record",
    "records","systematic","detail","accurate","compliance","legal","audit","report",
    "reporting","logistics","operations","process","procedure","coordinate","coordination",
    "pa","assistant","secretary","office","reception","receptionist","customer service","invoices","typing","diary","appointments","phones","emails","payroll","stock","rota","budget"
  ]
};

const CAREER_PROFILES = {
  RI: {
    skills: ["Technical analysis","Data interpretation","Problem solving","Physical coordination","Systematic thinking","Research methodology","Attention to detail","Quantitative reasoning"],
    jobs: [
      { title: "Data Analyst", sector: "Technology / Finance", description: "Analyse datasets to find patterns and inform business decisions. Your combination of technical aptitude and methodical thinking is exactly what employers look for.", matching_skills: ["Data interpretation","Quantitative reasoning","Systematic thinking"], career_path: ["Senior Analyst","Data Science Manager","Head of Data"] },
      { title: "Laboratory Technician", sector: "Science / Healthcare", description: "Support scientific research through careful measurement, testing and recording. Suits people who are both practically capable and analytically minded.", matching_skills: ["Research methodology","Attention to detail","Problem solving"], career_path: ["Senior Technician","Research Scientist","Lab Manager"] },
      { title: "GIS Analyst", sector: "Environment / Government", description: "Map and analyse geographical data for planning, environment or logistics. A growing field combining spatial thinking with data skills.", matching_skills: ["Technical analysis","Data interpretation","Systematic thinking"], career_path: ["Senior GIS Analyst","Spatial Data Manager","Head of Geospatial"] },
      { title: "Sports Scientist", sector: "Sport / Health", description: "Apply science to improve athletic performance and wellbeing. Bridges your physical and analytical interests directly.", matching_skills: ["Research methodology","Physical coordination","Quantitative reasoning"], career_path: ["Lead Sports Scientist","Performance Director","Head of Science"] },
      { title: "Quality Assurance Analyst", sector: "Technology", description: "Test software and systems to ensure they work correctly. Methodical, technical, and practical — a strong fit for your profile.", matching_skills: ["Systematic thinking","Attention to detail","Technical analysis"], career_path: ["QA Lead","QA Manager","Head of Engineering Quality"] }
    ],
    cv_bullets: [
      "Demonstrated strong analytical and problem-solving ability through hands-on technical projects and data work",
      "Applied systematic, detail-oriented approach to research tasks, consistently producing accurate and reliable outputs",
      "Combined physical discipline and coordination with methodical thinking to achieve measurable performance goals",
      "Proven ability to work independently on complex technical tasks, managing time and priorities effectively"
    ],
    weeks: [
      { action: "Set up a free account on Kaggle and complete one beginner data challenge", why: "Gives you a public, verifiable piece of technical work to point employers to immediately" },
      { action: "Add three quantified bullet points to your LinkedIn profile using the CV bullets above", why: "LinkedIn profiles with specific achievements get significantly more recruiter views" },
      { action: "Search Reed for 'data analyst graduate' or 'laboratory assistant' in your area and save five that interest you", why: "Understanding real job requirements helps you tailor applications and spot skill gaps" },
      { action: "Research two companies in your area that hire analysts or scientists and follow them on LinkedIn", why: "Company familiarity makes cover letters stronger and sometimes surfaces unadvertised roles" },
      { action: "Write a 200-word cover letter template for a data or science role using your specific background", why: "Having a reusable template removes the friction that stops most people applying" },
      { action: "Apply for two roles and ask one person in your network to review your CV before you send", why: "A second pair of eyes catches things you can't see and external feedback builds confidence" }
    ]
  },
  RA: {
    skills: ["Physical creativity","Spatial awareness","Hands-on making","Visual communication","Performance discipline","Craft and making","Body awareness","Creative problem solving"],
    jobs: [
      { title: "Production Assistant", sector: "Theatre / Film", description: "Build and design physical environments for performance. Directly combines your creative and practical capabilities.", matching_skills: ["Physical creativity","Spatial awareness","Hands-on making"], career_path: ["Production Manager","Executive Producer","Creative Director"] },
      { title: "Personal Trainer", sector: "Health / Fitness", description: "Coach others through physical transformation using both practical expertise and communication skills. You'll need a recognised fitness qualification.", matching_skills: ["Body awareness","Performance discipline","Physical creativity"], career_path: ["Head PT","Gym Manager","Fitness Business Owner"] },
      { title: "UX Designer", sector: "Technology", description: "Design digital experiences that feel intuitive and human. Physical spatial awareness translates surprisingly well to screen layout.", matching_skills: ["Spatial awareness","Visual communication","Creative problem solving"], career_path: ["Senior UX Designer","UX Lead","Head of Design"] },
      { title: "Photographer", sector: "Creative / Media", description: "Capture images and video for brands, events or editorial. Technical and creative in equal measure.", matching_skills: ["Visual communication","Creative problem solving","Craft and making"], career_path: ["Senior Photographer","Creative Lead","Art Director"] },
      { title: "Community Arts Worker", sector: "Charity / Education", description: "Deliver creative workshops and projects in community settings. Combines physical, creative and social dimensions.", matching_skills: ["Performance discipline","Creative problem solving","Physical creativity"], career_path: ["Arts Programme Manager","Head of Community Engagement","Creative Director"] }
    ],
    cv_bullets: [
      "Combined physical discipline with creative practice to deliver performances and projects requiring both precision and imagination",
      "Demonstrated strong spatial awareness and hands-on making skills across practical and creative contexts",
      "Developed visual communication ability through sustained creative work, producing outputs to professional standards",
      "Proven capacity to sustain demanding physical and creative schedules, showing resilience and self-motivation"
    ],
    weeks: [
      { action: "Pull together 5-8 examples of your creative or physical work into a simple online portfolio", why: "Creative and physical roles almost always require a portfolio — this is your most urgent task" },
      { action: "Research three organisations whose creative work you admire and find a contact on LinkedIn", why: "Many creative jobs are filled through informal contact before they are advertised" },
      { action: "Search Reed for 'production assistant' or 'creative assistant' roles in your area", why: "Entry routes into creative industries often have non-obvious job titles — broad searching helps" },
      { action: "Write a short bio (150 words) describing what you make and what problems you solve", why: "A clear professional bio is the foundation of every creative pitch, application and profile" },
      { action: "Reach out to one person doing work you admire and ask for a 20-minute conversation", why: "Informational interviews open more doors than job applications in creative industries" },
      { action: "Apply for two roles and attach your portfolio — even if it feels unfinished", why: "Done is better than perfect; employers in creative fields expect work in progress" }
    ]
  },
  AS: {
    skills: ["Communication","Empathy","Creative facilitation","Active listening","Storytelling","Community engagement","Emotional intelligence","Group dynamics"],
    jobs: [
      { title: "Arts Therapist", sector: "Healthcare / Education", description: "Use creative practice therapeutically with individuals and groups. A direct combination of your artistic and social strengths. You need approved training and registration for this one, so look at support roles first.", matching_skills: ["Creative facilitation","Empathy","Group dynamics"], career_path: ["Senior Arts Therapist","Clinical Lead","Head of Therapies"] },
      { title: "Communications Officer", sector: "Charity / NGO", description: "Tell stories that inspire people to support a cause. Creative writing and social awareness are the core requirements.", matching_skills: ["Storytelling","Communication","Community engagement"], career_path: ["Senior Communications Manager","Head of Communications","Director of Engagement"] },
      { title: "Youth Worker", sector: "Education / Community", description: "Support young people's development through activity, conversation and creative projects. High demand across the UK.", matching_skills: ["Empathy","Active listening","Group dynamics"], career_path: ["Senior Youth Worker","Youth Programme Manager","Head of Youth Services"] },
      { title: "Community Engagement Officer", sector: "Local Government / Charity", description: "Connect organisations with the communities they serve through events, consultation and creative outreach.", matching_skills: ["Community engagement","Communication","Emotional intelligence"], career_path: ["Senior Engagement Manager","Head of Community","Director of Partnerships"] },
      { title: "Social Media Manager", sector: "Marketing / Charity", description: "Build and run social channels for organisations that need to communicate with real warmth and creativity.", matching_skills: ["Storytelling","Communication","Creative facilitation"], career_path: ["Senior Social Media Manager","Head of Digital","Marketing Director"] }
    ],
    cv_bullets: [
      "Developed strong communication and facilitation skills through sustained creative and community-facing work",
      "Demonstrated empathy and emotional intelligence supporting people through challenging situations",
      "Created and delivered engaging content and experiences that connected with diverse audiences",
      "Proven ability to build trust and rapport quickly across different groups and contexts"
    ],
    weeks: [
      { action: "Identify three charities whose work aligns with your values and research their current vacancies", why: "The AS profile is highly employable in the third sector — this is your strongest immediate market" },
      { action: "Write a 300-word personal statement explaining why you want to work in a people-facing creative role", why: "This sector hires on values as much as skills — a strong personal statement matters enormously" },
      { action: "Search Reed for 'community engagement', 'youth worker' or 'communications assistant' roles", why: "Broad searching reveals the range of roles available and helps you find unexpected fits" },
      { action: "Ask one person you have supported or worked with creatively to write a LinkedIn recommendation", why: "Recommendations from people you have helped are more persuasive than any self-description" },
      { action: "Set up a LinkedIn profile leading with your creative and community experience", why: "Many AS-profile jobs are found through LinkedIn — being findable matters" },
      { action: "Apply for two roles and include a specific example of how your creative work has helped someone", why: "Concrete impact stories are what hiring managers in this sector remember" }
    ]
  },
  IS: {
    skills: ["Research and analysis","Interpersonal insight","Evidence-based thinking","Active listening","Report writing","Data storytelling","Critical thinking","Collaborative problem solving"],
    jobs: [
      { title: "Research Assistant", sector: "Academia / Think Tank / NHS", description: "Support research projects through literature review, data collection and analysis. Your intellectual curiosity and people skills make you a strong candidate.", matching_skills: ["Research and analysis","Critical thinking","Report writing"], career_path: ["Research Associate","Senior Researcher","Research Director"] },
      { title: "Psychological Wellbeing Practitioner", sector: "NHS / Mental Health", description: "Deliver low-intensity psychological interventions. Requires both analytical and interpersonal capability in equal measure. Look for trainee posts, as the training is part of the job.", matching_skills: ["Active listening","Evidence-based thinking","Interpersonal insight"], career_path: ["Senior PWP","High Intensity Therapist","Clinical Lead"] },
      { title: "Policy Analyst", sector: "Government / Charity", description: "Research and evaluate policies that affect people's lives. Combines rigorous analysis with genuine social concern.", matching_skills: ["Research and analysis","Data storytelling","Critical thinking"], career_path: ["Senior Policy Analyst","Policy Manager","Head of Policy"] },
      { title: "User Researcher", sector: "Technology / Public Sector", description: "Understand how people use products and services through interviews, observation and data. A fast-growing, well-paid field.", matching_skills: ["Active listening","Interpersonal insight","Evidence-based thinking"], career_path: ["Senior User Researcher","Research Lead","Head of User Research"] },
      { title: "Health Data Analyst", sector: "NHS / Healthcare", description: "Analyse patient and population data to improve health services. High demand across the NHS and health tech sector.", matching_skills: ["Research and analysis","Data storytelling","Critical thinking"], career_path: ["Senior Analyst","Analytics Manager","Head of Data"] }
    ],
    cv_bullets: [
      "Applied rigorous analytical and research skills to produce evidence-based conclusions with real-world impact",
      "Demonstrated ability to communicate complex findings clearly to both specialist and non-specialist audiences",
      "Combined intellectual curiosity with strong interpersonal skills to understand and address people's actual needs",
      "Proven capacity to work independently on extended research and analysis tasks, managing ambiguity effectively"
    ],
    weeks: [
      { action: "Search for NHS Band 4-5 analyst or research roles on NHS Jobs and Reed", why: "The NHS is the largest employer of IS-profile people and has structured entry routes" },
      { action: "Read one recent policy report from a UK think tank and write 200 words summarising the argument", why: "This builds the core skill these roles hire for and gives you something concrete for interviews" },
      { action: "Set up a Google Scholar alert for a health or social topic you care about", why: "Staying current on research is something you can reference immediately in applications" },
      { action: "Find two researchers or analysts on LinkedIn whose career path interests you and connect", why: "IS-profile jobs are often filled through academic and professional networks" },
      { action: "Draft a research question you would genuinely like to answer about a health or social issue", why: "Being able to articulate a research interest makes you stand out in interviews" },
      { action: "Apply for two roles — lead your cover letter with a specific example of analysis you have done", why: "Evidence of independent thinking matters more than formal credentials in many research roles" }
    ]
  },
  ES: {
    skills: ["Leadership","Persuasion","Team coordination","Stakeholder communication","Initiative","Motivating others","Project management","Community organising"],
    jobs: [
      { title: "Fundraising Officer", sector: "Charity / NGO", description: "Build relationships with donors and organisations to fund causes you believe in. Combines entrepreneurial drive with social purpose.", matching_skills: ["Persuasion","Stakeholder communication","Initiative"], career_path: ["Senior Fundraiser","Fundraising Manager","Director of Fundraising"] },
      { title: "Recruitment Consultant", sector: "Recruitment", description: "Match candidates to roles through relationship building and persuasion. High earning potential and fast progression for strong performers.", matching_skills: ["Leadership","Persuasion","Team coordination"], career_path: ["Senior Consultant","Principal Consultant","Managing Director"] },
      { title: "Business Development Executive", sector: "Various", description: "Identify and pursue new commercial opportunities. Your combination of enterprise and social skills is the exact profile most BD roles hire for.", matching_skills: ["Initiative","Persuasion","Stakeholder communication"], career_path: ["BD Manager","Head of Sales","Commercial Director"] },
      { title: "Events Manager", sector: "Events / Charity / Corporate", description: "Plan and deliver events from concept to execution. Requires both organisational leadership and people skills.", matching_skills: ["Project management","Community organising","Team coordination"], career_path: ["Senior Events Manager","Head of Events","Director of Operations"] },
      { title: "Social Enterprise Manager", sector: "Social Enterprise / Charity", description: "Run organisations that combine commercial activity with social purpose. A growing sector with real momentum.", matching_skills: ["Leadership","Community organising","Initiative"], career_path: ["Director","CEO","Founder"] }
    ],
    cv_bullets: [
      "Led and coordinated teams and community initiatives, consistently delivering projects on time and to a high standard",
      "Demonstrated persuasion and stakeholder management skills, building consensus and driving action",
      "Took initiative to create or develop projects from concept to delivery",
      "Proven ability to motivate and bring together diverse groups of people around a shared goal"
    ],
    weeks: [
      { action: "Search Reed for graduate scheme roles in charity, events, recruitment or business development", why: "ES profiles are extremely well suited to graduate schemes — many have rolling intakes" },
      { action: "Write three specific examples of times you led something, persuaded someone, or organised a group", why: "ES-profile interviews are competency-based; having your stories ready is the most important preparation" },
      { action: "Identify one social enterprise or charity whose work excites you and research their structure", why: "Showing genuine knowledge of an organisation separates strong ES candidates from weak ones" },
      { action: "Ask two people you have led or organised with to write LinkedIn recommendations", why: "Leadership evidence from others is far more persuasive than self-reported leadership" },
      { action: "Make five new LinkedIn connections this week — recruiters, people in roles you want, or target organisations", why: "ES profiles thrive through networks; building one systematically pays compounding dividends" },
      { action: "Apply for two roles and open your cover letter with the impact of something you led", why: "ES hiring managers respond to demonstrated initiative — lead with action, not background" }
    ]
  },
  EC: {
    skills: ["Commercial awareness","Organisational systems","Process improvement","Budgeting","Data management","Operational efficiency","Strategic planning","Administrative precision"],
    jobs: [
      { title: "Operations Coordinator", sector: "Various", description: "Keep organisations running smoothly through systems, processes and coordination. High demand across every sector.", matching_skills: ["Organisational systems","Process improvement","Administrative precision"], career_path: ["Operations Manager","Head of Operations","COO"] },
      { title: "Project Coordinator", sector: "Technology / Consultancy / Finance", description: "Support the delivery of projects through planning, tracking and communication. A well-paid entry point into project management.", matching_skills: ["Strategic planning","Organisational systems","Data management"], career_path: ["Project Manager","Senior PM","Programme Director"] },
      { title: "Business Analyst", sector: "Finance / Technology", description: "Analyse business processes and recommend improvements. Requires both commercial instinct and systematic thinking.", matching_skills: ["Commercial awareness","Process improvement","Data management"], career_path: ["Senior BA","Lead Analyst","Head of Business Analysis"] },
      { title: "Finance Assistant", sector: "Finance / Accountancy", description: "Support financial operations through accurate recording, reporting and analysis. Clear progression route into accountancy.", matching_skills: ["Budgeting","Administrative precision","Organisational systems"], career_path: ["Finance Officer","Finance Manager","CFO"] },
      { title: "HR Coordinator", sector: "HR / People Operations", description: "Support people operations across recruitment, onboarding and employee relations. Organised, systematic and people-facing.", matching_skills: ["Data management","Organisational systems","Strategic planning"], career_path: ["HR Advisor","HR Manager","Head of People"] }
    ],
    cv_bullets: [
      "Developed strong organisational and process management skills, consistently maintaining accuracy and efficiency under pressure",
      "Demonstrated commercial awareness and operational thinking, contributing to measurable improvements",
      "Applied systematic data management and administrative skills to support complex multi-stakeholder projects",
      "Proven ability to design and maintain efficient systems that save time and reduce error"
    ],
    weeks: [
      { action: "Search Reed for 'operations coordinator', 'project coordinator' or 'business analyst graduate' in your area", why: "EC profiles are in constant high demand — these roles are reliably advertised year round" },
      { action: "Complete one free Excel or Google Sheets course this week on LinkedIn Learning", why: "Spreadsheet competency is the single most frequently tested skill in EC-profile interviews" },
      { action: "Write three specific examples of systems, processes or plans you have created or improved", why: "EC interview questions are almost always about concrete examples of organisation and commercial thinking" },
      { action: "Research PRINCE2, Agile and PMP methodologies — understand the vocabulary even if you are not yet qualified", why: "Being able to speak the language in interviews signals professional seriousness" },
      { action: "Update your LinkedIn headline to include 'operations', 'coordination' or 'business analysis'", why: "Recruiters search by keyword; being findable is the first step to being found" },
      { action: "Apply for two roles — describe a specific process or system you built and what it achieved", why: "Concrete operational examples are what EC hiring managers are specifically looking for" }
    ]
  },
  RS: {
    "skills": [
      "Practical help",
      "Patience",
      "Teamwork",
      "Physical stamina",
      "Staying calm",
      "Clear instructions",
      "Safety awareness",
      "Reliability"
    ],
    "jobs": [
      {
        "title": "Care Assistant",
        "sector": "Health / Social care",
        "description": "Help people with everyday life, at home or in a care home. Caring for family or friends is real experience here.",
        "matching_skills": [
          "Practical help",
          "Patience",
          "Reliability"
        ],
        "career_path": [
          "Senior Carer",
          "Team Leader",
          "Care Manager"
        ]
      },
      {
        "title": "Teaching Assistant",
        "sector": "Education",
        "description": "Support children in the classroom and playground, often in term-time hours.",
        "matching_skills": [
          "Patience",
          "Clear instructions",
          "Staying calm"
        ],
        "career_path": [
          "Higher Level Teaching Assistant",
          "Teacher Training",
          "Teacher"
        ]
      },
      {
        "title": "Leisure Centre Assistant",
        "sector": "Sport / Community",
        "description": "Look after a sports centre and the people who use it. Good if you like being active and around others.",
        "matching_skills": [
          "Physical stamina",
          "Safety awareness",
          "Teamwork"
        ],
        "career_path": [
          "Duty Manager",
          "Centre Manager",
          "Area Manager"
        ]
      },
      {
        "title": "Healthcare Assistant",
        "sector": "NHS / Healthcare",
        "description": "Support patients and nurses on a ward or in a clinic, with training on the job.",
        "matching_skills": [
          "Practical help",
          "Staying calm",
          "Reliability"
        ],
        "career_path": [
          "Senior Healthcare Assistant",
          "Nursing Associate",
          "Nurse"
        ]
      },
      {
        "title": "Activities Coordinator",
        "sector": "Care / Community",
        "description": "Plan and run activities for groups, from gentle exercise to gardening.",
        "matching_skills": [
          "Teamwork",
          "Patience",
          "Clear instructions"
        ],
        "career_path": [
          "Senior Coordinator",
          "Wellbeing Manager",
          "Head of Activities"
        ]
      }
    ],
    "cv_bullets": [
      "Practical and patient, with experience of helping people in everyday situations",
      "Comfortable being on my feet and staying calm when things get busy",
      "Able to explain a task clearly and work well as part of a team",
      "Reliable, with a careful eye for keeping people safe"
    ],
    "weeks": [
      {
        "action": "Write down a time you helped someone with something practical. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'care assistant' and 'teaching assistant' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  RE: {
    "skills": [
      "Getting things done",
      "Leading by example",
      "Practical problem solving",
      "Customer service",
      "Planning a day's work",
      "Energy",
      "Teamwork",
      "Making decisions"
    ],
    "jobs": [
      {
        "title": "Shop Supervisor",
        "sector": "Retail",
        "description": "Run a shift, look after a small team and keep customers happy.",
        "matching_skills": [
          "Leading by example",
          "Customer service",
          "Making decisions"
        ],
        "career_path": [
          "Assistant Manager",
          "Store Manager",
          "Area Manager"
        ]
      },
      {
        "title": "Catering Assistant",
        "sector": "Food / Hospitality",
        "description": "Prepare and serve food in a school, café or workplace. A busy, practical job with a team.",
        "matching_skills": [
          "Getting things done",
          "Teamwork",
          "Energy"
        ],
        "career_path": [
          "Cook",
          "Kitchen Manager",
          "Catering Manager"
        ]
      },
      {
        "title": "Facilities Assistant",
        "sector": "Property / Public sector",
        "description": "Keep a building running: small repairs, room set-ups and visitors.",
        "matching_skills": [
          "Practical problem solving",
          "Planning a day's work",
          "Customer service"
        ],
        "career_path": [
          "Facilities Coordinator",
          "Facilities Manager",
          "Head of Estates"
        ]
      },
      {
        "title": "Event Crew",
        "sector": "Events",
        "description": "Set up, run and pack down events. Good for people who like variety and early results.",
        "matching_skills": [
          "Energy",
          "Teamwork",
          "Getting things done"
        ],
        "career_path": [
          "Crew Chief",
          "Event Coordinator",
          "Event Manager"
        ]
      },
      {
        "title": "Garden Centre Assistant",
        "sector": "Retail / Horticulture",
        "description": "Look after plants and help customers choose them.",
        "matching_skills": [
          "Customer service",
          "Practical problem solving",
          "Energy"
        ],
        "career_path": [
          "Section Supervisor",
          "Plant Buyer",
          "Centre Manager"
        ]
      }
    ],
    "cv_bullets": [
      "Practical and energetic, and happy to take the lead when something needs doing",
      "Used to dealing with people and sorting out problems as they come up",
      "Able to plan a day's work and see it through",
      "Works well in a busy team"
    ],
    "weeks": [
      {
        "action": "Write down a time you sorted out a practical problem. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'shop supervisor' and 'facilities assistant' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  RC: {
    "skills": [
      "Careful work",
      "Following a process",
      "Practical skills",
      "Good timekeeping",
      "Checking details",
      "Keeping records",
      "Working independently",
      "Reliability"
    ],
    "jobs": [
      {
        "title": "Warehouse Operative",
        "sector": "Logistics",
        "description": "Pick, pack and check orders. Regular hours and a clear routine.",
        "matching_skills": [
          "Following a process",
          "Checking details",
          "Good timekeeping"
        ],
        "career_path": [
          "Team Leader",
          "Shift Manager",
          "Warehouse Manager"
        ]
      },
      {
        "title": "Stock Controller",
        "sector": "Retail / Logistics",
        "description": "Count, record and order stock so nothing runs out.",
        "matching_skills": [
          "Keeping records",
          "Checking details",
          "Working independently"
        ],
        "career_path": [
          "Senior Stock Controller",
          "Inventory Manager",
          "Supply Chain Manager"
        ]
      },
      {
        "title": "Site Caretaker",
        "sector": "Education / Property",
        "description": "Look after a school or building, with small repairs and safety checks.",
        "matching_skills": [
          "Practical skills",
          "Reliability",
          "Working independently"
        ],
        "career_path": [
          "Senior Caretaker",
          "Site Manager",
          "Estates Manager"
        ]
      },
      {
        "title": "Library Assistant",
        "sector": "Local government / Education",
        "description": "Shelve, issue and find books, and help people use the library.",
        "matching_skills": [
          "Careful work",
          "Keeping records",
          "Good timekeeping"
        ],
        "career_path": [
          "Senior Library Assistant",
          "Librarian",
          "Library Manager"
        ]
      },
      {
        "title": "Museum or Gallery Assistant",
        "sector": "Heritage",
        "description": "Look after rooms and objects, and welcome visitors.",
        "matching_skills": [
          "Careful work",
          "Reliability",
          "Following a process"
        ],
        "career_path": [
          "Collections Assistant",
          "Collections Manager",
          "Head of Collections"
        ]
      }
    ],
    "cv_bullets": [
      "Careful and reliable, with an eye for detail in practical work",
      "Able to follow a process and keep clear records",
      "Good timekeeping, and happy working independently",
      "Takes care of equipment and leaves things in good order"
    ],
    "weeks": [
      {
        "action": "Write down a job where being careful mattered. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'warehouse operative' and 'site caretaker' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  IA: {
    "skills": [
      "Curiosity",
      "Writing",
      "Finding things out",
      "Editing",
      "Seeing patterns",
      "Original ideas",
      "Explaining clearly",
      "Visual thinking"
    ],
    "jobs": [
      {
        "title": "Content Writer",
        "sector": "Media / Marketing",
        "description": "Research a subject and write about it so other people understand.",
        "matching_skills": [
          "Writing",
          "Finding things out",
          "Explaining clearly"
        ],
        "career_path": [
          "Senior Writer",
          "Content Manager",
          "Head of Content"
        ]
      },
      {
        "title": "Editorial Assistant",
        "sector": "Publishing",
        "description": "Help books, magazines or websites get finished, checked and out on time.",
        "matching_skills": [
          "Editing",
          "Writing",
          "Curiosity"
        ],
        "career_path": [
          "Assistant Editor",
          "Editor",
          "Commissioning Editor"
        ]
      },
      {
        "title": "Museum Learning Assistant",
        "sector": "Heritage / Education",
        "description": "Help run talks and workshops that bring a collection to life.",
        "matching_skills": [
          "Explaining clearly",
          "Original ideas",
          "Curiosity"
        ],
        "career_path": [
          "Learning Officer",
          "Learning Manager",
          "Head of Learning"
        ]
      },
      {
        "title": "Junior Web Designer",
        "sector": "Technology / Design",
        "description": "Plan and build web pages that look good and work well.",
        "matching_skills": [
          "Visual thinking",
          "Seeing patterns",
          "Original ideas"
        ],
        "career_path": [
          "Web Designer",
          "Senior Designer",
          "Head of Digital"
        ]
      },
      {
        "title": "Archive Assistant",
        "sector": "Heritage / Research",
        "description": "Sort, describe and care for documents, photographs and recordings.",
        "matching_skills": [
          "Finding things out",
          "Seeing patterns",
          "Curiosity"
        ],
        "career_path": [
          "Archivist Training",
          "Archivist",
          "Head of Collections"
        ]
      }
    ],
    "cv_bullets": [
      "Curious and creative, with experience of researching a subject and making something from it",
      "Able to write clearly and explain ideas to different people",
      "Brings original ideas and checks the details behind them",
      "Comfortable learning new tools and subjects independently"
    ],
    "weeks": [
      {
        "action": "Write down something you researched and then made or wrote. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'content writer' and 'editorial assistant' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  IE: {
    "skills": [
      "Asking good questions",
      "Using numbers",
      "Making a case",
      "Problem solving",
      "Planning",
      "Learning quickly",
      "Presenting ideas",
      "Commercial curiosity"
    ],
    "jobs": [
      {
        "title": "Marketing Analyst",
        "sector": "Marketing",
        "description": "Look at what customers do and suggest what to try next.",
        "matching_skills": [
          "Using numbers",
          "Commercial curiosity",
          "Presenting ideas"
        ],
        "career_path": [
          "Senior Analyst",
          "Insight Manager",
          "Head of Insight"
        ]
      },
      {
        "title": "IT Support Technician",
        "sector": "Technology",
        "description": "Help people when their computers and software go wrong.",
        "matching_skills": [
          "Problem solving",
          "Asking good questions",
          "Learning quickly"
        ],
        "career_path": [
          "Senior Technician",
          "IT Manager",
          "Head of IT"
        ]
      },
      {
        "title": "Technical Sales Assistant",
        "sector": "Technology / Retail",
        "description": "Understand a product well and help customers choose the right one.",
        "matching_skills": [
          "Making a case",
          "Learning quickly",
          "Asking good questions"
        ],
        "career_path": [
          "Account Manager",
          "Sales Manager",
          "Commercial Director"
        ]
      },
      {
        "title": "Project Support Officer",
        "sector": "Various",
        "description": "Keep a project's plans, notes and numbers up to date.",
        "matching_skills": [
          "Planning",
          "Using numbers",
          "Problem solving"
        ],
        "career_path": [
          "Project Officer",
          "Project Manager",
          "Programme Manager"
        ]
      },
      {
        "title": "Policy Assistant",
        "sector": "Government / Charity",
        "description": "Gather evidence and help make the case for a change.",
        "matching_skills": [
          "Making a case",
          "Presenting ideas",
          "Planning"
        ],
        "career_path": [
          "Policy Officer",
          "Policy Manager",
          "Head of Policy"
        ]
      }
    ],
    "cv_bullets": [
      "Enjoys working out a problem and explaining the answer to other people",
      "Comfortable with numbers, and with presenting what they mean",
      "Learns new tools quickly and asks good questions",
      "Able to plan a piece of work and make the case for it"
    ],
    "weeks": [
      {
        "action": "Write down a problem you worked out and explained to someone. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'IT support' and 'project support officer' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  IC: {
    "skills": [
      "Accuracy",
      "Spreadsheets",
      "Checking facts",
      "Organising information",
      "Working methodically",
      "Concentration",
      "Keeping records",
      "Using software"
    ],
    "jobs": [
      {
        "title": "Data Entry Clerk",
        "sector": "Various",
        "description": "Put information into a system quickly and correctly. Often part time or from home.",
        "matching_skills": [
          "Accuracy",
          "Using software",
          "Concentration"
        ],
        "career_path": [
          "Data Administrator",
          "Data Officer",
          "Data Manager"
        ]
      },
      {
        "title": "Accounts Assistant",
        "sector": "Finance",
        "description": "Deal with invoices, payments and records.",
        "matching_skills": [
          "Accuracy",
          "Spreadsheets",
          "Keeping records"
        ],
        "career_path": [
          "Accounts Officer",
          "Accountant",
          "Finance Manager"
        ]
      },
      {
        "title": "Research Administrator",
        "sector": "Universities / NHS",
        "description": "Keep a research project's paperwork, dates and information in order.",
        "matching_skills": [
          "Organising information",
          "Checking facts",
          "Working methodically"
        ],
        "career_path": [
          "Research Coordinator",
          "Research Manager",
          "Head of Research Services"
        ]
      },
      {
        "title": "Exams Officer",
        "sector": "Education",
        "description": "Organise exam entries, timetables and results.",
        "matching_skills": [
          "Working methodically",
          "Accuracy",
          "Organising information"
        ],
        "career_path": [
          "Senior Exams Officer",
          "Data Manager",
          "School Business Manager"
        ]
      },
      {
        "title": "Records Officer",
        "sector": "NHS / Local government",
        "description": "Look after records and find the right one when it's needed.",
        "matching_skills": [
          "Keeping records",
          "Checking facts",
          "Concentration"
        ],
        "career_path": [
          "Senior Records Officer",
          "Information Manager",
          "Head of Information"
        ]
      }
    ],
    "cv_bullets": [
      "Accurate and methodical, with experience of keeping information in order",
      "Comfortable using spreadsheets and learning new software",
      "Able to concentrate and spot mistakes before they cause a problem",
      "Enjoys finding out how things work and recording it clearly"
    ],
    "weeks": [
      {
        "action": "Write down a time you kept information accurate or up to date. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'data entry' and 'research administrator' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  AE: {
    "skills": [
      "Original ideas",
      "Storytelling",
      "Promoting an idea",
      "Working with an audience",
      "Making things happen",
      "Confidence",
      "Visual sense",
      "Networking"
    ],
    "jobs": [
      {
        "title": "Marketing Assistant",
        "sector": "Marketing",
        "description": "Help plan campaigns, write posts and organise events.",
        "matching_skills": [
          "Original ideas",
          "Storytelling",
          "Promoting an idea"
        ],
        "career_path": [
          "Marketing Executive",
          "Marketing Manager",
          "Marketing Director"
        ]
      },
      {
        "title": "Box Office Assistant",
        "sector": "Theatre / Arts",
        "description": "Sell tickets, welcome audiences and answer questions.",
        "matching_skills": [
          "Working with an audience",
          "Confidence",
          "Promoting an idea"
        ],
        "career_path": [
          "Box Office Supervisor",
          "Front of House Manager",
          "Theatre Manager"
        ]
      },
      {
        "title": "Gallery Sales Assistant",
        "sector": "Arts / Retail",
        "description": "Talk to visitors about artists' work and help with sales and exhibitions.",
        "matching_skills": [
          "Visual sense",
          "Storytelling",
          "Networking"
        ],
        "career_path": [
          "Gallery Coordinator",
          "Gallery Manager",
          "Gallery Director"
        ]
      },
      {
        "title": "Arts Administrator",
        "sector": "Arts / Charity",
        "description": "Keep an arts organisation running: bookings, budgets and artists.",
        "matching_skills": [
          "Making things happen",
          "Networking",
          "Working with an audience"
        ],
        "career_path": [
          "Producer",
          "General Manager",
          "Executive Director"
        ]
      },
      {
        "title": "Visual Merchandiser",
        "sector": "Retail / Fashion",
        "description": "Plan shop windows and displays that make people stop and look.",
        "matching_skills": [
          "Visual sense",
          "Original ideas",
          "Making things happen"
        ],
        "career_path": [
          "Senior Visual Merchandiser",
          "Area Visual Manager",
          "Head of Visual"
        ]
      }
    ],
    "cv_bullets": [
      "Creative, with experience of getting ideas in front of an audience",
      "Able to tell a story and get people interested in it",
      "Makes things happen, from a first idea to a finished event or project",
      "Confident talking to new people"
    ],
    "weeks": [
      {
        "action": "Write down an idea of yours that you made happen. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'marketing assistant' and 'arts administrator' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  AC: {
    "skills": [
      "Creative eye",
      "Attention to detail",
      "Planning",
      "Writing clearly",
      "Using design tools",
      "Meeting deadlines",
      "Keeping things in order",
      "Good presentation"
    ],
    "jobs": [
      {
        "title": "Digital Content Assistant",
        "sector": "Various",
        "description": "Keep a website or newsletter up to date and looking good.",
        "matching_skills": [
          "Using design tools",
          "Writing clearly",
          "Attention to detail"
        ],
        "career_path": [
          "Content Editor",
          "Content Manager",
          "Head of Digital"
        ]
      },
      {
        "title": "Proofreader",
        "sector": "Publishing / Freelance",
        "description": "Check writing for mistakes. Often flexible and from home.",
        "matching_skills": [
          "Attention to detail",
          "Writing clearly",
          "Meeting deadlines"
        ],
        "career_path": [
          "Copy-editor",
          "Senior Editor",
          "Managing Editor"
        ]
      },
      {
        "title": "Creative Studio Assistant",
        "sector": "Design / Marketing",
        "description": "Support a design team with files, schedules and simple artwork.",
        "matching_skills": [
          "Creative eye",
          "Keeping things in order",
          "Using design tools"
        ],
        "career_path": [
          "Studio Coordinator",
          "Studio Manager",
          "Operations Director"
        ]
      },
      {
        "title": "Office Administrator",
        "sector": "Various",
        "description": "Look after bookings, letters, documents and the day-to-day running of an office.",
        "matching_skills": [
          "Planning",
          "Keeping things in order",
          "Good presentation"
        ],
        "career_path": [
          "Senior Administrator",
          "Office Manager",
          "Operations Manager"
        ]
      },
      {
        "title": "Events Assistant",
        "sector": "Events / Arts",
        "description": "Help with bookings, guest lists, signs and set-up.",
        "matching_skills": [
          "Planning",
          "Good presentation",
          "Meeting deadlines"
        ],
        "career_path": [
          "Events Coordinator",
          "Events Manager",
          "Head of Events"
        ]
      }
    ],
    "cv_bullets": [
      "Creative and organised, with an eye for how things look and read",
      "Careful with details, and used to finishing things on time",
      "Able to plan ahead and keep documents and files in order",
      "Comfortable using design or office software"
    ],
    "weeks": [
      {
        "action": "Write down something you planned and presented well. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'office administrator' and 'digital content assistant' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
  SC: {
    "skills": [
      "Being organised",
      "Listening",
      "Clear communication",
      "Looking after people",
      "Keeping records",
      "Patience",
      "Planning appointments",
      "Discretion"
    ],
    "jobs": [
      {
        "title": "Receptionist",
        "sector": "Health / Education / Various",
        "description": "Welcome people, answer calls and book appointments.",
        "matching_skills": [
          "Clear communication",
          "Planning appointments",
          "Patience"
        ],
        "career_path": [
          "Senior Receptionist",
          "Office Manager",
          "Practice Manager"
        ]
      },
      {
        "title": "School Administrator",
        "sector": "Education",
        "description": "Help parents, pupils and staff, and keep the school office running. Often term time only.",
        "matching_skills": [
          "Being organised",
          "Listening",
          "Discretion"
        ],
        "career_path": [
          "Senior Administrator",
          "Office Manager",
          "School Business Manager"
        ]
      },
      {
        "title": "Customer Service Adviser",
        "sector": "Various",
        "description": "Answer questions and put things right by phone, email or in person. Some roles are from home.",
        "matching_skills": [
          "Listening",
          "Clear communication",
          "Patience"
        ],
        "career_path": [
          "Team Leader",
          "Customer Service Manager",
          "Head of Customer Service"
        ]
      },
      {
        "title": "Medical Secretary",
        "sector": "NHS / Healthcare",
        "description": "Type letters, arrange clinics and be a friendly voice for patients.",
        "matching_skills": [
          "Keeping records",
          "Planning appointments",
          "Discretion"
        ],
        "career_path": [
          "Senior Medical Secretary",
          "Service Coordinator",
          "Service Manager"
        ]
      },
      {
        "title": "Charity Administrator",
        "sector": "Charity",
        "description": "Support volunteers, events and donors with good, steady organisation.",
        "matching_skills": [
          "Being organised",
          "Looking after people",
          "Keeping records"
        ],
        "career_path": [
          "Charity Officer",
          "Operations Manager",
          "Charity Manager"
        ]
      }
    ],
    "cv_bullets": [
      "Organised and approachable, with experience of looking after people and paperwork",
      "Listens carefully and explains things clearly",
      "Able to juggle appointments, messages and other people's needs",
      "Trusted with private information"
    ],
    "weeks": [
      {
        "action": "Write down a time you kept several things organised for other people. Three sentences is enough",
        "why": "This is the story you'll use in your CV, your letter and your interview"
      },
      {
        "action": "Search Reed for 'receptionist' and 'school administrator' near you, and save five adverts you like the look of",
        "why": "Adverts show you which words employers use, and what they pay today"
      },
      {
        "action": "Choose one saved advert and underline every skill it asks for. Tick the ones you already have",
        "why": "Most people have more ticks than they expect"
      },
      {
        "action": "Rewrite your starter lines above in your own words, with a real detail in each one",
        "why": "A detail like 'every Saturday for two years' is easier to believe than a big claim"
      },
      {
        "action": "Ask someone who knows you to read your CV, and to tell you what you've left out",
        "why": "Other people notice things you take for granted"
      },
      {
        "action": "Apply for two jobs. Send them even if they don't feel perfect",
        "why": "Each one makes the next easier"
      }
    ]
  },
};

// Match whole words and their everyday endings, so "art" finds "arts" but not "party".
function hasWord(text, kw) {
  const safe = kw.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-z])" + safe + "(s|es|ed|ing|er|ers)?(?![a-z])").test(text);
}

function scoreHolland(inputs) {
  // The place you want to work isn't an interest (Reading is a town as well as a hobby).
  const answers = Object.entries(inputs).filter(([key, value]) => key !== "location" && value);
  const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const [key, value] of answers) {
    const text = value.toLowerCase();
    const weight = { work: 2, community: 1.5, tech: 1.5 }[key] || 1; // what you've done for others counts more than a hobby
    for (const [type, keywords] of Object.entries(HOLLAND_KEYWORDS)) {
      const found = [...new Set(keywords)].filter(kw => hasWord(text, kw));
      // "event" and "events" are the same thing, so count it once.
      const counted = found.filter(kw => !found.some(other => other !== kw && kw.startsWith(other) && /^(s|es|ed|ing|er|ers)$/.test(kw.slice(other.length))));
      for (const kw of counted) scores[type] += kw.split(" ").length * weight;
    }
  }
  return scores;
}

function getTopTypes(scores) {
  return Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([type]) => type);
}

function getProfile(top1, top2) {
  return CAREER_PROFILES[top1 + top2] || CAREER_PROFILES[top2 + top1];
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function reedUrl(title, location) {
  const place = slug(location || "");
  return `https://www.reed.co.uk/jobs/${slug(title)}-jobs${place && place !== "remote" ? `-in-${place}` : ""}`;
}

function buildResults(inputs) {
  const scores = scoreHolland(inputs);
  if (Object.values(scores).every(score => score === 0)) return { empty: true };
  const [top1, top2] = getTopTypes(scores);
  const profile = getProfile(top1, top2);
  return {
    holland_top: [top1, top2],
    holland_scores: scores,
    skills: profile.skills,
    cv_bullets: profile.cv_bullets,
    jobs: profile.jobs.map(job => (Object.assign({}, job, { live_jobs: [], reed_url: reedUrl(job.title, inputs.location) }))),
    weeks: profile.weeks
  };
}

export { CAREER_PROFILES, scoreHolland, getTopTypes, getProfile, reedUrl, slug, buildResults };
