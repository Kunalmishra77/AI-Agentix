// Leadership list. Its own file because the Organization schema (lib/seo.js) loads it on every page.
export const leadership = {
  eyebrow: 'Leadership',
  heading: 'The Team Building AGENTiX',
  sub: 'The founders lead strategy, engineering and delivery at AGENTiX.',
  members: [
    // Details and photos from the company deck "AGENTIX-AI-HIMS" (Sept 2026).
    { name: 'Anant Sanadhya', role: 'CEO & Founder', qualification: 'B.Pharma · MBA, IIM Calcutta', image: '/images/team/anant-sanadhya.webp', pending: false,
      bio: 'Anant Sanadhya founded AGENTiX. A Bachelor of Pharmacy gives first-hand understanding of clinical workflows, drug management and pharmacy operations, and an MBA from IIM Calcutta, one of India’s top-ranked business schools, brings rigorous strategic, financial and operational thinking to how every solution is priced, positioned and rolled out. Anant leads the company’s direction, partnerships and healthcare vertical, translating real-world workflows into AI systems that businesses actually adopt.' },
    { name: 'Vimlendra Tiwari', role: 'Co-Founder & CTO', qualification: 'B.Tech & M.Tech, IIT Kharagpur', image: '/images/team/vimlendra-tiwari.webp', pending: false,
      bio: 'A B.Tech and M.Tech from IIT Kharagpur, one of India’s premier technology institutes, anchors deep engineering rigour in everything AGENTiX builds. Vimlendra Tiwari leads the technical build: the AI and voice models, the real-time integration layer, and the systems that connect every department without manual handoffs. Vimlendra also owns scalability, data architecture and interoperability standards, the engineering backbone that large deployments require.' },
    { name: 'Vitalsai Gorella', role: 'Co-Founder & CMO', qualification: 'B.Tech', image: '/images/team/vitalsai-gorella.webp', pending: false,
      bio: 'Vitalsai Gorella is Co-Founder and Chief Marketing Officer of AGENTiX. A B.Tech foundation supports hands-on ownership of product execution and technical delivery across client engagements. Vitalsai drives go-to-market, organisational scale and cross-functional execution, bridging the founding vision and on-ground implementation with the right people and processes in place for each rollout.' },
  ],
}
