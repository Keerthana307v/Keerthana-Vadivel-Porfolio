import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, Bell, FileText, Smartphone, AlertTriangle, TrendingUp, BookOpen, BarChart3, Trophy } from "lucide-react";
import petUserflow from "@/assets/pet-userflow.png";
import projectPetHero from "@/assets/project-pet-hero.png";
import projectChatbot from "@/assets/project-chatbot.jpg";
import projectPet from "@/assets/project-pet.jpg";
import projectCallAnalyzer from "@/assets/project-call-analyzer.jpg";
import projectHrms from "@/assets/project-hrms.jpg";
import projectConstruction from "@/assets/project-fanmosey-new.png";
import projectSustainability from "@/assets/project-sustainability.jpg";
import mindtradeHero from "@/assets/mindtrade-hero.jpg";
import personaStudent from "@/assets/persona-student.jpg";
import personaProfessional from "@/assets/persona-professional.jpg";
import personaRiskAverse from "@/assets/persona-risk-averse.jpg";

/* ── Rich structured data for pet-vaccination ── */

const petVaccinationStudy = {
  title: "Veterinary Doctor Appointment & Animal Record Management",
  tags: ["Mobile UX", "Visual Design", "UX Research"],
  image: projectPetHero,
  problem:
    "Veterinary doctors struggle with inefficient appointment tracking and fragmented medical record management, leading to wasted consultation time, missed follow-ups, and workflow inefficiencies. A mobile-first, streamlined system can significantly improve clinical productivity and patient care.",
  researchGoal:
    "To understand how veterinary doctors currently manage appointments, animal medical records, vaccination tracking, and follow-ups — and identify workflow inefficiencies that can be improved through a mobile solution.",
  researchObjectives: [
    "Identify pain points in current appointment systems",
    "Understand how doctors access and update animal records",
    "Analyze time spent per consultation task",
    "Discover challenges in managing multiple pets under one owner",
    "Explore digital adoption readiness",
  ],
  researchMethods: [
    {
      method: "User Interviews",
      detail:
        "Semi-structured interviews with 3 small clinic veterinary doctors, 2 multi-doctor hospital veterinarians, and 1 clinic assistant. Duration: 30–45 minutes each.",
    },
    {
      method: "Contextual Observation",
      detail:
        "Observed appointment booking process, record retrieval during consultation, prescription writing process, and vaccination reminder tracking.",
    },
    {
      method: "Competitive Analysis",
      detail:
        "Reviewed existing tools used by vets (local clinic software, spreadsheets, manual registers) to identify usability gaps.",
    },
  ],
  painPoints: [
    {
      title: "Time Lost Searching Records",
      detail: "Many use paper files or unstructured Excel sheets. Searching for past history takes 2–5 minutes per patient.",
    },
    {
      title: "Missed Vaccination Follow-ups",
      detail: "Reminder systems are manual. No automatic notifications.",
    },
    {
      title: "Multiple Pets per Owner Confusion",
      detail: "Difficult to track individual records clearly when one owner has several animals.",
    },
    {
      title: "Manual Prescription Writing",
      detail: "Handwritten notes lead to errors. Repetitive writing of common medicines.",
    },
    {
      title: "No Centralized Mobile Access",
      detail: "Most systems are desktop-based. Doctors cannot access records outside clinic.",
    },
  ],
  userNeeds: [
    "Instant search functionality",
    "Timeline-based medical history",
    "Automated vaccination reminders",
    "Digital prescription templates",
    "Quick appointment dashboard",
    "Offline access support",
  ],
  behavioralInsights: [
    "Doctors prefer speed over visual complexity.",
    "They use mobile frequently between consultations.",
    "They prefer minimal typing.",
    "They value clear categorization (Dog / Cat / Bird etc.).",
    "Emergency cases need visual priority in UI.",
  ],
  userQuotes: [
    "I waste too much time finding old records during busy hours.",
    "Vaccination follow-ups depend on memory or manual reminders.",
    "Writing the same medicines again and again is tiring.",
  ],
  insightToOpportunity: [
    { insight: "Record search delay", opportunity: "Global search with smart filters" },
    { insight: "Missed follow-ups", opportunity: "Automated push reminders" },
    { insight: "Manual prescription writing", opportunity: "Pre-saved medicine templates" },
    { insight: "Desktop dependency", opportunity: "Mobile-first dashboard" },
    { insight: "Emergency confusion", opportunity: "Color-coded appointment priority" },
  ],
  userFlow:
    "Add Pet → View Schedule → Set Reminders → Track History. Added vet integration for automatic schedule updates.",
  userFlowImage: true,
  wireframes:
    "Designed mobile-first wireframes with a focus on one-handed navigation and quick access to upcoming appointments.",
  uiDesign:
    "Used a friendly green and white color palette with cute pet illustrations to make the app welcoming and non-clinical.",
  outcome:
    "The app prototype tested with 95% task completion rate in usability testing, with users praising its simplicity and visual appeal.",
};

/* ── Generic case study type ── */

interface GenericStudy {
  title: string;
  tags: string[];
  image: string;
  problem: string;
  research: string;
  userFlow: string;
  wireframes: string;
  uiDesign: string;
  figmaLink?: string;
  outcome: string;
}

const genericCaseStudies: Record<string, GenericStudy> = {
  "ai-chatbot": {
    title: "AI Chatbot Automation Website",
    tags: ["UI/UX", "Product Design"],
    image: projectChatbot,
    problem: "Businesses needed an easy-to-use platform to deploy and manage AI chatbots without technical expertise. Existing solutions were complex and had steep learning curves.",
    research: "Conducted user interviews with 15+ business owners and analyzed competitor platforms. Identified key pain points: complicated setup flows, lack of visual feedback, and poor mobile experiences.",
    userFlow: "Designed a streamlined onboarding flow: Sign Up → Choose Template → Customize Bot → Connect Channels → Go Live. Reduced the setup steps from 12 to 5.",
    wireframes: "Created low-fidelity wireframes in FigJam for collaborative review, then iterated to mid-fidelity wireframes in Figma with the development team.",
    uiDesign: "Built a modern dashboard with a purple/white color scheme featuring real-time analytics, conversation previews, and drag-and-drop flow builder.",
    outcome: "The redesigned platform saw a 40% increase in user onboarding completion and received positive feedback from beta testers for its intuitive interface.",
  },
  "call-analyzer": {
    title: "AI-Powered Call Analyzer",
    tags: ["UI Design", "Responsive Layout"],
    image: projectCallAnalyzer,
    problem: "Sales teams lacked insights into call quality and customer sentiment, making it hard to coach reps and improve conversion rates.",
    research: "Analyzed existing call analytics tools and interviewed 10 sales managers. Key needs: real-time sentiment tracking, keyword detection, and performance scoring.",
    userFlow: "Dashboard → Select Call → View Analysis (sentiment timeline, keywords, score) → Export Report → Share with Team.",
    wireframes: "Created responsive wireframes supporting both desktop monitoring and mobile quick-view for managers on the go.",
    uiDesign: "Dark theme with blue accents for a professional, data-focused interface. Waveform visualizations and clear data hierarchy.",
    outcome: "The dashboard design enabled sales teams to identify coaching opportunities 3x faster, according to stakeholder feedback.",
  },
  "hrms-dashboard": {
    title: "Mindtrade Mobile Application and Admin Dashboard",
    tags: ["UX Strategy", "Interaction Design"],
    image: projectHrms,
    problem: "Many beginners are interested in trading but lack practical experience and confidence to trade in real markets. Existing trading platforms involve real money, high risk, and complex interfaces, making it difficult for new users to learn and practice safely. There is a need for a simple, risk-free mobile application where users can practice trading, understand market movements, test strategies, and build confidence before investing real money.",
    research: "1️⃣ User Research\n🔹 Target Users Identification\n\nBeginner traders\nCollege students interested in trading\nWorking professionals exploring side income\nUsers afraid of losing real money\n\n🔹 User Interviews\n\nUnderstand:\nWhy they want to learn trading\nWhat fears they have (loss, complexity, scams)\nWhat apps they currently use\nWhat confuses them in trading platforms\n\n🔹 Surveys\n\nCollect quantitative data on:\nExperience level (Beginner / Intermediate / Advanced)\nPreferred device (Mobile / Web)\nLearning style (Videos / Simulations / Practice mode)\n\n2️⃣ Market & Competitor Research\n\nStudy similar apps like:\nTradingView\nInvestopedia Simulator\neToro\n\nAnalyze:\nFeatures they provide\nUI complexity level\nPractice/simulation options\nStrengths & weaknesses\nUser reviews (pain points)\n\n3️⃣ Behavioral Research\n\nUnderstand:\nHow beginners learn financial concepts\nWhat motivates users to continue practicing\nDrop-off points in learning apps\nGamification impact (badges, leaderboards, rewards)\n\n4️⃣ Feature Validation Research\n\nTest concepts like:\nVirtual money trading\nReal-time vs simulated market\nTutorials before trading\nPerformance analytics dashboard\nRisk-free trading challenges\n\nUse:\nCard sorting\nFeature prioritization\nConcept testing\n\n5️⃣ Usability Testing\n\nPrototype testing (Figma or interactive mockups)\nTask-based testing (e.g., \"Place your first trade\")\nMeasure: Time taken, errors, confusion points\n\n6️⃣ Technical & Business Research\n\nMarket demand for trading education apps\nMonetization models (Subscription / Freemium / Ads)\nRegulatory considerations (financial disclaimers)",
    userFlow: "",
    wireframes: "",
    uiDesign: "",
    figmaLink: "https://www.figma.com/design/WU2uBC7xKbyp2AsJkfSMYp/Mindtrade?node-id=0-1&t=GOSW8rCOUqhgjT3t-1",
    outcome: "",
  },
  "construction-website": {
    title: "Fanmosey Product Design- New Parents",
    tags: ["Product Design", "Hi-Fi Wireframes"],
    image: projectConstruction,
    problem: "",
    research: "",
    userFlow: "",
    wireframes: "",
    uiDesign: "",
    figmaLink: "https://www.figma.com/design/WJzMUtTEpgGvx2jnpYf2jt/Fanmosey?node-id=1-903&t=3m6qFiqApFytToYO-1",
    outcome: "",
  },
  "sustainability-web": {
    title: "Sustainability Services Web",
    tags: ["User Flow", "UI/UX Design"],
    image: projectSustainability,
    problem: "The sustainability consulting firm needed a digital presence that communicated their expertise and attracted corporate clients.",
    research: "Researched ESG reporting trends and analyzed competitor positioning. Interviewed 5 corporate sustainability managers about their vendor selection criteria.",
    userFlow: "Landing → Services Overview → Industry Solutions → Case Studies → Contact/Consultation Booking.",
    wireframes: "Designed content-first wireframes emphasizing credibility signals: certifications, case studies, and impact metrics.",
    uiDesign: "Clean, green eco-friendly theme with nature-inspired elements, professional typography, and clear call-to-actions.",
    outcome: "The website successfully positioned the firm as a thought leader, resulting in a 35% increase in consultation bookings.",
  },
};

/* ── Icon map for insight table ── */
const insightIcons = [Search, Bell, FileText, Smartphone, AlertTriangle];

/* ── Pet Vaccination Rich Renderer ── */

const PetVaccinationCaseStudy = () => {
  const s = petVaccinationStudy;
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Hero */}
        <div className="mb-14">
          <div className="flex flex-wrap gap-2 mb-4">
            {s.tags.map((tag) => (
              <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-serif text-foreground mb-6 leading-tight">{s.title}</h1>
          <img src={s.image} alt={s.title} className="w-full rounded-2xl shadow-lg" />
        </div>

        {/* 01 — Problem */}
        <SectionHeader num="01" title="The Problem" />
        <p className="text-muted-foreground leading-relaxed pl-8 mb-14">{s.problem}</p>

        {/* 02 — Research Goal */}
        <SectionHeader num="02" title="Research Goal" />
        <p className="text-muted-foreground leading-relaxed pl-8 mb-14">{s.researchGoal}</p>

        {/* 03 — Research Objectives */}
        <SectionHeader num="03" title="Research Objectives" />
        <ul className="pl-8 space-y-2 mb-14">
          {s.researchObjectives.map((obj) => (
            <li key={obj} className="flex items-start gap-2 text-muted-foreground">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              {obj}
            </li>
          ))}
        </ul>

        {/* 04 — Research Methods */}
        <SectionHeader num="04" title="Research Methods" />
        <div className="pl-8 grid gap-4 mb-14">
          {s.researchMethods.map((m) => (
            <div key={m.method} className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-1">{m.method}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* 05 — Pain Points */}
        <SectionHeader num="05" title="Key Pain Points" />
        <div className="pl-8 grid sm:grid-cols-2 gap-4 mb-14">
          {s.painPoints.map((p) => (
            <div key={p.title} className="bg-destructive/5 border border-destructive/20 rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-destructive" />
                {p.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>

        {/* 06 — User Needs */}
        <SectionHeader num="06" title="User Needs" />
        <div className="pl-8 flex flex-wrap gap-3 mb-14">
          {s.userNeeds.map((need) => (
            <span key={need} className="bg-accent/10 text-accent border border-accent/20 text-sm px-4 py-2 rounded-full font-medium">
              {need}
            </span>
          ))}
        </div>

        {/* 07 — Behavioral Insights */}
        <SectionHeader num="07" title="Behavioral Insights" />
        <ul className="pl-8 space-y-2 mb-14">
          {s.behavioralInsights.map((b) => (
            <li key={b} className="flex items-start gap-2 text-muted-foreground">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              {b}
            </li>
          ))}
        </ul>

        {/* 08 — User Quotes */}
        <SectionHeader num="08" title="User Quotes" />
        <div className="pl-8 space-y-4 mb-14">
          {s.userQuotes.map((q) => (
            <blockquote
              key={q}
              className="border-l-4 border-accent pl-5 py-3 bg-accent/5 rounded-r-xl italic text-muted-foreground"
            >
              "{q}"
            </blockquote>
          ))}
        </div>

        {/* 09 — Insight → Opportunity Table */}
        <SectionHeader num="09" title="Research Insights → Design Opportunities" />
        <div className="pl-8 mb-14 overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-secondary">
                <th className="text-left px-5 py-3 font-semibold text-foreground">Insight</th>
                <th className="text-left px-5 py-3 font-semibold text-foreground">UX Opportunity</th>
              </tr>
            </thead>
            <tbody>
              {s.insightToOpportunity.map((row, i) => {
                const Icon = insightIcons[i] || Search;
                return (
                  <tr key={row.insight} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="px-5 py-3 text-muted-foreground flex items-center gap-2">
                      <Icon size={14} className="text-accent shrink-0" />
                      {row.insight}
                    </td>
                    <td className="px-5 py-3 text-foreground font-medium">{row.opportunity}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 10–13 — Remaining standard sections */}
        {[
          { num: "10", title: "User Flow", content: s.userFlow, hasImage: true },
          { num: "11", title: "Wireframes", content: s.wireframes },
          { num: "12", title: "UI Design", content: s.uiDesign, figmaLink: "https://www.figma.com/design/NaBTtn7NXQhFq18crENxLZ/VetConnect?node-id=3-220&t=2v9EFVM5em7fezLm-1" },
          { num: "13", title: "Final Outcome", content: s.outcome },
        ].map((sec) => (
          <div key={sec.num} className="mb-14">
            <SectionHeader num={sec.num} title={sec.title} />
            <p className="text-muted-foreground leading-relaxed pl-8">{sec.content}</p>
            {sec.hasImage && (
              <div className="pl-8 mt-6">
                <img
                  src={petUserflow}
                  alt="User Flow Map — Veterinary Appointment & Records Management"
                  className="w-full rounded-2xl shadow-lg border border-border"
                />
              </div>
            )}
            {sec.figmaLink && (
              <div className="pl-8 mt-4">
                <a
                  href={sec.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
                >
                  🎨 View UI Design on Figma →
                </a>
              </div>
            )}
          </div>
        ))}

        <div className="mt-8 pt-8 border-t border-border text-center">
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            ← View All Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ── Shared section header ── */

const SectionHeader = ({ num, title }: { num: string; title: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="text-sm font-bold text-accent">{num}</span>
    <h2 className="text-2xl font-serif text-foreground">{title}</h2>
  </div>
);

/* ── Fanmosey Rich Case Study ── */

const FanmoseyCaseStudy = () => {
  const study = genericCaseStudies["construction-website"];

  const researchInsights = [
    { method: "Interviews", participants: "8 New Parents", findings: "Parents rely on memory or notes", painPoints: "Forget tracking", opportunities: "Smart reminders" },
    { method: "Surveys", participants: "50 Parents", findings: "70% struggle with sleep tracking", painPoints: "Manual effort", opportunities: "Automation" },
    { method: "Observation", participants: "Daily routines", findings: "Tracking is inconsistent at night", painPoints: "Fatigue", opportunities: "Quick logging" },
  ];

  const competitors = [
    { feature: "Activity Tracking", babyTracker: true, huckleberry: true, glowBaby: true, fanmosey: "Simplified UX" },
    { feature: "Sleep Prediction", babyTracker: false, huckleberry: true, glowBaby: false, fanmosey: "Smart AI insights" },
    { feature: "Health Records", babyTracker: "Limited", huckleberry: false, glowBaby: true, fanmosey: "Centralized system" },
    { feature: "Dashboard Analytics", babyTracker: false, huckleberry: "Limited", glowBaby: false, fanmosey: "Advanced analytics dashboard" },
  ];

  const personas = [
    { emoji: "👩", name: "First-Time Mother", age: 27, goal: "Ensure baby is healthy and well-managed", frustrations: "Anxiety, lack of knowledge", behavior: "Constant checking, manual notes", needs: "Guidance + reminders" },
    { emoji: "👨", name: "Working Parent", age: 32, goal: "Manage baby care with limited time", frustrations: "Forgetting activities", behavior: "Uses apps quickly, prefers automation", needs: "Quick logging + notifications" },
    { emoji: "🏠", name: "Stay-at-Home Parent", age: 30, goal: "Track detailed baby routines", frustrations: "Too much manual entry", behavior: "Regular tracking but inconsistent", needs: "Insights + reports" },
  ];

  const journeyStages = [
    { stage: "Morning", action: "Feeding", emotion: "😟", painPoints: "Forget timing", opportunities: "Smart reminders" },
    { stage: "Afternoon", action: "Sleep tracking", emotion: "😐", painPoints: "Manual logging", opportunities: "Auto tracking" },
    { stage: "Evening", action: "Health check", emotion: "😟", painPoints: "No data history", opportunities: "Health records" },
    { stage: "Night", action: "Late tracking", emotion: "😫", painPoints: "Fatigue", opportunities: "One-tap logging" },
  ];

  const mustHaveFeatures = ["Baby Activity Tracker (Feeding, Sleep, Diaper)", "Health Records", "Reminder Notifications"];
  const niceToHaveFeatures = ["Growth Insights", "AI Suggestions", "Dashboard Analytics"];
  const futureScope = ["Wearable integration", "Pediatrician connectivity", "Voice-based logging"];

  const keyInsights = [
    "Parents need speed over complexity",
    "Emotional design matters (reduce stress)",
    "Automation improves consistency",
    "Insights are more valuable than raw data",
  ];

  const successMetrics = ["Daily active usage", "Tracking completion rate", "User retention rate"];

  const renderCheck = (val: boolean | string) => {
    if (typeof val === "string") return <span className="text-muted-foreground text-sm">{val}</span>;
    return val ? <span className="text-green-500">✔</span> : <span className="text-destructive">✖</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Hero */}
        <div className="mb-14">
          <div className="flex flex-wrap gap-2 mb-4">
            {study.tags.map((tag) => (
              <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-serif text-foreground mb-2 leading-tight">{study.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">Mobile App + Web Dashboard UX Case Study</p>
          <img src={study.image} alt={study.title} className="w-full rounded-2xl shadow-lg" />
        </div>

        {/* 01 — Project Overview */}
        <SectionHeader num="01" title="Project Overview" />
        <div className="pl-8 mb-14">
          <p className="text-muted-foreground leading-relaxed mb-4">
            Fanmosey is a digital product designed to help new parents (0–2 years baby) manage daily baby care activities such as feeding, sleep tracking, health records, and reminders through a mobile app and web dashboard.
          </p>
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-1">🎯 Goal</h4>
            <p className="text-sm text-muted-foreground">To simplify parenting by providing organized tracking, smart insights, and stress-free management of baby routines.</p>
          </div>
        </div>

        {/* 02 — Problem Statement */}
        <SectionHeader num="02" title="Problem Statement" />
        <div className="pl-8 mb-14">
          <p className="text-muted-foreground leading-relaxed mb-4">New parents often struggle to:</p>
          <ul className="space-y-2 mb-4">
            {["Track baby activities consistently", "Remember feeding and sleep schedules", "Maintain health and vaccination records", "Manage time alongside daily responsibilities"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground italic">👉 Existing solutions are either too complex, lack insights, or don't provide a holistic experience.</p>
        </div>

        {/* 03 — Research */}
        <SectionHeader num="03" title="Research" />
        <div className="pl-8 mb-14 space-y-10">
          {/* 3.1 User Research */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">🔸 3.1 User Research</h3>
            <p className="text-sm text-muted-foreground mb-4">Understand behaviors, needs, and pain points of new parents managing baby care.</p>
            <div className="flex flex-wrap gap-3 mb-4">
              {["Interviews (Qualitative)", "Surveys (Quantitative)"].map((m) => (
                <span key={m} className="bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full">{m}</span>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-secondary">
                    {["Method", "Participants", "Key Findings", "Pain Points", "Opportunities"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {researchInsights.map((r) => (
                    <tr key={r.method} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{r.method}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.participants}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.findings}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.painPoints}</td>
                      <td className="px-4 py-3 text-accent font-medium">{r.opportunities}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4">
              <h4 className="font-semibold text-foreground mb-2">🔍 Key Insights</h4>
              <ul className="space-y-1">
                {["Parents feel overwhelmed and anxious", "Tracking is often inconsistent", "Need for simple, fast input methods", "Desire for insightful data, not just logs"].map((i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3.2 Competitor Research */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">🔸 3.2 Competitor Research</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {["Baby Tracker", "Huckleberry", "Glow Baby"].map((c) => (
                <span key={c} className="bg-card border border-border text-sm px-3 py-1 rounded-full text-foreground">{c}</span>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-secondary">
                    {["Feature", "Baby Tracker", "Huckleberry", "Glow Baby", "Fanmosey Opportunity"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {competitors.map((c) => (
                    <tr key={c.feature} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{c.feature}</td>
                      <td className="px-4 py-3">{renderCheck(c.babyTracker)}</td>
                      <td className="px-4 py-3">{renderCheck(c.huckleberry)}</td>
                      <td className="px-4 py-3">{renderCheck(c.glowBaby)}</td>
                      <td className="px-4 py-3 text-accent font-medium">{c.fanmosey}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4">
              <h4 className="font-semibold text-foreground mb-2">💡 Gaps Identified</h4>
              <ul className="space-y-1">
                {["Lack of data-driven insights", "Poor dashboard experience", "Too many manual steps", "No unified ecosystem (app + dashboard)"].map((g) => (
                  <li key={g} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3.3 Market Research */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">🔸 3.3 Market Research</h3>
            <div className="space-y-2 mb-4">
              {["Growing adoption of digital parenting tools", "Increased use of health tracking apps", "Parents prefer mobile-first solutions"].map((t) => (
                <p key={t} className="flex items-start gap-2 text-muted-foreground text-sm">
                  <span className="text-accent">📈</span> {t}
                </p>
              ))}
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-1">🔍 Opportunity</h4>
              <p className="text-sm text-muted-foreground">A product that combines: Tracking + Insights + Analytics | Mobile convenience + Web control</p>
            </div>
          </div>
        </div>

        {/* 04 — Personas */}
        <SectionHeader num="04" title="Personas" />
        <div className="pl-8 grid gap-4 mb-14">
          {personas.map((p) => (
            <div key={p.name} className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-2 text-lg">{p.emoji} {p.name} <span className="text-sm text-muted-foreground font-normal">— Age: {p.age}</span></h4>
              <div className="grid sm:grid-cols-2 gap-2 text-sm">
                <p className="text-muted-foreground"><span className="font-medium text-foreground">Goal:</span> {p.goal}</p>
                <p className="text-muted-foreground"><span className="font-medium text-foreground">Frustrations:</span> {p.frustrations}</p>
                <p className="text-muted-foreground"><span className="font-medium text-foreground">Behavior:</span> {p.behavior}</p>
                <p className="text-muted-foreground"><span className="font-medium text-foreground">Needs:</span> {p.needs}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 05 — User Journey Mapping */}
        <SectionHeader num="05" title="User Journey Mapping" />
        <div className="pl-8 mb-14 overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-secondary">
                {["Stage", "Action", "Emotion", "Pain Points", "Opportunities"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {journeyStages.map((j) => (
                <tr key={j.stage} className="border-t border-border hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{j.stage}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.action}</td>
                  <td className="px-4 py-3 text-xl">{j.emotion}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.painPoints}</td>
                  <td className="px-4 py-3 text-accent font-medium">{j.opportunities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 06 — Feature Research */}
        <SectionHeader num="06" title="Feature Research" />
        <div className="pl-8 grid sm:grid-cols-3 gap-4 mb-14">
          <div className="bg-card border border-border rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-3">✅ Must-Have</h4>
            <ul className="space-y-2">
              {mustHaveFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-muted-foreground text-sm">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-3">⭐ Nice-to-Have</h4>
            <ul className="space-y-2">
              {niceToHaveFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-muted-foreground text-sm">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-3">🚀 Future Scope</h4>
            <ul className="space-y-2">
              {futureScope.map((f) => (
                <li key={f} className="flex items-start gap-2 text-muted-foreground text-sm">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-muted-foreground shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 07 — Key UX Insights */}
        <SectionHeader num="07" title="Key UX Insights" />
        <div className="pl-8 grid sm:grid-cols-2 gap-3 mb-14">
          {keyInsights.map((insight) => (
            <div key={insight} className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-center gap-3">
              <span className="text-accent text-lg">💡</span>
              <p className="text-sm text-foreground font-medium">{insight}</p>
            </div>
          ))}
        </div>

        {/* 08 — Solution */}
        <SectionHeader num="08" title="Solution" />
        <div className="pl-8 mb-14">
          <p className="text-muted-foreground leading-relaxed mb-4">Fanmosey provides:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {["Simple tracking interface", "Smart reminders", "Centralized health records", "Insightful analytics dashboard"].map((s) => (
              <div key={s} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                <p className="text-foreground text-sm font-medium">{s}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground italic mt-4">👉 A complete ecosystem for modern parenting.</p>
        </div>

        {/* 09 — User Flow */}
        <SectionHeader num="09" title="User Flow" />
        <div className="pl-8 mb-14 grid sm:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-3">📱 Mobile App Flow</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              {["Open App", "Sign Up / Login", "Create Baby Profile", "Home Dashboard", "Track Activities (Feeding / Sleep / Diaper)", "Add Health Records", "Set Reminders", "View Insights & Reports"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  {i > 0 && <span className="text-accent">→</span>}
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h4 className="font-semibold text-foreground mb-3">💻 Web Dashboard Flow</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              {["Login", "Select Baby Profile", "View Activity Overview", "Manage Records", "View Analytics / Reports"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  {i > 0 && <span className="text-accent">→</span>}
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* UI Design Figma Link */}
        <SectionHeader num="10" title="UI Design" />
        <div className="pl-8 mb-14">
          <a
            href="https://www.figma.com/design/WJzMUtTEpgGvx2jnpYf2jt/Fanmosey?node-id=1-903&t=3m6qFiqApFytToYO-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
          >
            🎨 View UI Design on Figma →
          </a>
        </div>

        {/* 11 — Outcome & Impact */}
        <SectionHeader num="11" title="Outcome & Impact" />
        <div className="pl-8 mb-14">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-3">🎯 Expected Results</h4>
              <ul className="space-y-2">
                {["Reduced parental stress", "Improved tracking consistency", "Better baby health management"].map((r) => (
                  <li key={r} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-3">📊 Success Metrics</h4>
              <ul className="space-y-2">
                {successMetrics.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 12 — Conclusion */}
        <SectionHeader num="12" title="Conclusion" />
        <div className="pl-8 mb-14">
          <blockquote className="border-l-4 border-accent pl-5 py-3 bg-accent/5 rounded-r-xl text-muted-foreground italic">
            Fanmosey bridges the gap between tracking and meaningful insights, helping parents feel more confident, organized, and in control of their baby's daily care.
          </blockquote>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            ← View All Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ── MindTrade Rich Case Study ── */

const MindTradeCaseStudy = () => {
  const figmaLink = "https://www.figma.com/design/WU2uBC7xKbyp2AsJkfSMYp/Mindtrade?node-id=0-1&t=GOSW8rCOUqhgjT3t-1";

  const researchTable = [
    { method: "Interviews", insight: "Fear-driven hesitation", opportunity: "Risk-free simulation" },
    { method: "Surveys", insight: "Mobile-first preference", opportunity: "Mobile UX optimization" },
    { method: "Behavior", insight: "Drop-off after confusion", opportunity: "Guided onboarding" },
  ];

  const personas = [
    {
      name: "Beginner Student",
      image: personaStudent,
      traits: ["Wants to learn basics", "Afraid of losses", "Needs step-by-step guidance"],
    },
    {
      name: "Working Professional",
      image: personaProfessional,
      traits: ["Limited time", "Wants side income", "Needs quick learning"],
    },
    {
      name: "Risk-Averse User",
      image: personaRiskAverse,
      traits: ["Distrusts trading apps", "Needs validation & safety", "Prefers simulations"],
    },
  ];

  const journeySteps = [
    { step: "Discover", painPoint: "Overwhelmed by options", opportunity: "Simple onboarding" },
    { step: "Learn", painPoint: "Complex jargon", opportunity: "Guided modules" },
    { step: "Try Trade", painPoint: "Fear of loss", opportunity: "Virtual money" },
    { step: "Fail", painPoint: "Discouragement", opportunity: "Encouraging feedback" },
    { step: "Retry", painPoint: "Confusion", opportunity: "Actionable tips" },
    { step: "Improve", painPoint: "No progress visibility", opportunity: "Analytics dashboard" },
  ];

  const competitors = [
    { feature: "Beginner Friendly", tradingView: false, eToro: "partial", mindTrade: true },
    { feature: "Practice Mode", tradingView: false, eToro: true, mindTrade: true },
    { feature: "Guided Learning", tradingView: false, eToro: false, mindTrade: true },
  ];

  const usabilityTests = [
    { task: "First Trade", issue: "Confusing flow", improvement: "Added step guidance" },
    { task: "Dashboard", issue: "Hard to read data", improvement: "Simplified charts" },
  ];

  const renderCheck = (val: boolean | string) => {
    if (val === "partial") return <span className="text-yellow-500">⚠️</span>;
    if (typeof val === "boolean") return val ? <span className="text-green-500">✅</span> : <span className="text-destructive">❌</span>;
    return <span>{val}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* 1. Hero Section */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {["UX Research", "UI Design", "FinTech", "Mobile App"].map((tag) => (
                  <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
              <h1 className="text-3xl md:text-5xl font-serif text-foreground mb-4 leading-tight">
                MindTrade – Learn Trading Without Risk
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                A beginner-friendly trading simulator designed to reduce fear and build confidence through guided learning.
              </p>
              <a
                href={figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                View Prototype →
              </a>
            </div>
            <div>
              <img src={mindtradeHero} alt="MindTrade App Mockups" className="w-full rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>

        {/* 2. Project Overview */}
        <SectionHeader num="01" title="Project Overview" />
        <div className="pl-8 mb-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Role", value: "UX/UI Designer" },
              { label: "Tools", value: "Figma, FigJam" },
              { label: "Duration", value: "4 Weeks" },
              { label: "Platform", value: "Mobile + Web" },
            ].map((item) => (
              <div key={item.label} className="bg-card border border-border rounded-xl p-4 text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="font-semibold text-foreground text-sm">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed">
            MindTrade helps beginner traders overcome fear and complexity by offering a risk-free trading environment with guided learning and real-time simulations.
          </p>
        </div>

        {/* 3. Problem Statement */}
        <SectionHeader num="02" title="Problem Statement" />
        <div className="pl-8 mb-14">
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-muted-foreground mb-4">💡 Beginner traders struggle with:</p>
            <ul className="space-y-2 mb-4">
              {["Fear of losing money", "Complex trading interfaces", "Lack of structured learning"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground italic">👉 Existing platforms focus on trading, not learning.</p>
          </div>
        </div>

        {/* 4. Research */}
        <SectionHeader num="03" title="Research" />
        <div className="pl-8 mb-14 space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">🔸 User Research</h3>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { stat: "70%", desc: "fear losing money" },
                { stat: "60%", desc: "drop off after first trade" },
                { stat: "80%", desc: "prefer mobile learning" },
              ].map((s) => (
                <div key={s.stat} className="bg-accent/10 border border-accent/20 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-accent">{s.stat}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-secondary">
                    {["Method", "Insight", "Opportunity"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {researchTable.map((r) => (
                    <tr key={r.method} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{r.method}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.insight}</td>
                      <td className="px-4 py-3 text-accent font-medium">{r.opportunity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 5. Personas */}
        <SectionHeader num="04" title="Personas" />
        <div className="pl-8 grid md:grid-cols-3 gap-4 mb-14">
          {personas.map((p) => (
            <div key={p.name} className="bg-card border border-border rounded-xl p-5 text-center">
              <img src={p.image} alt={p.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
              <h4 className="font-semibold text-foreground mb-3">{p.name}</h4>
              <ul className="space-y-2 text-left">
                {p.traits.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 6. User Journey Map */}
        <SectionHeader num="05" title="User Journey Map" />
        <div className="pl-8 mb-14">
          <div className="flex flex-wrap gap-2 mb-6">
            {journeySteps.map((j, i) => (
              <div key={j.step} className="flex items-center gap-2">
                <div className="bg-card border border-border rounded-xl px-4 py-3 text-center min-w-[100px]">
                  <p className="font-semibold text-foreground text-sm">{j.step}</p>
                  <p className="text-xs text-destructive mt-1">{j.painPoint}</p>
                  <p className="text-xs text-accent mt-1">{j.opportunity}</p>
                </div>
                {i < journeySteps.length - 1 && <span className="text-accent font-bold">→</span>}
              </div>
            ))}
          </div>
        </div>

        {/* 7. Competitive Analysis */}
        <SectionHeader num="06" title="Competitive Analysis" />
        <div className="pl-8 mb-14 overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-secondary">
                {["Feature", "TradingView", "eToro", "MindTrade"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => (
                <tr key={c.feature} className="border-t border-border hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{c.feature}</td>
                  <td className="px-4 py-3">{renderCheck(c.tradingView)}</td>
                  <td className="px-4 py-3">{renderCheck(c.eToro)}</td>
                  <td className="px-4 py-3">{renderCheck(c.mindTrade)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 8. Solution */}
        <SectionHeader num="07" title="Solution" />
        <div className="pl-8 grid sm:grid-cols-2 gap-4 mb-14">
          {[
            { icon: <TrendingUp size={20} />, title: "Trading Simulator", desc: "Practice with virtual money in realistic market conditions" },
            { icon: <BookOpen size={20} />, title: "Guided Learning Modules", desc: "Step-by-step lessons from basics to advanced strategies" },
            { icon: <BarChart3 size={20} />, title: "Performance Analytics", desc: "Track progress, identify patterns, and improve decisions" },
            { icon: <Trophy size={20} />, title: "Gamification", desc: "Badges, rewards, and leaderboards to keep users motivated" },
          ].map((f) => (
            <div key={f.title} className="bg-card border border-border rounded-xl p-5 flex gap-4 items-start">
              <div className="text-accent shrink-0 mt-0.5">{f.icon}</div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">{f.title}</h4>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 9. Wireframes → UI Screens (Figma link) */}
        <SectionHeader num="08" title="Wireframes & UI Screens" />
        <div className="pl-8 mb-14">
          <p className="text-muted-foreground mb-4">From low-fidelity wireframes to polished UI screens — every design decision was guided by user research and iterative testing.</p>
          <a
            href={figmaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
          >
            🎨 View Wireframes & UI on Figma →
          </a>
        </div>

        {/* 10. Design System */}
        <SectionHeader num="09" title="Design System" />
        <div className="pl-8 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-14">
          {[
            { label: "🎨 Colors", desc: "Primary, Secondary, Accent palette" },
            { label: "🔤 Typography", desc: "Clean, readable type hierarchy" },
            { label: "🔘 Components", desc: "Buttons, inputs, cards" },
            { label: "📱 Patterns", desc: "Consistent mobile UI patterns" },
          ].map((d) => (
            <div key={d.label} className="bg-card border border-border rounded-xl p-4">
              <p className="font-semibold text-foreground text-sm mb-1">{d.label}</p>
              <p className="text-xs text-muted-foreground">{d.desc}</p>
            </div>
          ))}
        </div>

        {/* 11. Usability Testing */}
        <SectionHeader num="10" title="Usability Testing" />
        <div className="pl-8 mb-14 overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-secondary">
                {["Task", "Issue Found", "Improvement"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {usabilityTests.map((t) => (
                <tr key={t.task} className="border-t border-border hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{t.task}</td>
                  <td className="px-4 py-3 text-destructive">{t.issue}</td>
                  <td className="px-4 py-3 text-accent font-medium">{t.improvement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 12. Final Outcome */}
        <SectionHeader num="11" title="Final Outcome" />
        <div className="pl-8 grid grid-cols-3 gap-4 mb-14">
          {[
            { metric: "+40%", label: "User retention" },
            { metric: "↓", label: "Reduced drop-off rate" },
            { metric: "✓", label: "Improved learning success" },
          ].map((m) => (
            <div key={m.label} className="bg-accent/10 border border-accent/20 rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-accent">{m.metric}</p>
              <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* 13. Prototype CTA */}
        <SectionHeader num="12" title="Prototype" />
        <div className="pl-8 mb-14 text-center">
          <a
            href={figmaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:opacity-90 transition-opacity text-lg"
          >
            👉 View Interactive Prototype
          </a>
        </div>

        {/* 14. Reflection */}
        <SectionHeader num="13" title="Reflection" />
        <div className="pl-8 mb-14">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-2">✅ What Worked</h4>
              <p className="text-sm text-muted-foreground">User research-driven approach led to a focused, beginner-friendly experience that addressed real pain points.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-2">📚 What I Learned</h4>
              <p className="text-sm text-muted-foreground">Understanding user psychology — especially fear and trust — is critical when designing financial products.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-2">🔄 What I'd Improve</h4>
              <p className="text-sm text-muted-foreground">More usability testing rounds and exploring AI-driven personalized learning paths for different user types.</p>
            </div>
          </div>
          <blockquote className="border-l-4 border-accent pl-5 py-3 bg-accent/5 rounded-r-xl text-muted-foreground italic">
            "I realized that in trading apps, reducing fear is more important than adding features."
          </blockquote>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            ← View All Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ── Generic Case Study Renderer ── */

const GenericCaseStudyPage = ({ study }: { study: GenericStudy }) => {
  const sections = [
    { title: "The Problem", content: study.problem },
    { title: "Research", content: study.research },
    { title: "User Flow", content: study.userFlow },
    { title: "Wireframes", content: study.wireframes },
    { title: "UI Design", content: study.uiDesign, figmaLink: study.figmaLink },
    { title: "Final Outcome", content: study.outcome },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {study.tags.map((tag) => (
              <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">{study.title}</h1>
          <img src={study.image} alt={study.title} className="w-full rounded-2xl shadow-lg" />
        </div>

        <div className="space-y-12">
          {sections.filter(s => s.content.trim() || s.figmaLink).map((section, i) => (
            <div key={section.title} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <SectionHeader num={`0${i + 1}`} title={section.title} />
              {section.content.trim() && (
                <p className="text-muted-foreground leading-relaxed pl-8 whitespace-pre-line">{section.content}</p>
              )}
              {section.figmaLink && (
                <div className="pl-8 mt-4">
                  <a
                    href={section.figmaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
                  >
                    🎨 View UI Design on Figma →
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            ← View All Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

/* ── Router component ── */

const CaseStudy = () => {
  const { id } = useParams<{ id: string }>();

  if (id === "pet-vaccination") {
    return <PetVaccinationCaseStudy />;
  }

  if (id === "construction-website") {
    return <FanmoseyCaseStudy />;
  }

  if (id === "hrms-dashboard") {
    return <MindTradeCaseStudy />;
  }

  const study = id ? genericCaseStudies[id] : null;

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif text-foreground mb-4">Case Study Not Found</h1>
          <Link to="/" className="text-accent hover:underline">← Back to Portfolio</Link>
        </div>
      </div>
    );
  }

  return <GenericCaseStudyPage study={study} />;
};

export default CaseStudy;
