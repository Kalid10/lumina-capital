import { Service, MarketMetrics, Leader } from "./types";

export const SERVICES: Service[] = [
  {
    id: "investment-advisory",
    num: "01",
    title: "Investment Advisory",
    description: "Bespoke corporate finance advisories crafted to structure stable capital layouts and position local establishments for institutional capital injection.",
    details: [
      "Capital raising preparation & private placement advisory",
      "Corporate valuation & transaction diligence",
      "Sovereign debt and debt structure optimization",
      "Asset allocation strategy for high-net-worth portfolios"
    ]
  },
  {
    id: "market-research",
    num: "02",
    title: "Market Research",
    description: "Empirically rigorous macroeconomic modeling, sector briefs, and feasibility analysis designed to illuminate opportunities and risk vectors.",
    details: [
      "Emerging Ethiopian Securities Exchange (ESX) briefs & updates",
      "Local market feasibility and demographic intelligence",
      "Asset valuation & strategic price-to-earnings reports",
      "Comprehensive sovereign risk updates and regulatory forecasts"
    ]
  },
  {
    id: "strategic-consulting",
    num: "03",
    title: "Strategic Consulting",
    description: "High-caliber corporate strategy modeling, joint venture structuring, and governance alignments in line with modern regulatory standards.",
    details: [
      "International market entry & joint venture strategy",
      "Institutional capacity building and change management",
      "Corporate governance structure alignments",
      "ECMA capital licensing and readiness compliance"
    ]
  }
];

export const MARKET_METRICS: MarketMetrics[] = [
  {
    label: "Milestone 01 // NEW EXCHANGE",
    value: "Market Launching Soon",
    growth: "Ethiopia is establishing its very first official modern securities exchange (ESX).",
    source: "Exchange Establishment Plan"
  },
  {
    label: "Milestone 02 // INITIAL PARTICIPANTS",
    value: "Banks & Telecom First",
    growth: "State telecom and private commercial banks will be among the active pioneer listings.",
    source: "First Listing Round"
  },
  {
    label: "Milestone 03 // SAFETY & SECURITY",
    value: "Strong Legal Safeguards",
    growth: "Approved regulations protect your enterprise with transparent modern standards.",
    source: "Proclamation No. 1248/2021"
  }
];

export const LEADERS: Leader[] = [
  {
    id: "eleni-zewde",
    name: "Dr. Eleni Zewde",
    role: "Chairman & Sovereign Strategist",
    roleType: "board",
    indexStr: "DIR-01",
    academic: "Wharton School, PhD in Finance",
    bio: "Dr. Zewde advises state enterprises and private cabinets on capital mobilization frameworks with 22 years of trans-national macroeconomic strategy expertise.",
    focus: "Sovereign Listings & Market Architecture",
    history: "Former Principal Financial Economist, International Monetary Fund (IMF)",
    initials: "EZ"
  },
  {
    id: "yonas-solomon",
    name: "Yonas Solomon, Esq.",
    role: "Non-Executive Director & Senior Legal Trustee",
    roleType: "board",
    indexStr: "DIR-02",
    academic: "Harvard Law School, LL.M.",
    bio: "Yonas structures institutional joint ventures of substantial scale, offering critical checks on governance integrity and ECMA compliance protocols.",
    focus: "Statutory Law & Joint-Venture Structuring",
    history: "Senior Partner, Solomon & Associates Corporate Counsel",
    initials: "YS"
  },
  {
    id: "aida-yohannes",
    name: "Aida Yohannes",
    role: "Securitization Trustee & Investment Chair",
    roleType: "board",
    indexStr: "DIR-03",
    academic: "London School of Economics, MSc in Finance",
    bio: "Aida supervises risk hedging indexes, guiding private clients and state entities on the emerging secondary market debt placements.",
    focus: "Debt Securitization & Portfolio Engineering",
    history: "Former Director of Treasury Operations, National Bank of Ethiopia",
    initials: "AY"
  },
  {
    id: "marcus-vance",
    name: "Prof. Marcus Vance",
    role: "Strategic FinTech & Exchange Advisor",
    roleType: "advisor",
    indexStr: "ADV-01",
    academic: "Oxford University, MSc in Computer Science",
    bio: "Prof. Vance helps architect electronic clearing, settlement systems, and trade verification protocols for our sovereign clients.",
    focus: "Exchange Infrastructures & Tech Implementations",
    history: "Former Market Architecture Consultant, London Stock Exchange (LSE)",
    initials: "MV"
  },
  {
    id: "selamawit-kebede",
    name: "Selamawit Kebede",
    role: "Regulatory & ECMA Compliance Counsel",
    roleType: "advisor",
    indexStr: "ADV-02",
    academic: "Addis Ababa University, LL.D.",
    bio: "Selamawit provides real-time guidance on ECMA compliance directives, helping state enterprises adapt models parallel to Proclamation No. 1248/2021.",
    focus: "Sovereign Compliance & Licensing Frameworks",
    history: "Former Lead Regulatory Analyst, Ethiopian Ministry of Revenues",
    initials: "SK"
  }
];
