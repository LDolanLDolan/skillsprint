import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import { buildResults, CAREER_PROFILES } from "./engine";

test("shows the first page and starts", () => {
  window.scrollTo = () => {};
  render(<App />);
  fireEvent.click(screen.getByText(/find my skills/i));
  expect(screen.getByText(/what sport or physical activity/i)).toBeInTheDocument();
});

test("every pair of career types has its own complete profile", () => {
  const types = ["R", "I", "A", "S", "E", "C"];
  types.forEach((a, i) => types.slice(i + 1).forEach(b => {
    const p = CAREER_PROFILES[a + b] || CAREER_PROFILES[b + a];
    expect(p).toBeDefined();
    expect([p.skills.length, p.jobs.length, p.cv_bullets.length, p.weeks.length]).toEqual([8, 5, 4, 6]);
    p.jobs.forEach(j => j.matching_skills.forEach(s => expect(p.skills).toContain(s)));
  }));
});

test("caring and office work leads to people and admin jobs", () => {
  const r = buildResults({ work: "office admin, answering phones", community: "caring for my mum", location: "Leeds" });
  expect(r.holland_top.slice().sort()).toEqual(["C", "S"]);
  expect(r.jobs[0].title).toBe("Receptionist");
  expect(r.jobs[0].reed_url).toBe("https://www.reed.co.uk/jobs/receptionist-jobs-in-leeds");
});

test("town names and parts of words are not counted", () => {
  expect(buildResults({ location: "Reading" }).empty).toBe(true);
  expect(buildResults({ interests: "parties at the start of term" }).empty).toBe(true);
});

test("someone going back to work after raising children gets people and admin jobs", () => {
  const r = buildResults({ sport: "walking and gardening", community: "looking after my children, helping at the school fair", tech: "emails and spreadsheets", interests: "baking", work: "office reception ten years ago" });
  expect(r.holland_top.slice().sort()).toEqual(["C", "S"]);
});
