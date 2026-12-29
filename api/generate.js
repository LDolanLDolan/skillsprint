// SkillSprint - api/generate.js
// Optional. If you host this and set REED_API_KEY, live Reed adverts are added to the results.

import { buildResults, reedUrl, slug } from "../src/engine.js";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { inputs, location } = req.body || {};
  if (!inputs) return res.status(400).json({ error: "Missing inputs" });

  const results = buildResults({ ...inputs, location: location || inputs.location });
  const REED_API_KEY = process.env.REED_API_KEY;
  if (results.empty || !REED_API_KEY) return res.status(200).json(results);

  const searchLocation = location || "London";
  results.jobs = await Promise.all(results.jobs.map(async (job) => {
    try {
      const credentials = Buffer.from(`${REED_API_KEY}:`).toString("base64");
      const url = `https://www.reed.co.uk/api/1.0/search?keywords=${encodeURIComponent(job.title)}&locationName=${encodeURIComponent(searchLocation)}&resultsToTake=3`;
      const reedRes = await fetch(url, { headers: { "Authorization": `Basic ${credentials}` } });
      const reedData = await reedRes.json();
      const live_jobs = (reedData.results || []).slice(0, 3).map(j => ({
        id: j.jobId,
        title: j.jobTitle,
        employer: j.employerName,
        location: j.locationName,
        salary: j.minimumSalary && j.maximumSalary
          ? `£${Math.round(j.minimumSalary / 1000)}k – £${Math.round(j.maximumSalary / 1000)}k`
          : "Salary not listed",
        url: `https://www.reed.co.uk/jobs/${slug(j.jobTitle)}/${j.jobId}`
      }));
      return { ...job, live_jobs };
    } catch {
      return { ...job, live_jobs: [], reed_url: reedUrl(job.title, searchLocation) };
    }
  }));
  return res.status(200).json(results);
}
