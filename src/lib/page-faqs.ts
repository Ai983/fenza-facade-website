// FAQ lists shown on individual pages, gathered here so the FAQ hub (/faq) can show the same
// answers without copying them. Each page still renders (and marks up) its own list; the hub links back.
// Moved here unchanged from Home, Testing, Sectors, Quality & Safety and Locations (2026-12-26).

import type { FaqItem } from "./seo";
import { SERVED_SENTENCE } from "./location-index";

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What does Fenza Facade Engineering make?",
    answer:
      "Fenza is a dedicated building-envelope manufacturer. We design, fabricate and install curtain wall, structural glazing, spider glazing, aluminium windows and doors, cladding, rain-screen facades, louvers, railings, skylights and pergolas — thirteen system families in all.",
  },
  {
    question: "Where does Fenza Facade Engineering work?",
    answer: `Fenza takes on facade projects across India, including ${SERVED_SENTENCE}. Every facade is engineered and fabricated on Fenza's own aluminium line in Gurugram, Haryana.`,
  },
  {
    question: "Which facade standards does Fenza work to?",
    answer:
      "Fenza's systems are designed and tested against reference standards including IS 1948 and, as specified per project, ASTM E283, E330 and E331 and EN 12207, 12208 and 12210 for air, water and structural performance.",
  },
];

export const TESTING_FAQS: FaqItem[] = [
  {
    question: "What is a facade mock-up?",
    answer:
      "A full-size sample of a representative part of the facade, built from the approved shop drawings with the real profiles, glass, gaskets, sealants and fixings. A performance mock-up is tested in a laboratory; a visual mock-up is used to agree how the facade will look.",
  },
  {
    question: "In what order are the tests done?",
    answer:
      "Usually air leakage first, then water penetration, then the structural test. Many specifications repeat the air and water tests after the structural load, to confirm that nothing opened up. The project specification sets the order and the pressures.",
  },
  {
    question: "Who carries out the tests?",
    answer:
      "Usually an independent test laboratory, with the facade consultant and the client's team witnessing and approving the result before production, as the project specification requires.",
  },
  {
    question: "Does passing the tests mean a facade will never leak?",
    answer:
      "No. The tests check a sample, at set pressures, at one point in time. Site workmanship, building movement and ageing of seals are separate questions, which is why specifications often add on-site and long-term checks.",
  },
  {
    question: "Are test reports available for Fenza systems?",
    answer:
      "Test reports are issued by the testing laboratory against the approved project mock-up. Fenza Facade Engineering is newly established, so please ask us about the status of reports for a particular system rather than assuming they exist.",
  },
];

export const SECTORS_FAQS: FaqItem[] = [
  {
    question: "Which building types does Fenza Facade Engineering make facades for?",
    answer:
      "Fenza Facade Engineering builds envelopes across eight building types: commercial towers, corporate offices and IT parks, residential high-rise, hospitality and serviced apartments, retail and mixed-use, institutional and healthcare, aviation and public infrastructure, and industrial and factory buildings. The same thirteen system families serve all eight.",
  },
  {
    question: "Does Fenza work on aviation and public infrastructure projects?",
    answer:
      "Aviation and public infrastructure is within the applications of the Fenza system range — large-span cladding, skylights and glazing. Aviation experience in the record, including Rajiv Gandhi International Airport, is the career record of Akhilesh Kumar Singh, Director — Facade Projects, rather than a completed Fenza project.",
  },
];

export const QUALITY_FAQS: FaqItem[] = [
  {
    question: "How does Fenza Facade Engineering control facade quality?",
    answer:
      "Tolerance is held at the profile level: servo-driven cutting to ±0.1 mm, routed drainage and end-milled joints. Control is applied in four places — in-process checks at the machine, batch verification against the approved shop drawing, machine condition monitoring so tolerance does not drift across a run, and a sign-off before anything is despatched.",
  },
  {
    question: "What safety measures does Fenza apply on site?",
    answer:
      "Safety is planned before work begins: management commitment and planning, risk assessment, safe work planning and permit to work. On site that becomes supervision and inspection, personal protective equipment, controlled work at height and controlled lifting and equipment use, supported by housekeeping and 5S, health and welfare, emergency preparedness and environmental protection.",
  },
  {
    question: "Who installs Fenza facades?",
    answer:
      "Fenza Facade Engineering's own site teams. Erection follows fabrication and in-process inspection on Fenza's own line, and runs to the agreed programme rather than being subcontracted out.",
  },
];

export const LOCATIONS_FAQS: FaqItem[] = [
  {
    question: "Which cities does Fenza Facade Engineering work in?",
    answer: `Fenza takes on facade projects across India, including ${SERVED_SENTENCE}. Every facade is engineered and fabricated on Fenza's own aluminium line in Gurugram, Haryana.`,
  },
  {
    question: "Does Fenza have offices in other cities?",
    answer:
      "Fenza works from its facility in Gurugram, Haryana. Projects in other cities are engineered and fabricated there, and the site visit, delivery and installation are planned with the client for each project.",
  },
  {
    question: "Can Fenza take on a project in a city that is not listed?",
    answer:
      "Yes. The listed cities are where we focus, not a limit. Send the project location and drawings through the enquiry form and we will confirm how we can deliver it.",
  },
];
