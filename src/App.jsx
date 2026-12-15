import { useEffect, useState } from "react";

const projects = [
  {
    title: "SIEM Log Monitoring Lab",
    domain: "Detection",
    description: "Deployed Splunk Enterprise to monitor Ubuntu authentication logs, wrote SPL detections for SSH brute-force activity, and investigated a triggered high-severity alert through a documented six-step workflow.",
    tags: ["Splunk", "SPL", "Ubuntu", "Incident Response"],
    links: [{ label: "GitHub", href: "https://github.com/noeljabraham" }]
  },
  {
    title: "Self-Hosted Mesh VPN Exit Node",
    domain: "Network",
    description: "Deployed and hardened an Armbian-based Tailscale exit node for secure overseas routing, with Linux IP forwarding, persistent services, and SSH administration across six devices.",
    tags: ["Tailscale", "Armbian", "SSH", "Linux Networking"],
    links: []
  },
  {
    title: "Cloud Security Compliance Dashboard",
    domain: "Cloud",
    description: "Built plugin-based checks for AWS, Azure, and GCP misconfigurations mapped to CIS, SOC 2, HIPAA, and PCI-DSS, with risk scoring, drift detection, and Terraform remediation.",
    tags: ["AWS IAM", "Rust", "React", "PostgreSQL"],
    links: [{ label: "GitHub", href: "https://github.com/noeljabraham/Cloud-Security-Compliance-Dashboard" }]
  },
  {
    title: "LearnCyber",
    domain: "Education",
    description: "Created structured roadmaps across application, cloud, DevSecOps, network, and API security, with mobile-first filtering and dedicated career preparation.",
    tags: ["Next.js", "TypeScript", "AppSec", "DevSecOps"],
    links: [{ label: "Website", href: "https://blogno3l.vercel.app" }]
  },
  {
    title: "GAIL India Fleet App",
    domain: "Secure engineering",
    description: "Implemented role-based authentication for five user roles alongside live map tracking, background polling, and secure data-handling workflows validated with client stakeholders.",
    tags: ["RBAC", "Flutter", "API Security", "GovTech"],
    links: [{ label: "TestFlight", href: "https://testflight.apple.com/v1/invite/28da93f13e4847af85d09db7b60be05d835990509a7941c5acc944083b42c0f119303e0cf?ct=K2J53QC4V2&advp=10000&platform=ios" }]
  },
  {
    title: "Agartala Property Tax Platform",
    domain: "Secure engineering",
    description: "Built a municipal survey app with GIS layers, geo-tagged evidence capture, EXIF GPS metadata, and offline storage with multipart synchronization across multiple municipalities.",
    tags: ["Data Integrity", "GIS", "Flutter", "Offline Security"],
    links: []
  }
];

const experience = [
  {
    role: "Cybersecurity Researcher",
    company: "HackerOne",
    location: "Remote",
    date: "Nov 2026 – Present",
    summary: "Test in-scope web applications and REST APIs for security vulnerabilities and report findings responsibly."
  },
  {
    role: "Student Voice Leader",
    company: "Middlesex University Dubai",
    location: "Dubai, UAE",
    date: "Oct 2026 – Present",
    summary: "Represent 125 MSc students, bringing feedback and practical recommendations to faculty and university leadership."
  },
  {
    role: "Software Engineer",
    company: "Stesalit Systems Limited",
    location: "Kolkata, India",
    date: "Feb 2025 – Sep 2026",
    summary: "Secured APIs across 11 enterprise mobile apps serving 45,000+ users; reduced crashes by 93% and startup time from 4.0s to 0.5s."
  },
  {
    role: "Trainee",
    company: "Stesalit Systems Limited",
    location: "Kolkata, India",
    date: "Sep 2024 – Feb 2025",
    summary: "Contributed to IoT mobile app design, API integration, and device connectivity."
  },
  {
    role: "Mobile Application Developer Intern",
    company: "Zaburb Pvt Ltd",
    location: "Kerala, India · Remote",
    date: "Sep 2023 – Sep 2024",
    summary: "Developed secure REST APIs and a Flutter frontend serving 2,000+ users, protecting sensitive user data at rest and in transit."
  },
  {
    role: "Android Team Lead",
    company: "GDG on Campus AJCE",
    location: "Kerala, India",
    date: "Aug 2023 – Jun 2024",
    summary: "Led a four-person team delivering two applications and ran workshops on mobile development."
  },
  {
    role: "Python Full-Stack Developer Intern",
    company: "QSpiders",
    location: "Kochi, India",
    date: "Jun 2024 – Aug 2024",
    summary: "Built Python web application features and REST API integrations, working with SQL databases."
  }
];

const education = [
  {
    title: "MSc Cybersecurity",
    degree: "Cybersecurity and Emerging Threats",
    school: "Middlesex University, Dubai",
    date: "Sep 2026 – Present"
  },
  {
    title: "BTech Computer Science",
    degree: "Computer Science and Engineering",
    school: "Amal Jyothi College of Engineering, Kerala",
    date: "May 2020 – May 2024"
  }
];

const certifications = [
  "Google Cybersecurity Professional Certificate",
  "Certified Ethical Hacker – Pearson",
  "Oracle Cloud Infrastructure Foundations",
  "Splunk Core – Splunk Technology",
  "Python Full Stack Development – QSpiders",
  "Introduction to Cybersecurity – Cisco"
];

const filters = ["All", "Detection", "Network", "Cloud", "Secure engineering", "Education"];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.domain === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.08 }
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top">NJA</a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#profile">Profile</a>
          <a href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-name">
            <span className="hero-line"><span>Noel</span></span>
            <span className="hero-line"><span>Abraham</span></span>
          </h1>
          <div className="hero-intro">
            <p>Cybersecurity professional in Dubai working across threat detection, network security, cloud controls, and secure engineering.</p>
            <a className="primary-action" href="#proof">See the evidence</a>
          </div>
        </section>

        <section className="proof" id="proof" aria-labelledby="proof-title">
          <div className="section-heading" data-reveal>
            <h2 id="proof-title">Security in production</h2>
            <p>Engineering experience measured in systems reviewed, users protected, and issues caught before release.</p>
          </div>
          <dl className="proof-grid">
            <div data-reveal><dt>45,000+</dt><dd>users served by secured enterprise mobile applications</dd></div>
            <div data-reveal><dt>11</dt><dd>Android and iOS applications with standardized API security</dd></div>
            <div data-reveal><dt>120+</dt><dd>pull requests reviewed across fourteen agile sprints</dd></div>
            <div data-reveal><dt>25</dt><dd>security and reliability issues flagged before release</dd></div>
          </dl>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="section-heading" data-reveal>
            <h2 id="work-title">Selected security work</h2>
            <p>Filter the evidence by domain. Every project remains visible when JavaScript is unavailable.</p>
          </div>
          <div className="work-filters" aria-label="Filter projects by security domain" data-reveal>
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">Showing {visibleProjects.length} of {projects.length} projects</p>
          <div className="project-list">
            {visibleProjects.map((project) => (
              <article className="project" key={project.title} data-reveal>
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-meta">
                  <p>{project.domain}</p>
                  <p>{project.tags.join(", ")}</p>
                  {project.links.length ? project.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                  )) : <span>Case study available on request</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile" id="profile" aria-labelledby="profile-title">
          <div className="profile-statement" data-reveal>
            <img className="profile-portrait" src="/img/retro-img.png" alt="Pixel-art portrait of Noel J Abraham" width="928" height="1152" />
            <h2 id="profile-title">Engineering-led security</h2>
            <p>I use production engineering experience to detect, investigate, and reduce security risk.</p>
          </div>
          <div className="profile-detail" data-reveal>
            <p>My work spans log analysis, SIEM detections, vulnerability assessment, network hardening, secure API design, and cloud security.</p>
            <p>Hands-on tools include Splunk, Wazuh, Nessus, Burp Suite, Nmap, Wireshark, OpenVAS, Kali Linux, and Metasploit.</p>
            <ul aria-label="Core cybersecurity capabilities">
              <li>Security operations and SIEM</li>
              <li>Threat detection and log analysis</li>
              <li>Network and API security</li>
              <li>Vulnerability management</li>
              <li>Incident response fundamentals</li>
              <li>AWS, Azure, and GCP security</li>
            </ul>
          </div>
        </section>

        <section className="experience" aria-labelledby="experience-title">
          <div className="section-heading" data-reveal>
            <h2 id="experience-title">Experience</h2>
            <p>Secure software delivery, leadership, and systems work across India and the UAE.</p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article key={`${item.company}-${item.role}`} data-reveal>
                <p className="experience-date">{item.date}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.company}, {item.location}</p>
                </div>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="publications" id="publications" aria-labelledby="publications-title">
          <div className="section-heading" data-reveal>
            <h2 id="publications-title">Publication</h2>
            <p>Peer-reviewed research on approaches to Parkinson’s disease detection.</p>
          </div>
          <article className="publication-entry" data-reveal>
            <div>
              <p className="publication-label">Academic publication · IJERA</p>
              <h3>A Review of Parkinson Disease Detection Techniques</h3>
            </div>
            <a href="https://ijera.in/index.php/IJERA/article/view/118" target="_blank" rel="noreferrer">
              Read the paper <span aria-hidden="true">↗</span>
            </a>
          </article>
        </section>

        <section className="credentials" aria-labelledby="credentials-title">
          <div className="section-heading" data-reveal>
            <h2 id="credentials-title">Education and credentials</h2>
            <p>Formal cybersecurity study backed by recognized security, cloud, and engineering certifications.</p>
          </div>
          <div className="education-list">
            {education.map((item) => (
              <article key={item.degree} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.degree}</p>
                <p>{item.school}, {item.date}</p>
              </article>
            ))}
          </div>
          <ul className="certification-list">
            {certifications.map((certification) => <li key={certification}>{certification}</li>)}
          </ul>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s secure what matters</h2>
          <p>Available immediately for Security Analyst and SOC Analyst opportunities in Dubai.</p>
          <a className="contact-email" href="mailto:noeljabraham2023@gmail.com">noeljabraham2023@gmail.com</a>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/noeljabraham/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/noeljabraham" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://blogno3l.vercel.app" target="_blank" rel="noreferrer">Blog</a>
            {/* Resume link remains hidden until the updated resume is ready.
            <a href={resumeUrl} target="_blank" rel="noreferrer">Resume</a>
            */}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p>Cybersecurity professional</p>
          <p>Dubai, United Arab Emirates</p>
        </div>
        <div>
          <a href="#work">Work</a>
          <a href="#profile">Profile</a>
          <a href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <p>Security operations</p>
          <p>Secure engineering</p>
        </div>
        <p className="footer-name">Noel Abraham</p>
        <p className="copyright">© {new Date().getFullYear()} Noel J Abraham</p>
      </footer>
    </>
  );
}

export default App;
