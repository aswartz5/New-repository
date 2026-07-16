import type { FAQ } from "@/lib/content";

export interface CityData {
  slug: string;
  city: string;
  state: string;
  stateAbbr: "VA" | "NC";
  county: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSub: string;
  intro: string;
  localContext: string;
  industries: string[];
  nearbyAreas: string[];
  faqs: FAQ[];
}

export const CITIES: CityData[] = [
  {
    slug: "virginia-beach",
    city: "Virginia Beach",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Virginia Beach",
    metaTitle: "Managed IT Services Virginia Beach, VA",
    metaDescription:
      "Crossguard Cyber provides managed IT support and cybersecurity for small businesses in Virginia Beach, VA. 24/7 monitoring, fast response, flat monthly rate. Get a free IT assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Virginia Beach Businesses",
    heroSub:
      "Local support. Enterprise-grade security. One flat monthly rate — no long-term contracts required.",
    intro:
      "Virginia Beach businesses face the same cyber threats as Fortune 500 companies — without the in-house IT department to fight back. Crossguard Cyber delivers managed IT support and SOC-backed cybersecurity built for the size and budget of Virginia Beach SMBs, from the Oceanfront to Kempsville and everywhere in between.",
    localContext:
      "From hospitality and tourism businesses along the boardwalk to professional services firms in Town Center, Virginia Beach runs on technology that has to work. With one of the highest concentrations of small businesses in Hampton Roads, and proximity to multiple military installations, the region is a high-priority target for ransomware and phishing attacks — and most SMBs are underprepared. We serve businesses across all Virginia Beach neighborhoods including Oceanfront, Town Center, Hilltop, Kempsville, Princess Anne, and Great Neck.",
    industries: [
      "Hospitality & Tourism",
      "Real Estate & Property Management",
      "Healthcare & Medical Practices",
      "Legal & Professional Services",
      "Retail & Restaurant",
      "Construction & Contractors",
    ],
    nearbyAreas: ["Norfolk", "Chesapeake", "Portsmouth", "Suffolk"],
    faqs: [
      {
        question: "Do you provide managed IT services in Virginia Beach?",
        answer:
          "Yes. Crossguard Cyber provides on-site and remote managed IT support throughout Virginia Beach, including Town Center, Kempsville, Oceanfront, Princess Anne, and surrounding areas. We offer same-day on-site response for critical issues.",
      },
      {
        question: "What cybersecurity services do you offer Virginia Beach small businesses?",
        answer:
          "We provide managed endpoint detection and response (EDR) backed by a 24/7 SOC, email security, multi-factor authentication setup, security awareness training, HIPAA compliance alignment, and cyber-insurance readiness assessments.",
      },
      {
        question: "How much does managed IT support cost in Virginia Beach?",
        answer:
          "Our managed IT plans start at a flat per-user monthly rate with no long-term contract required on our core tiers. Most Virginia Beach SMBs with 5–50 users find our Guard or Fortify plan covers everything they need. Contact us for a free assessment and exact quote.",
      },
      {
        question: "How fast can Crossguard respond to an IT emergency in Virginia Beach?",
        answer:
          "Our critical response SLA is under 15 minutes for remote issues. For on-site support in Virginia Beach, we typically dispatch same day. After-hours and emergency support is included in all plans.",
      },
      {
        question: "Do you work with hospitality and tourism businesses in Virginia Beach?",
        answer:
          "Absolutely. We support hotels, restaurants, and tourism-related businesses throughout Virginia Beach. We understand the uptime demands of hospitality — from POS systems to guest Wi-Fi infrastructure — and build your IT environment accordingly.",
      },
    ],
  },
  {
    slug: "norfolk",
    city: "Norfolk",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Norfolk",
    metaTitle: "Managed IT Services Norfolk, VA",
    metaDescription:
      "Managed IT support and cybersecurity for Norfolk, VA small businesses. SOC-backed protection, fast local response, no long-term contracts. Free IT risk assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Norfolk Businesses",
    heroSub:
      "Protecting Norfolk's small businesses with enterprise-grade IT and cybersecurity — at a price that actually makes sense.",
    intro:
      "Norfolk is home to one of the world's largest naval bases, a thriving healthcare sector, and thousands of small businesses that power Hampton Roads' economy. Crossguard Cyber provides managed IT support and cybersecurity designed for the real threats facing Norfolk SMBs — from ransomware targeting healthcare practices to phishing attacks on law firms and professional services.",
    localContext:
      "Businesses near Naval Station Norfolk, Ghent, Downtown, and the medical corridor along Colley Avenue operate in one of the most targeted cyber environments in the country. Defense contractors, medical practices, and law firms are prime ransomware targets. We understand the compliance requirements — HIPAA, cyber-insurance readiness — that Norfolk businesses face daily. We serve clients throughout Norfolk including Downtown, Ghent, Ghent Square, Ocean View, Norview, Park Place, and Wards Corner.",
    industries: [
      "Healthcare & Medical Practices",
      "Legal & Professional Services",
      "Defense & Government Contractors",
      "Finance & Accounting",
      "Nonprofit Organizations",
      "Retail & Small Business",
    ],
    nearbyAreas: ["Virginia Beach", "Portsmouth", "Chesapeake", "Suffolk"],
    faqs: [
      {
        question: "Do you provide managed IT services in Norfolk, Virginia?",
        answer:
          "Yes. Crossguard Cyber serves businesses throughout Norfolk, including Downtown, Ghent, Ocean View, and surrounding neighborhoods. We provide both remote support and on-site dispatch for Norfolk clients.",
      },
      {
        question: "Can you help our Norfolk medical practice with HIPAA compliance?",
        answer:
          "Yes. We provide HIPAA-aligned IT management for medical practices, dental offices, and healthcare organizations in Norfolk. This includes encrypted data handling, access controls, audit logging, business associate agreements, and security risk assessments required under HIPAA.",
      },
      {
        question: "Do you work with defense contractors and government-adjacent businesses in Norfolk?",
        answer:
          "Yes. We work with defense contractors, subcontractors, and government-adjacent businesses throughout Norfolk. We provide managed IT and 24/7 SOC-backed security monitoring to keep sensitive systems protected and operations running without interruption.",
      },
      {
        question: "What is your response time for IT emergencies in Norfolk?",
        answer:
          "Remote critical issues are addressed within 15 minutes. On-site dispatch to Norfolk is typically same day for business-hour emergencies and available after-hours for critical outages included in your plan.",
      },
    ],
  },
  {
    slug: "chesapeake",
    city: "Chesapeake",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Chesapeake",
    metaTitle: "Managed IT Services Chesapeake, VA",
    metaDescription:
      "Crossguard Cyber delivers managed IT support and cybersecurity for Chesapeake, VA businesses. Flat-rate plans, 24/7 monitoring, local on-site response. Get your free assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Chesapeake Businesses",
    heroSub:
      "Chesapeake's fastest-growing businesses trust Crossguard for IT that scales with them — and security that never takes a day off.",
    intro:
      "Chesapeake is one of Virginia's fastest-growing cities, and its businesses are outgrowing the 'break-fix' IT model fast. Crossguard Cyber provides proactive managed IT and SOC-backed cybersecurity for Chesapeake SMBs in logistics, retail, construction, and professional services — so you spend less time fighting tech fires and more time growing.",
    localContext:
      "From the busy retail corridors along Greenbrier Parkway to the logistics and warehouse hubs near I-64 and the Chesapeake Expressway, Chesapeake's businesses depend on technology staying up. As the city grows, so do the cyber threats targeting local small businesses — often with outdated systems, no backup, and zero security monitoring. We serve clients throughout Chesapeake including Greenbrier, Great Bridge, Deep Creek, Western Branch, South Norfolk, and Hickory.",
    industries: [
      "Logistics & Warehousing",
      "Construction & Contractors",
      "Retail & Restaurants",
      "Healthcare & Dental",
      "Real Estate",
      "Manufacturing & Industrial",
    ],
    nearbyAreas: ["Norfolk", "Virginia Beach", "Suffolk", "Portsmouth"],
    faqs: [
      {
        question: "Do you provide managed IT services in Chesapeake, Virginia?",
        answer:
          "Yes. Crossguard Cyber provides managed IT support and cybersecurity throughout Chesapeake, including Greenbrier, Great Bridge, Deep Creek, Western Branch, and surrounding areas. We offer remote support and local on-site dispatch.",
      },
      {
        question: "We're a small Chesapeake business with 10 employees. Can you help us?",
        answer:
          "Absolutely. Our Guard tier is designed specifically for businesses with fewer than 25 users. You get managed IT support, SOC-backed EDR security, help desk access, and proactive monitoring — all for a simple flat per-user monthly rate.",
      },
      {
        question: "Do you support construction and contractor businesses in Chesapeake?",
        answer:
          "Yes. We work with general contractors, specialty subcontractors, and construction firms throughout Chesapeake. We set up and secure field devices, job site connectivity, estimating software, and back-office systems — with the flexibility your field-based team needs.",
      },
      {
        question: "Can you help a Chesapeake business get cyber-insurance ready?",
        answer:
          "Yes. Many cyber insurers now require multi-factor authentication, endpoint protection, and documented security policies before issuing or renewing coverage. We help Chesapeake businesses implement and document all required controls so you can qualify — and keep rates manageable.",
      },
    ],
  },
  {
    slug: "newport-news",
    city: "Newport News",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Newport News",
    metaTitle: "Managed IT Services Newport News, VA",
    metaDescription:
      "Managed IT support and cybersecurity for Newport News, VA small businesses. 24/7 SOC-backed monitoring, HIPAA alignment, flat monthly rate. Free IT risk assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Newport News Businesses",
    heroSub:
      "From Denbigh to downtown — managed IT and security built for the businesses that keep Newport News moving.",
    intro:
      "Newport News has a unique business environment shaped by shipbuilding, defense contracting, and a growing professional services sector. Whether you're a subcontractor supporting Newport News Shipbuilding, a healthcare practice near CHKD, or a retail business in Denbigh, Crossguard Cyber delivers the managed IT and cybersecurity your operation requires — without enterprise pricing.",
    localContext:
      "Newport News businesses face heightened cybersecurity requirements, particularly those in the defense and maritime supply chain. Healthcare and professional services firms in the City Center area face constant phishing and ransomware threats. We serve clients throughout Newport News including Denbigh, City Center, Hilton, Oyster Point, Port Warwick, and Beachmont.",
    industries: [
      "Defense Contractors & Subcontractors",
      "Shipbuilding & Maritime",
      "Healthcare & Medical",
      "Professional Services",
      "Retail & Small Business",
      "Education & Nonprofits",
    ],
    nearbyAreas: ["Hampton", "Poquoson", "Williamsburg", "York County"],
    faqs: [
      {
        question: "Do you provide managed IT services in Newport News, Virginia?",
        answer:
          "Yes. Crossguard Cyber provides managed IT support and cybersecurity for businesses throughout Newport News, including Denbigh, City Center, Oyster Point, Hilton, and surrounding areas. Both remote and on-site support are available.",
      },
      {
        question: "Do you support defense and maritime businesses in Newport News?",
        answer:
          "Yes. We provide managed IT and 24/7 SOC-backed security for defense contractors, shipbuilding-adjacent businesses, and maritime firms in Newport News. We keep your systems monitored, your data protected, and your operations running.",
      },
      {
        question: "Do you work with healthcare businesses near CHKD and Riverside in Newport News?",
        answer:
          "Yes. We provide HIPAA-aligned managed IT for medical practices, specialty clinics, and healthcare-adjacent businesses in Newport News. This includes secure device management, encrypted communications, access control, and required security risk assessments.",
      },
      {
        question: "What makes Crossguard different from other IT companies serving Newport News?",
        answer:
          "We're security-first — every plan includes managed EDR with 24/7 SOC monitoring, not just help desk support. We also understand the specific compliance requirements facing Newport News businesses in defense and healthcare, and we speak plain English rather than IT jargon.",
      },
    ],
  },
  {
    slug: "hampton",
    city: "Hampton",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Hampton",
    metaTitle: "Managed IT Services Hampton, VA",
    metaDescription:
      "Managed IT support and cybersecurity for Hampton, VA businesses. SOC-backed protection, fast local response, no long-term contracts. Free IT risk assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Hampton Businesses",
    heroSub:
      "Hampton businesses deserve IT support that shows up — and security that never clocks out.",
    intro:
      "Hampton sits at the heart of Hampton Roads — home to Langley Air Force Base, a growing business corridor, and thousands of small businesses that need IT and cybersecurity to work without interruption. Crossguard Cyber provides managed IT support and SOC-backed protection for Hampton SMBs, with local on-site availability and a flat monthly rate that keeps your budget predictable.",
    localContext:
      "Hampton's business community spans defense contractors supporting Langley AFB and Fort Monroe, retail and restaurant operations on Mercury Boulevard, medical practices, and a growing professional services sector near downtown. Many Hampton businesses carry compliance obligations — HIPAA for healthcare — and most are underprotected against the phishing and ransomware campaigns targeting Virginia Peninsula businesses. We serve clients throughout Hampton including Phoebus, Fox Hill, Buckroe, Wythe, Mercury Boulevard corridor, and downtown Hampton.",
    industries: [
      "Defense & Aerospace Contractors",
      "Healthcare & Medical Practices",
      "Retail & Restaurants",
      "Professional & Legal Services",
      "Nonprofits & Education",
      "Construction & Trade Services",
    ],
    nearbyAreas: ["Newport News", "Poquoson", "Norfolk", "York County"],
    faqs: [
      {
        question: "Do you provide managed IT services in Hampton, Virginia?",
        answer:
          "Yes. Crossguard Cyber provides managed IT and cybersecurity for businesses throughout Hampton, including Phoebus, Fox Hill, Buckroe, Wythe, and the Mercury Boulevard corridor. We offer remote support and local on-site dispatch.",
      },
      {
        question: "What cybersecurity services do you offer Hampton small businesses?",
        answer:
          "We provide managed endpoint detection and response (EDR) with 24/7 SOC-backed monitoring, email security, multi-factor authentication, security awareness training, and HIPAA compliance alignment — all included in a single flat monthly rate.",
      },
      {
        question: "Do you support Hampton businesses with ties to Langley AFB?",
        answer:
          "Yes. We work with defense contractors and government-adjacent businesses in Hampton, providing managed IT and 24/7 SOC-backed security monitoring to protect sensitive systems and keep operations running smoothly.",
      },
      {
        question: "How quickly can Crossguard respond to an IT outage in Hampton?",
        answer:
          "Remote critical response is under 15 minutes. On-site dispatch to Hampton is typically same day during business hours. Emergency after-hours support is included in all plans at no additional charge.",
      },
    ],
  },
  {
    slug: "suffolk",
    city: "Suffolk",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Suffolk",
    metaTitle: "Managed IT Services Suffolk, VA",
    metaDescription:
      "Managed IT support and cybersecurity for Suffolk, VA businesses. Flat-rate plans, 24/7 monitoring, local on-site response. Get your free IT assessment today.",
    heroHeadline: "Managed IT & Cybersecurity for Suffolk Businesses",
    heroSub:
      "Suffolk is growing fast — make sure your IT and security can keep up.",
    intro:
      "Suffolk is one of Virginia's largest cities by land area and one of its fastest-growing by population. As new businesses open and established ones expand, the demand for reliable IT and real cybersecurity has never been higher. Crossguard Cyber delivers managed IT support and SOC-backed cybersecurity built for Suffolk SMBs in manufacturing, agriculture, retail, and professional services.",
    localContext:
      "Suffolk's business mix is unique: large food manufacturing operations, agricultural businesses, retail along Route 58 and Harbour View, and a growing professional services community. Many Suffolk businesses are behind the curve on cybersecurity — using consumer-grade antivirus, no offsite backup, and no security monitoring. That gap is exactly what ransomware attackers exploit. We serve clients throughout Suffolk including Harbour View, downtown Suffolk, Westhaven, Sleepy Hole, and the Route 58 business corridor.",
    industries: [
      "Manufacturing & Food Production",
      "Agriculture & Agribusiness",
      "Retail & Restaurants",
      "Healthcare & Medical",
      "Professional & Legal Services",
      "Construction & Trade",
    ],
    nearbyAreas: ["Chesapeake", "Norfolk", "Portsmouth", "Isle of Wight County"],
    faqs: [
      {
        question: "Do you provide managed IT services in Suffolk, Virginia?",
        answer:
          "Yes. Crossguard Cyber provides managed IT and cybersecurity for businesses throughout Suffolk, including Harbour View, downtown Suffolk, and the Route 58 corridor. Both remote and on-site support are available.",
      },
      {
        question: "Our Suffolk business is small — do we need managed IT?",
        answer:
          "If your business depends on computers, email, or the internet to operate, you need managed IT. Small businesses are among the most targeted by cyberattacks because they're often the least protected. Our Guard plan gives Suffolk SMBs enterprise-grade security and IT support at a price point built for small businesses.",
      },
      {
        question: "Do you support manufacturing or industrial businesses in Suffolk?",
        answer:
          "Yes. We work with manufacturing and industrial operations in Suffolk to secure their office and operational technology environments, protect sensitive business data, and ensure IT uptime for business-critical systems.",
      },
      {
        question: "Can you set up secure remote work for our Suffolk team?",
        answer:
          "Yes. We design and implement secure remote work environments including VPN, multi-factor authentication, encrypted communications, and monitored endpoint protection — so your Suffolk team can work from anywhere safely.",
      },
    ],
  },
  {
    slug: "portsmouth",
    city: "Portsmouth",
    state: "Virginia",
    stateAbbr: "VA",
    county: "Portsmouth",
    metaTitle: "Managed IT Services Portsmouth, VA",
    metaDescription:
      "Managed IT support and cybersecurity for Portsmouth, VA businesses. 24/7 SOC-backed monitoring, local on-site support, flat monthly rate. Free IT risk assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Portsmouth Businesses",
    heroSub:
      "Portsmouth's small businesses deserve IT support that's local, fast, and actually understands your needs.",
    intro:
      "Portsmouth has a close-knit business community built around healthcare, maritime, and a growing waterfront economy. Crossguard Cyber provides managed IT support and SOC-backed cybersecurity for Portsmouth SMBs — with local on-site availability, flat-rate pricing, and a team that speaks plain English, not ticket numbers.",
    localContext:
      "Businesses near Naval Medical Center Portsmouth, the waterfront, Olde Towne, and along Frederick Boulevard face the same cybersecurity threats as any Hampton Roads business — phishing, ransomware, business email compromise — but often with far less protection. Healthcare businesses near Portsmouth's medical corridor carry HIPAA obligations. We serve clients throughout Portsmouth including Olde Towne, Cradock, Churchland, Cavalier Manor, and Prentis Park.",
    industries: [
      "Healthcare & Medical Practices",
      "Maritime & Port-Adjacent Business",
      "Retail & Restaurants",
      "Legal & Professional Services",
      "Nonprofits",
      "Construction & Trade",
    ],
    nearbyAreas: ["Norfolk", "Chesapeake", "Suffolk", "Virginia Beach"],
    faqs: [
      {
        question: "Do you provide managed IT services in Portsmouth, Virginia?",
        answer:
          "Yes. Crossguard Cyber provides managed IT support and cybersecurity for businesses throughout Portsmouth, including Olde Towne, Cradock, Churchland, and surrounding neighborhoods. We offer remote support and local on-site dispatch.",
      },
      {
        question: "Can you help our Portsmouth healthcare practice with HIPAA compliance?",
        answer:
          "Yes. We provide HIPAA-aligned IT management for medical offices, dental practices, and healthcare businesses in Portsmouth — including secure data handling, access controls, audit logging, and required security risk assessments.",
      },
      {
        question: "What IT support options do you have for Portsmouth small businesses?",
        answer:
          "We offer fully managed IT plans that cover your entire IT environment — devices, network, security, help desk, and 24/7 monitoring — for a flat per-user monthly rate. No project fees for routine work, no long-term contract required.",
      },
      {
        question: "How quickly can you respond to IT issues in Portsmouth?",
        answer:
          "Remote critical issues are addressed within 15 minutes. On-site response to Portsmouth is typically same day. After-hours emergency support is included in all plans.",
      },
    ],
  },
  {
    slug: "elizabeth-city",
    city: "Elizabeth City",
    state: "North Carolina",
    stateAbbr: "NC",
    county: "Pasquotank County",
    metaTitle: "Managed IT Services Elizabeth City, NC",
    metaDescription:
      "Managed IT support and cybersecurity for Elizabeth City, NC businesses. SOC-backed monitoring, flat monthly rate, no long-term contracts. Get a free IT assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Elizabeth City Businesses",
    heroSub:
      "Big-city IT protection for Elizabeth City businesses — without the big-city price tag.",
    intro:
      "Elizabeth City businesses have historically had limited access to enterprise-grade IT support without driving to the Triangle or Hampton Roads. Crossguard Cyber bridges that gap — providing managed IT and SOC-backed cybersecurity for Elizabeth City SMBs, with remote support and on-site availability across Pasquotank County and the surrounding region.",
    localContext:
      "Elizabeth City's economy is anchored by the US Coast Guard Base Elizabeth City, Elizabeth City State University, Sentara Albemarle Medical Center, and a resilient small business community in the downtown and US 17 corridor. Healthcare and education-adjacent businesses carry HIPAA compliance obligations, and all local businesses face the same ransomware and phishing threats as larger metro areas. We serve clients in Elizabeth City and across Pasquotank, Perquimans, Camden, and Chowan counties.",
    industries: [
      "Healthcare & Medical Practices",
      "Education & Nonprofits",
      "Defense & Government Contractors",
      "Retail & Restaurants",
      "Agriculture & Food Processing",
      "Professional Services",
    ],
    nearbyAreas: ["Edenton", "Hertford", "Camden", "Moyock", "Currituck"],
    faqs: [
      {
        question: "Do you provide managed IT services in Elizabeth City, NC?",
        answer:
          "Yes. Crossguard Cyber provides remote managed IT and cybersecurity support to Elizabeth City businesses, with on-site availability across Pasquotank County and surrounding areas including Edenton, Hertford, and Camden County.",
      },
      {
        question: "Is there a local IT company that serves Elizabeth City, North Carolina?",
        answer:
          "Crossguard Cyber serves Elizabeth City and the surrounding Albemarle Sound region. We provide the same managed IT and cybersecurity services available to Hampton Roads businesses — 24/7 monitoring, managed EDR, help desk support, and compliance alignment — with on-site availability when needed.",
      },
      {
        question: "Can you help our Elizabeth City medical practice with HIPAA compliance?",
        answer:
          "Yes. We work with medical offices and healthcare businesses in Elizabeth City to implement HIPAA-required security controls, including encrypted data handling, access management, audit logging, and annual security risk assessments.",
      },
      {
        question: "Do you support small businesses in rural northeastern North Carolina?",
        answer:
          "Yes. We specialize in supporting SMBs in areas that don't have easy access to enterprise IT services. Remote support handles most issues instantly; on-site visits are available for hardware, setup, and critical situations.",
      },
    ],
  },
  {
    slug: "moyock",
    city: "Moyock",
    state: "North Carolina",
    stateAbbr: "NC",
    county: "Currituck County",
    metaTitle: "Managed IT Services Moyock, NC",
    metaDescription:
      "Managed IT support and cybersecurity for Moyock, NC businesses. Local to the Virginia border, fast on-site response, flat monthly rate. Free IT risk assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Moyock Businesses",
    heroSub:
      "Right on the Virginia border — Crossguard brings Hampton Roads-level IT and security to Moyock businesses.",
    intro:
      "Moyock sits at the gateway between Virginia and North Carolina, home to a fast-growing community of small businesses, contractors, and commuters. Crossguard Cyber provides managed IT and cybersecurity for Moyock and northern Currituck County businesses — with the same level of service and response speed as our Hampton Roads clients, just across the border.",
    localContext:
      "As one of the fastest-growing communities in the region, Moyock is seeing rapid business growth in retail, construction, healthcare, and professional services. Many of these businesses are setting up their IT for the first time or outgrowing consumer-grade solutions. Crossguard helps Moyock businesses build secure, reliable IT foundations from the start — or fix what isn't working. We serve clients in Moyock and throughout northern Currituck County, including Barco, Maple, and Shawboro.",
    industries: [
      "Construction & Contractors",
      "Retail & Small Business",
      "Healthcare & Dental",
      "Professional Services",
      "Real Estate",
      "Agriculture",
    ],
    nearbyAreas: ["Chesapeake, VA", "Virginia Beach, VA", "Currituck", "Elizabeth City"],
    faqs: [
      {
        question: "Do you provide managed IT services in Moyock, NC?",
        answer:
          "Yes. Crossguard Cyber provides managed IT support and cybersecurity for businesses in Moyock and throughout Currituck County. Our proximity to the Virginia border means fast on-site availability alongside full remote support.",
      },
      {
        question: "Is Moyock, NC in your service area?",
        answer:
          "Yes. Moyock and northern Currituck County are part of our core service area. Because we're based in Hampton Roads, we can dispatch on-site to Moyock quickly — and our remote support team is available 24/7 regardless of location.",
      },
      {
        question: "Our Moyock business is just getting started. When should we set up managed IT?",
        answer:
          "The best time is before you have a problem. We help new and growing Moyock businesses set up secure, scalable IT from day one — the right devices, the right network, email, backups, and security monitoring — so you don't spend years undoing bad decisions made in a hurry.",
      },
      {
        question: "Do you serve construction and contractor businesses in the Moyock area?",
        answer:
          "Yes. We work with general contractors, specialty trades, and construction firms across northern Currituck County. We handle office IT, field devices, estimating and project management software, and secure remote access for your team.",
      },
    ],
  },
  {
    slug: "currituck",
    city: "Currituck",
    state: "North Carolina",
    stateAbbr: "NC",
    county: "Currituck County",
    metaTitle: "Managed IT Services Currituck County, NC",
    metaDescription:
      "Managed IT support and cybersecurity for Currituck County, NC businesses. SOC-backed protection, flat monthly rate, on-site and remote support. Free IT assessment.",
    heroHeadline: "Managed IT & Cybersecurity for Currituck County Businesses",
    heroSub:
      "From the Outer Banks gateway to the Virginia line — Crossguard keeps Currituck businesses protected and running.",
    intro:
      "Currituck County's business community spans the Outer Banks gateway, vacation rental management, agriculture, and a rapidly growing residential market. Crossguard Cyber provides managed IT and SOC-backed cybersecurity for Currituck businesses that need enterprise-grade protection without an enterprise-sized budget.",
    localContext:
      "Currituck County's economy is shaped by tourism, real estate, and its role as a gateway to the Outer Banks. Property management companies, vacation rental businesses, real estate agencies, and agricultural operations all depend on reliable IT — and are increasingly targeted by cybercriminals exploiting seasonal staffing and remote management. We serve businesses throughout Currituck County including Currituck, Moyock, Barco, Maple, Shawboro, Grandy, and Corolla.",
    industries: [
      "Vacation Rental & Property Management",
      "Real Estate & Development",
      "Tourism & Hospitality",
      "Agriculture",
      "Retail & Small Business",
      "Construction & Contractors",
    ],
    nearbyAreas: ["Moyock", "Chesapeake, VA", "Virginia Beach, VA", "Elizabeth City"],
    faqs: [
      {
        question: "Do you provide managed IT services in Currituck County, NC?",
        answer:
          "Yes. Crossguard Cyber provides managed IT and cybersecurity for businesses throughout Currituck County, including Moyock, Barco, Maple, Grandy, Shawboro, and Corolla. We offer both remote support and on-site availability.",
      },
      {
        question: "Do you support vacation rental and property management companies in Currituck?",
        answer:
          "Yes. We work with vacation rental managers and property management companies in Currituck County to secure their systems, set up reliable remote access, protect guest and owner data, and ensure their software platforms stay running smoothly.",
      },
      {
        question: "Can you support our Currituck business during the busy Outer Banks tourist season?",
        answer:
          "Absolutely. Our 24/7 monitoring means your systems are watched around the clock — not just during business hours. If something goes wrong during peak season, we're on it before it becomes a crisis.",
      },
      {
        question: "What managed IT plans do you offer for small businesses in Currituck County?",
        answer:
          "We offer flat per-user monthly plans with no long-term contract required on core tiers. Our Guard plan covers managed IT support, SOC-backed endpoint security, and 24/7 monitoring — everything a small Currituck business needs to operate confidently.",
      },
    ],
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export const CITY_SLUGS = CITIES.map((c) => c.slug);
