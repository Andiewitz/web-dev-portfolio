import { useState, type FormEvent } from "react";
import { buildInquiryMailto, CONTRA_URL, INQUIRY_EMAIL, LINKEDIN_URL } from "@/lib/projectInquiry";

const services = [
  "Landing page",
  "Small business website",
  "React / Next.js frontend fixes",
  "Design to React",
  "Other website work",
];

export default function ProjectInquiry() {
  const [project, setProject] = useState(services[0]);
  const [website, setWebsite] = useState("");
  const [brief, setBrief] = useState("");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brief.trim()) return;
    window.location.href = buildInquiryMailto({ project, website, brief });
  }

  return (
    <form id="inquiry" className="project-inquiry" onSubmit={prepareEmail} aria-labelledby="inquiry-heading" aria-describedby="inquiry-help">
      <h3 id="inquiry-heading">Prepare your email</h3>
      <p id="inquiry-help">Fill in a few details to open an email draft. Nothing is sent until you send it in your email app.</p>
      <label htmlFor="inquiry-project">What do you need?</label>
      <select id="inquiry-project" value={project} onChange={(event) => setProject(event.target.value)}>
        {services.map((service) => <option key={service}>{service}</option>)}
      </select>
      <label htmlFor="inquiry-website">Existing website or design link (optional)</label>
      <input id="inquiry-website" type="text" maxLength={200} value={website} onChange={(event) => setWebsite(event.target.value)} placeholder="https://..." />
      <label htmlFor="inquiry-brief">A short project brief</label>
      <textarea id="inquiry-brief" rows={4} required maxLength={600} value={brief}
        onChange={(event) => { setBrief(event.target.value); event.target.setCustomValidity(event.target.value.trim() ? "" : "Please enter a short project brief."); }}
        placeholder="What are you building or fixing? What should it do?" />
      <button type="submit" className="hero-action hero-action--secondary">Prepare email</button>
      <p className="inquiry-alternative">
        Prefer another way? <a href={"mailto:" + INQUIRY_EMAIL}>Email me directly</a>,{" "}
        <a href={CONTRA_URL} target="_blank" rel="noopener noreferrer">message me on Contra</a> or{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
      </p>
      <p className="inquiry-address">{INQUIRY_EMAIL}</p>
    </form>
  );
}
