import { useState, useRef, useEffect } from "react";
import { buildResults } from "./engine";

const STEPS = [
  { id: "sport", emoji: "⚡", label: "Sport & Physical", question: "What sport or physical activity do you do?", placeholder: "e.g. boxing, yoga, running, dance, football, swimming...", hint: "Even if you just go to the gym or keep fit classes — that counts." },
  { id: "creative", emoji: "🎭", label: "Creative & Performance", question: "Any creative or performance work?", placeholder: "e.g. acting, writing, music, photography, directing, podcasting...", hint: "Amateur, professional, or anything in between — include it all." },
  { id: "community", emoji: "🤝", label: "Caring & Community", question: "Any caring, volunteering, or community involvement?", placeholder: "e.g. mentoring, charity work, caring for a family member, running events...", hint: "Unpaid work still builds real skills. Don't leave this blank." },
  { id: "tech", emoji: "💻", label: "Tech & Digital", question: "What tech or digital things do you use or build?", placeholder: "e.g. Python, spreadsheets, social media, video editing, websites, apps...", hint: "Include tools you use regularly even if you don't consider yourself technical." },
  { id: "interests", emoji: "🧠", label: "Interests & Hobbies", question: "How do you spend your own time and money?", placeholder: "e.g. reading history, cooking, gaming, travel, languages, investing...", hint: "What you choose to do for free says a lot about what you're good at." },
  { id: "work", emoji: "💼", label: "Work Experience", question: "Any work experience, however small or informal?", placeholder: "e.g. retail, admin, tutoring, freelance projects, internships...", hint: "Part-time work, babysitting, market stalls — all of it counts." },
  { id: "location", emoji: "📍", label: "Location", question: "Where would you like to work?", placeholder: "e.g. Oxford, London, Manchester, remote...", hint: "A town or city is fine. We'll use this to search for jobs near you." }
];

const HOLLAND_LABELS = {
  R: "Realistic", I: "Investigative", A: "Artistic",
  S: "Social", E: "Enterprising", C: "Conventional"
};

const HOLLAND_DESC = {
  R: "Practical, hands-on, physical",
  I: "Analytical, research-driven, curious",
  A: "Creative, expressive, original",
  S: "Caring, communicative, community-focused",
  E: "Leadership, persuasion, commercial",
  C: "Organised, systematic, detail-oriented"
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0d1117; color: #e6edf3; font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; min-height: 100vh; }
  .app { min-height: 100vh; background: #0d1117; }
  .header { padding: 20px 32px; border-bottom: 1px solid #21262d; display: flex; align-items: center; justify-content: space-between; }
  .logo { font-size: 20px; font-weight: 800; letter-spacing: -0.5px; color: #f0fdf4; }
  .logo span { color: #4ade80; }
  .step-counter { font-size: 13px; color: #8b949e; font-weight: 500; }
  .progress-bar { height: 3px; background: #21262d; }
  .progress-fill { height: 100%; background: linear-gradient(90deg, #4ade80, #22d3ee); transition: width 0.4s ease; border-radius: 0 2px 2px 0; }
  .container { max-width: 680px; margin: 0 auto; padding: 48px 24px; }
  .landing { text-align: center; padding: 80px 24px; max-width: 600px; margin: 0 auto; }
  .eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #4ade80; margin-bottom: 20px; }
  .landing h1 { font-size: clamp(32px, 6vw, 52px); font-weight: 800; line-height: 1.1; letter-spacing: -1.5px; color: #f0fdf4; margin-bottom: 16px; }
  .landing h1 em { font-style: normal; color: #4ade80; }
  .landing p { font-size: 17px; color: #8b949e; line-height: 1.6; margin-bottom: 36px; }
  .btn-primary { background: #4ade80; color: #0d1117; border: none; padding: 14px 32px; border-radius: 8px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.15s; display: inline-block; font-family: inherit; }
  .btn-primary:hover { background: #86efac; transform: translateY(-1px); }
  .btn-secondary { background: transparent; color: #8b949e; border: 1px solid #30363d; padding: 12px 24px; border-radius: 8px; font-size: 15px; font-weight: 500; cursor: pointer; transition: all 0.15s; font-family: inherit; }
  .btn-secondary:hover { border-color: #8b949e; color: #e6edf3; }
  .step-card { background: #161b22; border: 1px solid #21262d; border-radius: 16px; padding: 40px; }
  .step-emoji { font-size: 36px; margin-bottom: 14px; display: block; }
  .step-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #4ade80; margin-bottom: 6px; }
  .step-question { font-size: 22px; font-weight: 700; color: #f0fdf4; margin-bottom: 6px; letter-spacing: -0.4px; line-height: 1.3; }
  .step-hint { font-size: 13px; color: #9aa4b2; margin-bottom: 20px; line-height: 1.5; }
  .step-input { width: 100%; background: #0d1117; border: 1px solid #30363d; border-radius: 10px; padding: 14px 16px; font-size: 15px; color: #e6edf3; font-family: inherit; resize: vertical; min-height: 90px; transition: border-color 0.15s; outline: none; }
  .step-input:focus { border-color: #4ade80; }
  .step-input::placeholder { color: #4a5568; }
  .step-nav { display: flex; justify-content: space-between; align-items: center; margin-top: 20px; }
  .skip-link { font-size: 13px; color: #4a5568; cursor: pointer; background: none; border: none; font-family: inherit; padding: 0; }
  .skip-link:hover { color: #8b949e; }
  .processing { text-align: center; padding: 80px 24px; }
  .spinner { width: 44px; height: 44px; border: 3px solid #21262d; border-top-color: #4ade80; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 20px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .processing h2 { font-size: 22px; font-weight: 700; color: #f0fdf4; margin-bottom: 8px; }
  .processing p { color: #8b949e; font-size: 15px; }
  .results-section { margin-bottom: 40px; }
  .results-section h2 { font-size: 19px; font-weight: 700; color: #f0fdf4; margin-bottom: 4px; letter-spacing: -0.3px; }
  .section-desc { font-size: 13px; color: #8b949e; margin-bottom: 18px; line-height: 1.5; }
  .holland-card { background: #161b22; border: 1px solid #21262d; border-radius: 12px; padding: 20px 24px; display: flex; gap: 16px; margin-bottom: 10px; align-items: flex-start; }
  .holland-badge { background: #1e3a2f; color: #4ade80; border: 1px solid #2d5a3d; padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 700; white-space: nowrap; }
  .holland-info h3 { font-size: 15px; font-weight: 600; color: #f0fdf4; margin-bottom: 2px; }
  .holland-info p { font-size: 13px; color: #8b949e; }
  .skill-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
  .skill-tag { background: #1e3a2f; color: #4ade80; border: 1px solid #2d5a3d; padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 500; animation: popIn 0.3s ease forwards; opacity: 0; transform: scale(0.85); }
  @keyframes popIn { to { opacity: 1; transform: scale(1); } }
  .cv-bullets { background: #161b22; border: 1px solid #21262d; border-radius: 12px; padding: 22px; }
  .cv-bullet { display: flex; gap: 12px; margin-bottom: 14px; line-height: 1.6; font-size: 14px; color: #c9d1d9; }
  .cv-bullet:last-child { margin-bottom: 0; }
  .cv-bullet-dot { color: #4ade80; flex-shrink: 0; margin-top: 2px; font-weight: 700; }
  .copy-btn { background: transparent; border: 1px solid #30363d; color: #8b949e; padding: 7px 16px; border-radius: 6px; font-size: 13px; cursor: pointer; margin-top: 14px; font-family: inherit; transition: all 0.15s; }
  .copy-btn:hover { border-color: #4ade80; color: #4ade80; }
  .job-card { background: #161b22; border: 1px solid #21262d; border-radius: 12px; padding: 20px 24px; margin-bottom: 12px; }
  .job-title { font-size: 16px; font-weight: 600; color: #f0fdf4; margin-bottom: 2px; }
  .job-sector { font-size: 13px; color: #8b949e; margin-bottom: 4px; }
  .job-salary { font-size: 13px; color: #f78166; font-weight: 600; margin-bottom: 10px; }
  .job-desc { font-size: 14px; color: #8b949e; line-height: 1.6; margin-bottom: 12px; }
  .job-skills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .job-skill-tag { background: #1c2333; color: #58a6ff; border: 1px solid #1f3358; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
  .career-path { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
  .career-step-role { background: #161b22; border: 1px solid #21262d; color: #c9d1d9; padding: 3px 10px; border-radius: 6px; font-size: 12px; font-weight: 500; }
  .career-first { background: #1e3a2f; color: #4ade80; border: 1px solid #2d5a3d; }
  .career-arrow { color: #4ade80; font-size: 11px; }
  .live-jobs-label { font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #9aa4b2; margin-bottom: 8px; }
  .live-job-item { background: #0d1117; border: 1px solid #21262d; border-radius: 8px; padding: 12px 14px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
  .live-job-info .live-job-title { font-size: 14px; font-weight: 600; color: #e6edf3; margin-bottom: 2px; }
  .live-job-info .live-job-employer { font-size: 12px; color: #8b949e; }
  .live-job-info .live-job-location { font-size: 12px; color: #9aa4b2; }
  .live-job-salary { font-size: 12px; color: #f78166; font-weight: 600; white-space: nowrap; }
  .reed-link { display: inline-block; margin-top: 4px; font-size: 12px; color: #58a6ff; text-decoration: none; }
  .reed-link:hover { text-decoration: underline; }
  .search-reed-btn { display: inline-block; margin-top: 10px; font-size: 13px; color: #58a6ff; text-decoration: none; border: 1px solid #1f3358; padding: 6px 14px; border-radius: 6px; transition: all 0.15s; }
  .search-reed-btn:hover { background: #1c2333; }
  .week-item { display: flex; gap: 14px; margin-bottom: 16px; align-items: flex-start; }
  .week-number { background: #1e3a2f; color: #4ade80; border: 1px solid #2d5a3d; width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
  .week-action { font-size: 15px; color: #c9d1d9; line-height: 1.5; font-weight: 500; }
  .week-why { font-size: 13px; color: #9aa4b2; margin-top: 2px; line-height: 1.4; }
  .divider { height: 1px; background: #21262d; margin: 36px 0; }
  .error-box { background: #1a0f0f; border: 1px solid #5a2020; border-radius: 10px; padding: 14px 18px; color: #f87171; font-size: 14px; line-height: 1.6; margin-bottom: 20px; }
  .restart-btn { background: transparent; border: 1px solid #30363d; color: #8b949e; padding: 10px 20px; border-radius: 8px; font-size: 14px; cursor: pointer; font-family: inherit; transition: all 0.15s; }
  .landing h1 { text-wrap: balance; }
  .note { font-size: 14px !important; margin-top: 18px; }
  button:focus-visible, a:focus-visible, textarea:focus-visible { outline: 3px solid #4ade80; outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; animation-delay: 0s !important; } }
  .restart-btn:hover { border-color: #4ade80; color: #4ade80; }
`;

export default function SkillSprint() {
  const [screen, setScreen] = useState("landing");
  const [currentStep, setCurrentStep] = useState(0);
  const [inputs, setInputs] = useState({ sport: "", creative: "", community: "", tech: "", interests: "", work: "", location: "" });
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const progress = screen === "steps" ? (currentStep / STEPS.length) * 100
    : screen === "processing" || screen === "results" ? 100 : 0;

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
    else generateResults();
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
    else setScreen("landing");
  };

  const top = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); if (screen === "results" && top.current) top.current.focus(); }, [screen, currentStep]);

  const generateResults = async () => {
    setScreen("processing");
    setError(null);
    let data = null;
    // A hosted copy with a Reed key can add live adverts. The GitHub page works it all out right here.
    if (!window.location.hostname.endsWith("github.io")) {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ inputs, location: inputs.location })
        });
        if (response.ok && (response.headers.get("content-type") || "").includes("json")) data = await response.json();
      } catch { /* no server, so carry on without it */ }
    }
    if (!data) data = buildResults(inputs);
    if (data.empty) {
      setError("We couldn't find enough to go on yet. Go back and add a few everyday words, like gardening, looking after children, or working in a shop.");
      setScreen("steps");
      return;
    }
    setResults(data);
    setScreen("results");
  };

  const copyBullets = () => {
    if (!results) return;
    navigator.clipboard.writeText(results.cv_bullets.map(b => `• ${b}`).join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="logo">Skill<span>Sprint</span></div>
          {screen === "steps" && <div className="step-counter">{currentStep + 1} of {STEPS.length}</div>}
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {screen === "landing" && (
          <div className="landing">
            <div className="eyebrow">Your life → Your career</div>
            <h1>Your skills are hiding in <em>what you already do.</em></h1>
            <p>SkillSprint maps your real-life activities to a career profile using a well-known careers model, then points you to jobs near you on Reed. You don't need a CV to start.</p>
            <button className="btn-primary" onClick={() => setScreen("steps")}>Find my skills →</button>
            <p className="note">Seven quick questions. It's free, and there's nothing to sign up for.{window.location.hostname.endsWith("github.io") ? " What you type stays on your device." : ""}</p>
          </div>
        )}

        {screen === "steps" && (
          <div className="container">
            {error && <div className="error-box" role="alert">{error}</div>}
            <div className="step-card">
              <span className="step-emoji">{STEPS[currentStep].emoji}</span>
              <div className="step-label">{STEPS[currentStep].label}</div>
              <div className="step-question">{STEPS[currentStep].question}</div>
              <div className="step-hint">{STEPS[currentStep].hint}</div>
              <textarea
                className="step-input"
                aria-label={STEPS[currentStep].question}
                placeholder={STEPS[currentStep].placeholder}
                value={inputs[STEPS[currentStep].id]}
                onChange={e => setInputs({ ...inputs, [STEPS[currentStep].id]: e.target.value })}
                autoFocus
              />
              <div className="step-nav">
                <button className="btn-secondary" onClick={handleBack}>{currentStep === 0 ? "← Back" : "← Previous"}</button>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {!inputs[STEPS[currentStep].id] && (
                    <button className="skip-link" onClick={handleNext}>Skip</button>
                  )}
                  <button className="btn-primary" onClick={handleNext}>
                    {currentStep === STEPS.length - 1 ? "Generate →" : "Next →"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {screen === "processing" && (
          <div className="processing">
            <div className="spinner" />
            <h2>Building your profile...</h2>
            <p>Matching what you do to career types.</p>
          </div>
        )}

        {screen === "results" && results && (
          <div className="container">

            {/* Holland Code */}
            <div className="results-section">
              <h2 ref={top} tabIndex={-1} style={{ outline: "none" }}>Your career type</h2>
              <div className="section-desc">Based on John Holland's career types. It's a starting point for ideas, not a test, and it only knows what you typed.</div>
              {results.holland_top.map((code, i) => (
                <div key={i} className="holland-card">
                  <div className="holland-badge">{code} — {HOLLAND_LABELS[code]}</div>
                  <div className="holland-info">
                    <h3>{HOLLAND_LABELS[code]}</h3>
                    <p>{HOLLAND_DESC[code]}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="divider" />

            {/* Skills */}
            <div className="results-section">
              <h2>Your skills</h2>
              <div className="section-desc">People who enjoy these kinds of things often have these skills. Which ones sound like you?</div>
              <div className="skill-cloud">
                {results.skills.map((skill, i) => (
                  <div key={i} className="skill-tag" style={{ animationDelay: `${i * 50}ms` }}>{skill}</div>
                ))}
              </div>
            </div>

            <div className="divider" />

            {/* CV Bullets */}
            <div className="results-section">
              <h2>Starter lines for your CV</h2>
              <div className="section-desc">Only keep the ones that are true for you. Then add a real detail to each: how often, how long, or what changed because of you.</div>
              <div className="cv-bullets">
                {results.cv_bullets.map((bullet, i) => (
                  <div key={i} className="cv-bullet">
                    <span className="cv-bullet-dot">▸</span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              <button className="copy-btn" onClick={copyBullets}>{copied ? "✓ Copied!" : "Copy these lines"}</button>
            </div>

            <div className="divider" />

            {/* Jobs */}
            <div className="results-section">
              <h2>Jobs to look at</h2>
              <div className="section-desc">Ideas that fit your career type. Follow the links to see real adverts{inputs.location ? ` near ${inputs.location}` : ""}, with today's pay.</div>
              {results.jobs.map((job, i) => (
                <div key={i} className="job-card">
                  <div className="job-title">{job.title}</div>
                  <div className="job-sector">{job.sector}</div>
                  <div className="job-desc">{job.description}</div>
                  <div className="job-skills">
                    {job.matching_skills.map((s, j) => (
                      <span key={j} className="job-skill-tag">{s}</span>
                    ))}
                  </div>
                  <div className="career-path">
                    <span className="career-step-role career-first">{job.title}</span>
                    {(job.career_path || []).map((role, k) => (
                      <span key={k} style={{ display: "contents" }}>
                        <span className="career-arrow">→</span>
                        <span className="career-step-role">{role}</span>
                      </span>
                    ))}
                  </div>

                  {/* Live Reed Jobs */}
                  {job.live_jobs && job.live_jobs.length > 0 ? (
                    <>
                      <div className="live-jobs-label">Live on Reed now</div>
                      {job.live_jobs.map((lj, k) => (
                        <div key={k} className="live-job-item">
                          <div className="live-job-info">
                            <div className="live-job-title">{lj.title}</div>
                            <div className="live-job-employer">{lj.employer}</div>
                            <div className="live-job-location">{lj.location}</div>
                            <a className="reed-link" href={lj.url} target="_blank" rel="noreferrer">View on Reed →</a>
                          </div>
                          <div className="live-job-salary">{lj.salary}</div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <a
                      className="search-reed-btn"
                      href={job.reed_url || `https://www.reed.co.uk/jobs/${encodeURIComponent(job.title.toLowerCase().replace(/ /g,"-"))}-jobs`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Search Reed for {job.title} jobs →
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="divider" />

            {/* 6-week plan */}
            <div className="results-section">
              <h2>Your 6-week plan</h2>
              <div className="section-desc">One small thing to do each week.</div>
              {results.weeks.map((week, i) => (
                <div key={i} className="week-item">
                  <div className="week-number">W{i + 1}</div>
                  <div>
                    <div className="week-action">{week.action}</div>
                    <div className="week-why">{week.why}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", paddingTop: 16, paddingBottom: 40 }}>
              <button className="restart-btn" onClick={() => {
                setInputs({ sport: "", creative: "", community: "", tech: "", interests: "", work: "", location: "" });
                setCurrentStep(0);
                setResults(null);
                setScreen("landing");
              }}>Start again</button>
            </div>

          </div>
        )}
      </div>
    </>
  );
}