const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const projectChips = document.querySelectorAll(".project-chip");
const projectTitle = document.querySelector("#projectTitle");
const projectDescription = document.querySelector("#projectDescription");
const projectBuildList = document.querySelector("#projectBuildList");
const projectImpactList = document.querySelector("#projectImpactList");
const projectLens = document.querySelector("#projectLens");
const projectTools = document.querySelector("#projectTools");

const projectData = {
  snort: {
    title: "AI Snort Runner",
    description:
      "Automated intrusion detection monitoring built with Snort IDS to identify suspicious network activity through rule-based traffic analysis.",
    build: [
      "Configured an automated IDS monitoring workflow",
      "Applied Snort rules to flag suspicious packets",
      "Used detection logic to improve visibility into network events"
    ],
    impact: [
      "Strengthens practical understanding of intrusion detection",
      "Connects alerting logic with hands-on traffic analysis",
      "Shows readiness for monitoring-focused security roles"
    ],
    lens: "Threat Detection",
    tools: "Snort IDS, traffic rules, alert monitoring"
  },
  splunk: {
    title: "Splunk Log Automation",
    description:
      "Implemented SIEM log monitoring in Splunk and wrote queries to detect suspicious login attempts and unusual activity patterns.",
    build: [
      "Worked with SIEM-oriented log monitoring flows",
      "Created Splunk queries for suspicious behavior detection",
      "Focused on investigation-friendly visibility for login anomalies"
    ],
    impact: [
      "Demonstrates security monitoring aligned with SOC workflows",
      "Shows practical log analysis and query thinking",
      "Supports incident triage and unusual activity detection"
    ],
    lens: "SIEM Monitoring",
    tools: "Splunk, log queries, alert analysis"
  },
  yara: {
    title: "YARA AI",
    description:
      "Developed an automated YARA rule generation concept for malware detection and pattern scanning across suspicious files.",
    build: [
      "Explored automated YARA rule creation ideas",
      "Used pattern scanning for malicious file identification",
      "Combined automation thinking with malware detection basics"
    ],
    impact: [
      "Shows initiative in detection content creation",
      "Connects automation with malware-focused analysis",
      "Highlights curiosity beyond basic monitoring exercises"
    ],
    lens: "Malware Detection",
    tools: "YARA rules, pattern scanning, detection logic"
  }
};

function updateProject(key) {
  const selectedProject = projectData[key];

  projectTitle.textContent = selectedProject.title;
  projectDescription.textContent = selectedProject.description;
  projectBuildList.innerHTML = selectedProject.build.map((item) => `<li>${item}</li>`).join("");
  projectImpactList.innerHTML = selectedProject.impact.map((item) => `<li>${item}</li>`).join("");
  projectLens.textContent = selectedProject.lens;
  projectTools.textContent = selectedProject.tools;
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

projectChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.project;
    projectChips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
    updateProject(key);
  });
});

updateProject("snort");
