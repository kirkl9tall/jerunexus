export interface CaseStudy {
  slug: string;
  lang: string;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "tomedo-integration-zurich",
    lang: "en",
    title: "Seamless Tomedo Integration for a Zurich Dental Clinic",
    client: "Dental Practice in Zurich",
    challenge: "The clinic was struggling with an outdated, on-premise server that caused frequent crashes and poor performance, leading to long waiting times for patients and frustrated staff.",
    solution: "We migrated their entire infrastructure to a secure, Swiss-hosted cloud environment fully optimized for Tomedo. We established a high-speed, encrypted network and set up automated daily backups.",
    results: [
      "Zero downtime during the migration process.",
      "99.9% uptime since launch.",
      "30% faster system response time for doctors."
    ],
    techStack: ["Tomedo", "Swiss Cloud", "WireGuard VPN", "Proxmox"]
  },
  {
    slug: "tomedo-integration-zurich",
    lang: "de-CH",
    title: "Nahtlose tomedo-Integration für eine Zürcher Zahnarztpraxis",
    client: "Zahnarztpraxis in Zürich",
    challenge: "Die Praxis hatte mit einem veralteten, lokalen Server zu kämpfen, der häufig abstürzte und eine schlechte Leistung bot. Das führte zu langen Wartezeiten für Patienten und frustriertem Personal.",
    solution: "Wir migrierten die gesamte Infrastruktur in eine sichere, in der Schweiz gehostete Cloud-Umgebung, die vollständig auf tomedo optimiert ist. Wir richteten ein schnelles, verschlüsseltes Netzwerk und automatische tägliche Backups ein.",
    results: [
      "Keine Ausfallzeiten während des Migrationsprozesses.",
      "99,9 % Verfügbarkeit seit dem Start.",
      "30 % schnellere Systemreaktionszeit für Ärzte."
    ],
    techStack: ["tomedo", "Swiss Cloud", "WireGuard VPN", "Proxmox"]
  },
  {
    slug: "ndsg-compliance-medical-center",
    lang: "en",
    title: "Achieving nDSG Compliance for a Multi-Specialty Medical Center",
    client: "Medical Center in Bern",
    challenge: "With the new Swiss Data Protection Act (nDSG) coming into effect, the medical center needed a complete overhaul of their IT security, data storage, and access policies.",
    solution: "We conducted a comprehensive FMH IT-Grundschutz audit. Following the audit, we deployed hardware firewalls, implemented zero-trust network access, and encrypted all endpoint devices.",
    results: [
      "100% compliance with nDSG and FMH IT-Grundschutz.",
      "Secure remote access enabled for 15+ doctors.",
      "Centralized logging and proactive threat monitoring."
    ],
    techStack: ["OPNsense", "Zero-Trust", "Endpoint Security", "Audit Logging"]
  },
  {
    slug: "ndsg-compliance-medical-center",
    lang: "de-CH",
    title: "Erreichung der nDSG-Konformität für ein Ärztezentrum",
    client: "Ärztezentrum in Bern",
    challenge: "Mit dem Inkrafttreten des neuen Schweizer Datenschutzgesetzes (nDSG) benötigte das Ärztezentrum eine komplette Überarbeitung seiner IT-Sicherheit, Datenspeicherung und Zugriffsrichtlinien.",
    solution: "Wir führten ein umfassendes FMH IT-Grundschutz-Audit durch. Im Anschluss implementierten wir Hardware-Firewalls, richteten Zero-Trust-Netzwerkzugriffe ein und verschlüsselten alle Endgeräte.",
    results: [
      "100%ige Einhaltung des nDSG und des FMH IT-Grundschutzes.",
      "Sicherer Fernzugriff für über 15 Ärzte eingerichtet.",
      "Zentralisierte Protokollierung und proaktive Bedrohungsüberwachung."
    ],
    techStack: ["OPNsense", "Zero-Trust", "Endpoint Security", "Audit Logging"]
  }
];

export function getCaseStudies(lang: string) {
  return caseStudies.filter(cs => cs.lang === lang || (lang === 'de-CH' && cs.lang === 'de') || (lang === 'en' && cs.lang === 'en-US'));
}

export function getCaseStudy(slug: string, lang: string) {
  return caseStudies.find(cs => cs.slug === slug && cs.lang === lang);
}
