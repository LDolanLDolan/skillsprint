// SkillSprint - api/generate.js
// Holland Code scoring engine + Reed API job search

const HOLLAND_KEYWORDS = {
  R: [
    "sport","gym","fitness","boxing","running","cycling","swimming","football","rugby",
    "basketball","climbing","hiking","martial arts","dance","yoga","pilates","keep fit",
    "physical","outdoor","build","fix","repair","craft","woodwork","mechanics","cook",
    "cooking","garden","gardening","practical","hands on","hardware","construction"
  ],
  I: [
    "research","science","biology","chemistry","physics","maths","mathematics","statistics",
    "data","analysis","investigate","experiment","read","reading","study","history",
    "psychology","philosophy","genetics","medicine","health","medical","tech","technology",
    "python","code","coding","programming","bioinformatics","genomics","algorithm",
    "machine learning","AI","artificial intelligence","sql","spreadsheet","excel"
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
    "support worker","social work","education","tutor","tutoring"
  ],
  E: [
    "lead","leading","leadership","manage","managing","organise","organising","event",
    "events","sell","selling","sales","business","entrepreneur","startup","freelance",
    "pitch","present","presenting","negotiate","campaign","market","marketing","promote",
    "promotion","captain","president","chair","committee","society","club","project",
    "initiative","hustle","network","networking","brand","influence","sponsor"
  ],
  C: [
    "admin","administration","data entry","spreadsheet","excel","finance","accounts",
    "bookkeeping","schedule","scheduling","plan","planning","organise","filing","record",
    "records","systematic","detail","accurate","compliance","legal","audit","report",
    "reporting","logistics","operations","process","procedure","coordinate","coordination",
    "PA","assistant","secretary","office","receptionist","customer service"
  ]
};

const CAREER_PROFILES = {
  RI: {
    skills: ["Technical analysis","Data interpretation","Problem solving","Physical coordination","Systematic thinking","Research methodology","Attention to detail","Quantitative reasoning"],
    jobs: [
      { title: "Data Analyst", sector: "Technology / Finance", salary: "£25,000 – £35,000", description: "Analyse datasets to find patterns and inform business decisions. Your combination of technical aptitude and methodical thinking is exactly what employers look for.", matching_skills: ["Data interpretation","Quantitative reasoning","Systematic thinking"], career_path: ["Senior Analyst","Data Science Manager","Head of Data"] },
      { title: "Laboratory Technician", sector: "Science / Healthcare", salary: "£22,000 – £28,000", description: "Support scientific research through careful measurement, testing and recording. Suits people who are both practically capable and analytically minded.", matching_skills: ["Research methodology","Attention to detail","Problem solving"], career_path: ["Senior Technician","Research Scientist","Lab Manager"] },
      { title: "GIS Analyst", sector: "Environment / Government", salary: "£24,000 – £32,000", description: "Map and analyse geographical data for planning, environment or logistics. A growing field combining spatial thinking with data skills.", matching_skills: ["Technical analysis","Data interpretation","Systematic thinking"], career_path: ["Senior GIS Analyst","Spatial Data Manager","Head of Geospatial"] },
      { title: "Sports Scientist", sector: "Sport / Health", salary: "£22,000 – £30,000", description: "Apply science to improve athletic performance and wellbeing. Bridges your physical and analytical interests directly.", matching_skills: ["Research methodology","Physical coordination","Quantitative reasoning"], career_path: ["Lead Sports Scientist","Performance Director","Head of Science"] },
      { title: "Quality Assurance Analyst", sector: "Technology", salary: "£24,000 – £32,000", description: "Test software and systems to ensure they work correctly. Methodical, technical, and practical — a strong fit for your profile.", matching_skills: ["Systematic thinking","Attention to detail","Technical analysis"], career_path: ["QA Lead","QA Manager","Head of Engineering Quality"] }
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
      { title: "Production Assistant", sector: "Theatre / Film", salary: "£20,000 – £28,000", description: "Build and design physical environments for performance. Directly combines your creative and practical capabilities.", matching_skills: ["Physical creativity","Spatial awareness","Hands-on making"], career_path: ["Production Manager","Executive Producer","Creative Director"] },
      { title: "Personal Trainer", sector: "Health / Fitness", salary: "£22,000 – £35,000", description: "Coach others through physical transformation using both practical expertise and communication skills.", matching_skills: ["Physical coordination","Performance discipline","Body awareness"], career_path: ["Head PT","Gym Manager","Fitness Business Owner"] },
      { title: "UX Designer", sector: "Technology", salary: "£26,000 – £38,000", description: "Design digital experiences that feel intuitive and human. Physical spatial awareness translates surprisingly well to screen layout.", matching_skills: ["Spatial awareness","Visual communication","Creative problem solving"], career_path: ["Senior UX Designer","UX Lead","Head of Design"] },
      { title: "Photographer", sector: "Creative / Media", salary: "£22,000 – £32,000", description: "Capture images and video for brands, events or editorial. Technical and creative in equal measure.", matching_skills: ["Visual communication","Creative problem solving","Craft and making"], career_path: ["Senior Photographer","Creative Lead","Art Director"] },
      { title: "Community Arts Worker", sector: "Charity / Education", salary: "£22,000 – £27,000", description: "Deliver creative workshops and projects in community settings. Combines physical, creative and social dimensions.", matching_skills: ["Performance discipline","Creative problem solving","Physical creativity"], career_path: ["Arts Programme Manager","Head of Community Engagement","Creative Director"] }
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
      { title: "Arts Therapist", sector: "Healthcare / Education", salary: "£24,000 – £35,000", description: "Use creative practice therapeutically with individuals and groups. A direct combination of your artistic and social strengths.", matching_skills: ["Creative facilitation","Empathy","Group dynamics"], career_path: ["Senior Arts Therapist","Clinical Lead","Head of Therapies"] },
      { title: "Communications Officer", sector: "Charity / NGO", salary: "£22,000 – £30,000", description: "Tell stories that inspire people to support a cause. Creative writing and social awareness are the core requirements.", matching_skills: ["Storytelling","Communication","Community engagement"], career_path: ["Senior Communications Manager","Head of Communications","Director of Engagement"] },
      { title: "Youth Worker", sector: "Education / Community", salary: "£22,000 – £28,000", description: "Support young people's development through activity, conversation and creative projects. High demand across the UK.", matching_skills: ["Empathy","Active listening","Group dynamics"], career_path: ["Senior Youth Worker","Youth Programme Manager","Head of Youth Services"] },
      { title: "Community Engagement Officer", sector: "Local Government / Charity", salary: "£24,000 – £30,000", description: "Connect organisations with the communities they serve through events, consultation and creative outreach.", matching_skills: ["Community engagement","Communication","Emotional intelligence"], career_path: ["Senior Engagement Manager","Head of Community","Director of Partnerships"] },
      { title: "Social Media Manager", sector: "Marketing / Charity", salary: "£22,000 – £30,000", description: "Build and run social channels for organisations that need to communicate with real warmth and creativity.", matching_skills: ["Storytelling","Communication","Creative facilitation"], career_path: ["Senior Social Media Manager","Head of Digital","Marketing Director"] }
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
      { title: "Research Assistant", sector: "Academia / Think Tank / NHS", salary: "£22,000 – £28,000", description: "Support research projects through literature review, data collection and analysis. Your intellectual curiosity and people skills make you a strong candidate.", matching_skills: ["Research and analysis","Critical thinking","Report writing"], career_path: ["Research Associate","Senior Researcher","Research Director"] },
      { title: "Psychological Wellbeing Practitioner", sector: "NHS / Mental Health", salary: "£26,000 – £32,000", description: "Deliver low-intensity psychological interventions. Requires both analytical and interpersonal capability in equal measure.", matching_skills: ["Active listening","Evidence-based thinking","Interpersonal insight"], career_path: ["Senior PWP","High Intensity Therapist","Clinical Lead"] },
      { title: "Policy Analyst", sector: "Government / Charity", salary: "£25,000 – £35,000", description: "Research and evaluate policies that affect people's lives. Combines rigorous analysis with genuine social concern.", matching_skills: ["Research and analysis","Data storytelling","Critical thinking"], career_path: ["Senior Policy Analyst","Policy Manager","Head of Policy"] },
      { title: "User Researcher", sector: "Technology / Public Sector", salary: "£28,000 – £38,000", description: "Understand how people use products and services through interviews, observation and data. A fast-growing, well-paid field.", matching_skills: ["Active listening","Interpersonal insight","Evidence-based thinking"], career_path: ["Senior User Researcher","Research Lead","Head of User Research"] },
      { title: "Health Data Analyst", sector: "NHS / Healthcare", salary: "£26,000 – £34,000", description: "Analyse patient and population data to improve health services. High demand across the NHS and health tech sector.", matching_skills: ["Research and analysis","Data storytelling","Critical thinking"], career_path: ["Senior Analyst","Analytics Manager","Head of Data"] }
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
      { title: "Fundraising Officer", sector: "Charity / NGO", salary: "£22,000 – £30,000", description: "Build relationships with donors and organisations to fund causes you believe in. Combines entrepreneurial drive with social purpose.", matching_skills: ["Persuasion","Stakeholder communication","Initiative"], career_path: ["Senior Fundraiser","Fundraising Manager","Director of Fundraising"] },
      { title: "Recruitment Consultant", sector: "Recruitment", salary: "£22,000 – £28,000 plus commission", description: "Match candidates to roles through relationship building and persuasion. High earning potential and fast progression for strong performers.", matching_skills: ["Leadership","Persuasion","Team coordination"], career_path: ["Senior Consultant","Principal Consultant","Managing Director"] },
      { title: "Business Development Executive", sector: "Various", salary: "£24,000 – £32,000", description: "Identify and pursue new commercial opportunities. Your combination of enterprise and social skills is the exact profile most BD roles hire for.", matching_skills: ["Initiative","Persuasion","Stakeholder communication"], career_path: ["BD Manager","Head of Sales","Commercial Director"] },
      { title: "Events Manager", sector: "Events / Charity / Corporate", salary: "£22,000 – £30,000", description: "Plan and deliver events from concept to execution. Requires both organisational leadership and people skills.", matching_skills: ["Project management","Community organising","Team coordination"], career_path: ["Senior Events Manager","Head of Events","Director of Operations"] },
      { title: "Social Enterprise Manager", sector: "Social Enterprise / Charity", salary: "£24,000 – £32,000", description: "Run organisations that combine commercial activity with social purpose. A growing sector with real momentum.", matching_skills: ["Leadership","Community organising","Initiative"], career_path: ["Director","CEO","Founder"] }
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
      { title: "Operations Coordinator", sector: "Various", salary: "£24,000 – £32,000", description: "Keep organisations running smoothly through systems, processes and coordination. High demand across every sector.", matching_skills: ["Organisational systems","Process improvement","Administrative precision"], career_path: ["Operations Manager","Head of Operations","COO"] },
      { title: "Project Coordinator", sector: "Technology / Consultancy / Finance", salary: "£25,000 – £35,000", description: "Support the delivery of projects through planning, tracking and communication. A well-paid entry point into project management.", matching_skills: ["Strategic planning","Organisational systems","Data management"], career_path: ["Project Manager","Senior PM","Programme Director"] },
      { title: "Business Analyst", sector: "Finance / Technology", salary: "£28,000 – £38,000", description: "Analyse business processes and recommend improvements. Requires both commercial instinct and systematic thinking.", matching_skills: ["Commercial awareness","Process improvement","Data management"], career_path: ["Senior BA","Lead Analyst","Head of Business Analysis"] },
      { title: "Finance Assistant", sector: "Finance / Accountancy", salary: "£22,000 – £28,000", description: "Support financial operations through accurate recording, reporting and analysis. Clear progression route into accountancy.", matching_skills: ["Budgeting","Administrative precision","Organisational systems"], career_path: ["Finance Officer","Finance Manager","CFO"] },
      { title: "HR Coordinator", sector: "HR / People Operations", salary: "£22,000 – £28,000", description: "Support people operations across recruitment, onboarding and employee relations. Organised, systematic and people-facing.", matching_skills: ["Data management","Organisational systems","Strategic planning"], career_path: ["HR Advisor","HR Manager","Head of People"] }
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
  }
};

function scoreHolland(inputs) {
  const text = Object.values(inputs).join(" ").toLowerCase();
  const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const [type, keywords] of Object.entries(HOLLAND_KEYWORDS)) {
    for (const kw of keywords) {
      if (text.includes(kw)) {
        scores[type] += kw.split(" ").length;
      }
    }
  }
  return scores;
}

function getTopTypes(scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([type]) => type);
}

function getProfile(top1, top2) {
  const key1 = top1 + top2;
  const key2 = top2 + top1;
  return CAREER_PROFILES[key1] || CAREER_PROFILES[key2] || CAREER_PROFILES["IS"];
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { inputs, location } = req.body || {};
  if (!inputs) return res.status(400).json({ error: "Missing inputs" });

  const scores = scoreHolland(inputs);
  const [top1, top2] = getTopTypes(scores);
  const profile = getProfile(top1, top2);

  const REED_API_KEY = process.env.REED_API_KEY;
  const searchLocation = location || "London";

  const jobsWithListings = await Promise.all(
    profile.jobs.map(async (job) => {
      if (!REED_API_KEY) {
        return {
          ...job,
          live_jobs: [],
          reed_url: `https://www.reed.co.uk/jobs/${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-jobs-in-${searchLocation.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        };
      }

      try {
        const credentials = Buffer.from(`${REED_API_KEY}:`).toString("base64");
        const url = `https://www.reed.co.uk/api/1.0/search?keywords=${encodeURIComponent(job.title)}&locationName=${encodeURIComponent(searchLocation)}&resultsToTake=3`;

        const reedRes = await fetch(url, {
          headers: { "Authorization": `Basic ${credentials}` }
        });

        const reedData = await reedRes.json();

        const live_jobs = (reedData.results || []).slice(0, 3).map(j => ({
          id: j.jobId,
          title: j.jobTitle,
          employer: j.employerName,
          location: j.locationName,
          salary: j.minimumSalary && j.maximumSalary
            ? `£${Math.round(j.minimumSalary / 1000)}k – £${Math.round(j.maximumSalary / 1000)}k`
            : "Salary not listed",
          url: `https://www.reed.co.uk/jobs/${j.jobTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}/${j.jobId}`
        }));

        return { ...job, live_jobs };

      } catch {
        return {
          ...job,
          live_jobs: [],
          reed_url: `https://www.reed.co.uk/jobs/${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-jobs-in-${searchLocation.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        };
      }
    })
  );

  return res.status(200).json({
    holland_top: [top1, top2],
    holland_scores: scores,
    skills: profile.skills,
    cv_bullets: profile.cv_bullets,
    jobs: jobsWithListings,
    weeks: profile.weeks
  });
};