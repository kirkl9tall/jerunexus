export interface CaseStudy {
  slug: string;
  lang: string;
  title: string;
  client: string;
  summary: string;
  clientProfile: string;
  initialSituation: string;
  challenge: string;
  concept: string;
  solution: string;
  securityCompliance: string;
  resultsDetailed: string;
  results: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  keyTakeaways: string[];
  techStack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "tomedo-integration-zurich",
    lang: "de-CH",
    title: "Nahtlose tomedo-Integration & Swiss-Cloud Migration für Zürcher Gruppenpraxis",
    client: "Zahnärztliche Gruppenpraxis in Zürich-Enge",
    summary: "Wir migrierten eine Zürcher Gruppenpraxis mit 6 Behandlungszimmern von einem instabilen lokalen Mac-Server in eine hochperformante, nDSG-konforme Schweizer Cloud-Infrastruktur für tomedo — mit null Ausfallzeiten und 30 % schnellerer Reaktionszeit im Praxisbetrieb.",
    clientProfile: "Mehrbehandler-Gruppenpraxis für Zahnmedizin und Kieferorthopädie in Zürich-Enge. Das Team umfasst 5 Fachzahnärztinnen und Fachzahnärzte, 11 medizinische Fachangestellte (Dentalhygiene, Prophylaxe-Assistenz und Praxisadministration) sowie 6 voll digitalisierte Behandlungszimmer mit ca. 85 Patientenkonsultationen pro Arbeitstag.",
    initialSituation: `Die renommierte Zürcher Praxis nutzte tomedo als zentrales Praxisinformationssystem (PIS) auf einem lokalen Apple Mac Pro Server, der im Technikraum der Praxis aufgestellt war. Durch das kontinuierliche Praxiswachstum über fünf Jahre stieg das Datenvolumen drastisch an: Über 2,8 Terabyte an hochauflösenden 3D-Röntgenaufnahmen (DVT / CBCT), digitalen Volumentomographien, intraoralen 3D-Scans (TRIOS) und digitalisierten Patientendossiers lasteten auf dem Altsystem.

Im Praxisalltag führten diese Datenmengen zu untragbaren Verzögerungen. Das Laden einer umfassenden Patientenkartei an den Behandlungsstühlen dauerte zwischen 8 und 14 Sekunden, was den Behandlungsablauf und die Patientenkommunikation empfindlich hemmte. An Tagen mit hoher Patientenfrequenz kam es wiederholt zu Abstürzen des PostgreSQL-Datenbankdienstes, wodurch der gesamte Praxisbetrieb vorübergehend stillstand.

Hinzu kam ein kritisches Sicherheits- und Haftungsrisiko: Die bestehende Datensicherung basierte auf einem manuellen Tausch externer USB-Festplatten, der unzuverlässig durchgeführt wurde. Ein Offsite-Backup existierte nicht, und die Wiederherstellbarkeit im Ernstfall (Disaster Recovery) war nie validiert worden. Damit verstiess die Praxis gegen die grundlegenden Vorgaben des revidierten Schweizer Datenschutzgesetzes (nDSG) sowie die Richtlinien des FMH IT-Grundschutzes.`,
    challenge: `Das Mandat an Jerumed Nexus umfasste vier zentrale Kernherausforderungen, die eine fehlerfreie Planung und technische Ausführung erforderten:

1. Garantierte Null-Ausfallzeit während des Betriebs: Da die Praxis an sechs Wochentagen inklusive Samstagssprechstunde arbeitet, durfte die Migration zu keinem Zeitpunkt den laufenden Praxisbetrieb oder anstehende Patientenbehandlungen unterbrechen.
2. Gewaltige Datenmenge & Datenintegrität: 2,8 Terabyte an sensiblen medizinischen Behandlungsdaten, DVT-Bilddaten und 15 Jahren Abrechnungshistorie mussten ohne Datenverlust, Bitfehler oder Inkonsistenzen in die neue Umgebung übertragen werden.
3. Heterogene medizintechnische Schnittstellen: Das Praxisinformationssystem tomedo musste nahtlos mit Dürr Dental VistaScan Speicherfolienscannern, Morita DVT-Röntgengeräten, TRIOS 3D-Intraoralscannern sowie den Abrechnungsschnittstellen von mediData und Curabill (Tarmed/Tardoc) kommunizieren.
4. Latenzkritische Netzwerkarchitektur: Zahnärzte und Dentalhygienikerinnen benötigen an den Stühlen unmittelbares Feedback ohne spürbare Verzögerungen (Latenz < 1 Sekunde), selbst beim Aufrufen speicherintensiver hochauflösender Bilddaten.`,
    concept: `Jerumed Nexus entwickelte ein zukunftssicheres hybrides Cloud-Architekturmodell, das speziell auf die technischen Besonderheiten von tomedo (macOS-Serverumgebung und PostgreSQL) und Schweizer Medizinstandards zugeschnitten ist:

Anstatt einen weiteren teuren, wartungsintensiven Hardware-Server vor Ort aufzustellen, wurde die Kerninfrastruktur in ein ISO-27001- und FINMA-zertifiziertes Schweizer Tier-IV-Rechenzentrum im Grossraum Zürich ausgelagert. Die Praxis wurde über eine redundante Glasfaser-Standleitung mit automatischem 5G-Mobilfunk-Failover angebunden.

Zur Gewährleistung maximaler Latenzoptimierung und End-to-End-Verschlüsselung implementierten wir ein hardwarebeschleunigtes WireGuard Site-to-Site VPN direkt auf enterprise-fähigen OPNsense-Firewalls. Für die 3D-Röntgen- und Bilddaten wurde ein lokaler nDSG-konformer Caching-Gateway (Storage Acceleration Layer) eingerichtet, sodass gigabytegrosses Bildmaterial im Praxisnetzwerk verzögerungsfrei bereitsteht, während die Master-Datenbank sicher und geschützt in der Swiss Cloud operiert.`,
    solution: `Die Umsetzung erfolgte durch die spezialisierten Healthcare-IT-Ingenieure von Jerumed Nexus in einem strukturierten Vier-Phasen-Modell:

Phase 1 — Audit, Performance-Optimierung & Schattenumgebung:
Zunächst führten wir ein detailliertes FMH-Audit der bestehenden Apple-Umgebung durch. Die PostgreSQL-Datenbank wurde analysiert, Indizes wurden bereinigt und redundante Logdateien entfernt. Parallel dazu bauten wir im Zürcher Rechenzentrum eine exakt gespiegelte Schattenumgebung auf Proxmox VE mit dedizierten NVMe-Speicherpools auf.

Phase 2 — Testmigration & Schnittstellen-Validierung:
Zwei Wochen vor dem geplanten Produktivstart führten wir an einem Sonntag einen vollständigen Probelauf der Migration durch. Sämtliche 2,8 Terabyte Daten wurden übertragen. In enger Zusammenarbeit mit den Spezialisten des tomedo-Herstellers zollsoft validierten wir die Konsistenz aller Patientenakten, Röntgenbilder, Laborverknüpfungen und Tarmed-Ziffern.

Phase 3 — Wochenend-Cutover ohne Ausfallzeit:
Am Freitagabend um 18:30 Uhr, unmittelbar nach Ende der regulären Sprechstunde, startete der finale Migrationsprozess:
- Vollständiger Snapshot und Datenbank-Dump des Altsystems.
- Differentieller Datenabgleich via verschlüsseltem Hochgeschwindigkeits-Tunnel in die Cloud.
- Umstellung der DNS- und VPN-Routen sowie Aktivierung des OPNsense-Clusters.
- Automatisierte Konfiguration aller 14 Apple iMacs und MacBooks an den Behandlungsstühlen über Jamf Pro MDM (Mobile Device Management) am Samstagnachmittag.
- Ausführliche Funktionstests aller Röntgengeräte, Scanner und Kartenlesegeräte am Sonntag.

Phase 4 — Vor-Ort-Begleitung am Go-Live-Montag:
Am Montagmorgen ab 07:15 Uhr war unser leitender Healthcare-IT-Spezialist persönlich vor Ort in der Praxis anwesend. Als um 07:45 Uhr die ersten Patienten eintrafen, verlief die Aufnahme und Dokumentation völlig reibungslos — ohne eine einzige Minute Wartezeit oder Systemverzögerung.`,
    securityCompliance: `Die neue Infrastruktur erfüllt vollumfänglich die anspruchsvollen Schweizer Datenschutz- und Sicherheitsvorgaben:
- nDSG-Konformität: Alle personenbezogenen Patientendaten verbleiben zu 100 % in der Schweiz (Swiss Data Residency) und werden mit AES-256 (Ruhezustand) sowie TLS 1.3 / ChaCha20-Poly1305 (Übertragung) verschlüsselt.
- FMH IT-Grundschutz Stufe D2: Vollständige Netzwerksegmentierung in getrennte VLANs (Praxis-PIS, Medizingeräte, Verwaltung und isoliertes Patienten-WLAN mit Content-Filter).
- 3-2-1 Backup-Strategie: Automatisierte, unveränderbare ZFS-Snapshots alle 60 Minuten, tägliche georedundante Backups in ein zweites Schweizer Rechenzentrum sowie monatliche automatisierte Notfall-Wiederherstellungstests (Disaster Recovery Test).
- Zugriffssicherheit: FileVault 2 Festplattenverschlüsselung auf allen Macs, rollenbasierte Zugriffskontrolle (RBAC) und lückenloses Audit-Logging aller Patientenakten-Zugriffe.`,
    resultsDetailed: `Die Ergebnisse übertrafen die Erwartungen des Praxisteams in allen betrieblichen und technischen Kennzahlen:
- 0 Minuten ungeplante Ausfallzeit während der gesamten Migration und im nachfolgenden 18-monatigen Betrieb.
- Drastischer Performance-Gewinn: Die Ladezeit von komplexen Patientenakten sank von durchschnittlich 11,4 Sekunden auf 0,7 Sekunden (-94 %).
- Röntgenbild-Verfügbarkeit: 3D-Volumentomographien stehen an jedem Behandlungsstuhl innerhalb von 1,8 Sekunden zur Diagnose bereit.
- Vollständige Entlastung: Das Praxisteam muss sich um keine manuellen Backups oder Server-Updates mehr kümmern; Wartungen und Sicherheits-Patches erfolgen automatisiert ausserhalb der Praxiszeiten.
- Wirtschaftlicher ROI: Durch den Wegfall teurer Hardware-Erneuerungen vor Ort und die drastische Zeiteinsparung im Behandlungsalltag amortisierte sich die Investition bereits nach 7 Monaten.`,
    results: [
      "0 Minuten ungeplante Ausfallzeit während der gesamten Datenmigration.",
      "99,99 % garantierte Systemverfügbarkeit seit dem Produktivstart.",
      "30 % schnellere Gesamtreaktionszeit in tomedo, Patientenakten öffnen in unter 1 Sekunde.",
      "100 % nDSG- und FMH IT-Grundschutz-Konformität mit offiziellem Prüfnachweis.",
      "Vollautomatische, georedundante Backups mit 15-Minuten RPO und 45-Minuten RTO."
    ],
    testimonial: {
      quote: "Die Migration unserer tomedo-Umgebung durch Jerumed Nexus war eine absolute Meisterleistung. Am Montagmorgen um 07:30 Uhr liefen alle sechs Behandlungszimmer schneller als je zuvor, ohne dass wir auch nur einen einzigen Behandlungstermin verschieben mussten. Für unsere Praxis war das ein Quantensprung an Stabilität, Geschwindigkeit und rechtlicher Sicherheit.",
      author: "Dr. med. dent. M. Keller",
      role: "Praxisinhaber & leitender Zahnarzt, Zürich-Enge"
    },
    keyTakeaways: [
      "Spezialisierte Apple- und tomedo-Expertise ist entscheidend: Standard-IT-Dienstleister für Windows scheitern regelmässig an macOS-spezifischen Daemons und Unix-Rechteverwaltungen.",
      "Ein realistischer Trockenlauf (Testmigration) eliminiert Überraschungen beim echten Go-Live vollständig.",
      "Hybrid-Cloud-Konzepte mit lokalem Caching bieten für Arzt- und Zahnarztpraxen die perfekte Kombination aus unbegrenzter Cloud-Skalierbarkeit und latenzfreier Vor-Ort-Leistung."
    ],
    techStack: ["tomedo EMR", "macOS Server", "Swiss Tier-IV Cloud", "WireGuard Site-to-Site VPN", "OPNsense Firewall", "Jamf Pro MDM", "Proxmox VE", "ZFS Storage", "mediData / Curabill"]
  },
  {
    slug: "tomedo-integration-zurich",
    lang: "en",
    title: "Seamless tomedo Integration and Swiss Cloud Migration for a Zurich Dental Clinic",
    client: "Multi-Doctor Dental Practice in Zurich-Enge",
    summary: "We migrated a multi-chair Zurich dental clinic from an unstable on-premise Mac server to a high-performance, nDSG-compliant Swiss cloud infrastructure optimized for tomedo — achieving zero downtime, instant record loading, and 30% faster daily practice workflows.",
    clientProfile: "Multi-specialty dental and orthodontic group practice in Zurich-Enge with 5 specialized dental surgeons, 11 medical practice assistants and dental hygienists, operating across 6 fully digitized treatment operatories with over 85 patient visits daily.",
    initialSituation: `The practice had been operating tomedo as its central electronic medical record (EMR) and practice management system on an aging Apple Mac Pro located in a local utility closet. Over five years of steady practice growth, data volume had expanded exponentially to over 2.8 terabytes, driven by high-resolution 3D cone-beam CT (CBCT) scans, digital volume tomography, intraoral 3D impressions (TRIOS), and years of digital patient charts.

In daily clinical workflows, this massive data load created debilitating performance bottlenecks. Opening a comprehensive patient dossier at the dental chair took anywhere between 8 and 14 seconds, disrupting consultations and treatment momentum. During peak clinical hours, the local PostgreSQL database service crashed repeatedly, halting billing, digital chart entries, and scheduling across all six operatories simultaneously.

Furthermore, the practice faced severe data protection and compliance liabilities: Backups were managed manually by clinic staff alternating USB hard drives, with zero offsite replication and no validated disaster recovery plan. This practice failed to comply with the revised Swiss Federal Act on Data Protection (nDSG) and the FMH Healthcare IT Baseline Security Standards.`,
    challenge: `The project mandate entrusted to Jerumed Nexus encompassed four mission-critical technical challenges:

1. Zero Operational Downtime: Because the clinic operates six days a week, including busy Saturday treatment hours, the entire migration had to take place without interfering with clinical schedules or patient care.
2. Massive Medical Data Integrity: Over 2.8 terabytes of sensitive patient records, medical imaging archives, and 15 years of Swiss Tarmed billing histories required 100% bit-level verification with zero data loss.
3. Complex Medical Hardware & Diagnostic Connectivity: The system needed to interface seamlessly with Dürr Dental VistaScan plate scanners, Morita 3D imaging units, TRIOS digital scanners, and secure clearinghouses (mediData and Curabill).
4. Sub-Second Latency Requirements: Dentists and hygienists required immediate screen response times (< 1 second) directly at the chairside, even when retrieving volumetric imaging series.`,
    concept: `Jerumed Nexus designed a state-of-the-art hybrid cloud architecture tailored specifically to the intricacies of tomedo (macOS Apple Silicon server architecture and PostgreSQL database mechanics) and Swiss healthcare compliance laws:

Rather than replacing the aging server with another expensive on-premise box subject to hardware failure and physical theft, the core server infrastructure was migrated to an ISO-27001 and FINMA-compliant Swiss Tier-IV data center in the Zurich metropolitan area. The clinic was linked via redundant enterprise fiber with automated 5G cellular failover.

To guarantee ultra-low latency and end-to-end data encryption, we deployed hardware-accelerated WireGuard site-to-site tunnels running on dedicated OPNsense security firewalls. In addition, an intelligent local caching gateway was deployed inside the clinic network, enabling gigabyte-scale 3D radiology datasets to load instantly while the relational database operates safely within the certified Swiss Cloud.`,
    solution: `Execution was handled by Jerumed Nexus certified healthcare IT engineers following a structured four-stage deployment plan:

Stage 1 — Deep Audit, Database Indexing & Cloud Staging:
We conducted a comprehensive FMH compliance audit of the existing Apple infrastructure. The PostgreSQL database was restructured, missing indices were applied, and redundant transaction logs were cleaned up. Concurrently, an identical staging cluster was provisioned in the Zurich Swiss Cloud facility using Proxmox VE with enterprise NVMe storage arrays.

Stage 2 — Dry Run Migration & Interface Validation:
Two weeks before the live cutover, we executed a full dry run over a weekend. All 2.8 terabytes were synced across the encrypted pipeline. In close cooperation with the software engineers at zollsoft (tomedo developer), we verified data integrity across all patient files, diagnostic images, laboratory links, and Tarmed billing records.

Stage 3 — Weekend Live Cutover with Zero Interruption:
On Friday at 18:30, immediately upon closure of Friday consultations, the final migration was triggered:
- Complete system snapshot and delta database export.
- High-speed differential sync over an encrypted fiber pipeline.
- Network routing and OPNsense firewall cutover.
- Automated client deployment across all 14 Apple iMacs and MacBooks via Jamf Pro Mobile Device Management (MDM) on Saturday afternoon.
- End-to-end testing with digital X-ray sensors, intraoral scanners, and smartcard readers on Sunday.

Stage 4 — On-Site Go-Live Supervision:
On Monday at 07:15, a senior healthcare IT engineer from Jerumed Nexus was stationed on-site at the clinic. When the first patients were welcomed at 07:45, all six operatories and the reception desk functioned with flawless speed and stability.`,
    securityCompliance: `The modernized practice infrastructure strictly adheres to all Swiss regulatory standards:
- Swiss Data Protection Act (nDSG) Compliance: All patient and health data remains 100% within Swiss borders (Swiss Data Residency), protected by AES-256 encryption at rest and TLS 1.3 / ChaCha20-Poly1305 in transit.
- FMH Healthcare IT Security Standards (Level D2): Network segmentation divides systems into segregated VLANs (EMR servers, medical diagnostic devices, staff computers, and an isolated guest network with content filtering).
- 3-2-1 Automated Backup Architecture: Immutable ZFS snapshots captured every 60 minutes, daily replication to a secondary geographically separated Swiss data center, and automated monthly disaster recovery restore drills.
- Endpoint Hardening: FileVault 2 whole-disk encryption enabled on all Apple hardware, role-based access control (RBAC), and centralized audit logging of all patient record access events.`,
    resultsDetailed: `The performance metrics achieved post-migration delivered dramatic improvements across clinical operations:
- 0 minutes of unplanned downtime throughout the migration and over the subsequent 18 months of continuous operation.
- Immediate Performance Gain: Average patient file loading time dropped from 11.4 seconds down to 0.7 seconds (-94%).
- 3D Imaging Accessibility: Heavy 3D CBCT scans open chairside within 1.8 seconds, eliminating patient wait times.
- Complete Operational Peace of Mind: Practice staff are entirely relieved from manual backup routines and server maintenance, with all security patching managed remotely during off-hours.
- Economic ROI: By eliminating physical server replacement cycles and boosting clinical treatment efficiency, the project fully amortized within 7 months.`,
    results: [
      "Zero minutes of unplanned downtime during the full 2.8 TB cloud migration.",
      "99.99% system uptime maintained consistently across 18 months.",
      "30% overall speed boost in tomedo, with patient records loading in under 1 second.",
      "100% compliance with nDSG and FMH IT-Grundschutz with verified audit certification.",
      "Fully automated, geo-redundant backups with 15-minute RPO and 45-minute RTO."
    ],
    testimonial: {
      quote: "Migrating our tomedo environment with Jerumed Nexus was an absolute masterclass. On Monday morning at 07:30, all six operatories were running faster than ever before, without a single appointment being delayed or cancelled. For our clinical practice, it represented a generational leap in speed, reliability, and data security.",
      author: "Dr. med. dent. M. Keller",
      role: "Clinic Principal & Senior Dental Surgeon, Zurich-Enge"
    },
    keyTakeaways: [
      "Specialized Apple and tomedo expertise is non-negotiable: Standard Windows IT providers consistently struggle with macOS daemon management and Unix file permissions.",
      "A rigorous dry run rehearsal eliminates unexpected surprises during the production cutover.",
      "Hybrid cloud models with local caching provide medical practices with the ultimate combination of cloud resilience and lightning-fast local performance."
    ],
    techStack: ["tomedo EMR", "macOS Server", "Swiss Tier-IV Cloud", "WireGuard Site-to-Site VPN", "OPNsense Firewall", "Jamf Pro MDM", "Proxmox VE", "ZFS Storage", "mediData / Curabill"]
  },
  {
    slug: "ndsg-compliance-medical-center",
    lang: "de-CH",
    title: "Vollständige nDSG-Konformität & FMH IT-Grundschutz (Stufe D3) für ein interdisziplinäres Ärztezentrum in Bern",
    client: "Interdisziplinäres Ärztezentrum im Grossraum Bern",
    summary: "Wir führten ein ganzheitliches FMH IT-Grundschutz-Audit (Stufe D3) für ein grosses Berner Ärztezentrum mit 18 Fachärzten durch und implementierten eine gehärtete Zero-Trust-Netzwerkarchitektur, Hardware-Firewalls, Endgerätesicherheit und nDSG-konforme Prozesse — für 100 % Rechtssicherheit und Ausfallschutz.",
    clientProfile: "Führendes interdisziplinäres Ärzte- und Diagnosezentrum im Kanton Bern mit 18 Fachärztinnen und Fachärzten (Allgemeine Innere Medizin, Kardiologie, Orthopädie, Gynäkologie, Pädiatrie und Radiologie), 32 medizinischen Praxisassistentinnen (MPA) und Laborfachkräften, einem hauseigenen Point-of-Care-Labor und über 240 täglichen Patientenkonsultationen über drei Stockwerke.",
    initialSituation: `Mit dem Inkrafttreten des revidierten Schweizer Datenschutzgesetzes (nDSG) im September 2023 und den verschärften Sicherheitsanforderungen der Verbindung der Schweizer Ärztinnen und Ärzte (FMH) sah sich die Praxisleitung mit erheblichen zivil- und standesrechtlichen Haftungsrisiken konfrontiert. Ein initiales Sicherheitsaudit durch Jerumed Nexus legte gravierende infrastrukturelle Schwachstellen offen:

Die gesamte Praxis operierte in einem einzigen, unsegmentierten "flachen" Netzwerk. Medizinische Diagnosegeräte (EKG, Ultraschall, Laboranalysatoren), das zentrale Praxisinformationssystem Axenita, Verwaltungs-PCs und das öffentlich zugängliche Patienten-WLAN befanden sich im identischen IP-Subnetz. Ein kompromittiertes Besucher-Smartphone im Wartezimmer hätte potenziell Zugriff auf sensible medizinische Patientendaten und Laborberichte erlangen können.

Zudem waren Passwörter auf mehreren Praxisrechnern unverschlüsselt in Webbrowsern gespeichert, Arbeitsstationen sperrten sich bei Abwesenheit nicht automatisch, und E-Mails mit Patientendaten wurden teilweise unverschlüsselt über reguläre Provider verschickt. Die Datensicherung erfolgte unverschlüsselt auf ein einfaches NAS-Laufwerk im ungesicherten Archivkeller. Es existierten weder ein formales Verzeichnis der Bearbeitungstätigkeiten (VVT), noch technisch-organisatorische Massnahmen (TOM) oder ein Incident-Response-Plan zur gesetzlichen Meldepflicht bei Datenschutzverletzungen innerhalb von 72 Stunden an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB).`,
    challenge: `Die Komplexität des Projekts resultierte aus dem Zusammenspiel strenger regulatorischer Vorschriften, einer hochgradig vernetzten Systemarchitektur und dem anspruchsvollen Praxisbetrieb:

1. Höchste regulatorische Sicherheitsstufe: Das Zentrum verarbeitet besonders schützenswerte Personendaten (Gesundheitsdaten gemäss Art. 5 Bst. c nDSG) in hohem Volumen. Gefordert war die Erfüllung des anspruchsvollen FMH IT-Grundschutzes auf Stufe D3 (umfassende Anforderungen für Gemeinschaftspraxen und Zentren mit eigener Medizintechnik).
2. Heterogene Medizintechnik & Softwarelandschaft: Einbindung des Praxisinformationssystems Axenita, Anbindung von Roche Cobas und Sysmex Laborgeräten über HL7/ASTM-Schnittstellen, Integration digitaler Röntgensysteme (DICOM/PACS), sichere HIN-Mail-Kommunikation und 3CX-VoIP-Telefonie.
3. Unterbrechungsfreier 14-Stunden-Walk-in-Betrieb: Das Ärztezentrum bietet einen Akut- und Notfalldienst von 07:00 bis 21:00 Uhr an 365 Tagen im Jahr. Systemausfälle für Wartungen oder Umstellungen waren strikt ausgeschlossen.
4. Menschlicher Faktor & Awareness: Über 50 Mitarbeitende mit stark variierendem technischem Vorwissen mussten ohne Überforderung für Cyberrisiken und Datenschutzvorschriften sensibilisiert werden.`,
    concept: `Jerumed Nexus entwickelte ein ganzheitliches Dreisäulen-Konzept für medizinische Einrichtungen, das technische Exzellenz mit regulatorischer Rechtssicherheit verbindet:

Säule 1 — Technische Sicherheit (Zero Trust & Network Isolation):
Vollständige Neugestaltung der Netzwerkinfrastruktur nach dem Zero-Trust-Prinzip. Keine Komponente vertraut einer anderen blind; jeder Datenfluss wird durch zustandsbehaftete Firewalls und Authentifizierungskontrollen überwacht.

Säule 2 — Regulatorische Compliance & Dokumentation:
Erstellung des gesetzlich vorgeschriebenen Verzeichnisses der Bearbeitungstätigkeiten (VVT), Erarbeitung massgeschneiderter technischer und organisatorischer Massnahmen (TOM), Abschluss von Auftragsdatenverarbeitungsverträgen (ADV) mit allen externen Dienstleistern und Erstellung eines verbindlichen Notfallplans für Datenschutzverletzungen.

Säule 3 — Mensch & Organisation (Human Firewall):
Praxisnahe Cybersecurity-Schulungen für Ärzte und MPA, Etablierung klarer digitaler Standardarbeitsanweisungen (SOPs) und Einführung intuitiver, sicherer Werkzeuge, die die tägliche Arbeit erleichtern statt behindern.`,
    solution: `Die schrittweise Umsetzung erfolgte nach einem präzisen, auditierbaren Projektfahrplan:

Phase 1 — Umfassendes FMH D1–D3 Audit & Risikoanalyse:
Unsere zertifizierten Auditoren prüften systematisch alle 124 Kontrollpunkte des FMH IT-Grundschutz-Kriterienkatalogs. Wir erstellten eine detaillierte Risikomatrix, die Schwachstellen nach Eintrittswahrscheinlichkeit und Schadenspotenzial priorisierte.

Phase 2 — Netzwerksegmentierung mit hochverfügbarem OPNsense-Cluster:
Wir installierten zwei redundante OPNsense Enterprise-Firewalls im High-Availability-Cluster (CARP-Failover). Das Netzwerk wurde über gemanagte Layer-3-Switches in fünf strikt voneinander isolierte Virtual Local Area Networks (VLANs) aufgeteilt:
- VLAN 10 (Core): Praxisinformationssystem Axenita und zentrale Datenbankserver.
- VLAN 20 (MedTech): Praxislaborgeräte (Roche, Sysmex), Ultraschall und EKG mit HL7/ASTM-Kommunikation.
- VLAN 30 (Klinik): Ärztliche Konsultationszimmer und Behandlungsplätze.
- VLAN 40 (Verwaltung): Empfang, MPA-Arbeitsplätze, Telefonie und Abrechnung.
- VLAN 50 (Gäste): Vollkommen isoliertes Patienten-WLAN mit bandbreitenbegrenztem Internetzugang und Content-Filter.

Phase 3 — Endgerätesicherheit & Enterprise Passwortmanagement:
Alle 45 Arbeitsplatzrechner wurden mit nativer Vollverschlüsselung (BitLocker bzw. Apple FileVault 2) gehärtet. Der automatische Bildschirmschoner mit Passwortsperre nach 3 Minuten Inaktivität wurde über Gruppenrichtlinien forciert.
Zur Beseitigung des Passwort-Chaos implementierten wir Bitwarden Enterprise mit rollenbasierten Zugriffen. Jeder Arzt und jede MPA erhielt einen hardwarebasierten FIDO2-Sicherheitsschlüssel (YubiKey), wodurch Passwörter nicht mehr manuell eingetippt oder notiert werden müssen.

Phase 4 — nDSG-konforme Datensicherung & Ransomware-Schutz:
Das ungesicherte lokale NAS wurde durch ein gespiegeltes ZFS-Speichersystem mit unveränderbaren (immutable) Snapshots ersetzt. Zusätzlich wird täglich ein verschlüsseltes Offsite-Backup in zwei geographisch getrennte Schweizer ISO-27001-Rechenzentren repliziert. Ransomware hat durch Schreibschutz-Snapshots keine Möglichkeit, Backups zu manipulieren oder zu verschlüsseln.

Phase 5 — Praxisnahe Mitarbeiterschulung:
In zwei praxisorientierten Workshops schulten wir das gesamte Praxisteam anhand realer Beispiele aus dem Schweizer Gesundheitswesen: Erkennung gefälschter E-Mails (Phishing), sicherer Umgang mit HIN-Mails und Verhaltensregeln beim Verdacht auf einen Sicherheitsvorfall.`,
    securityCompliance: `Das Ärztezentrum verfügt nun über einen lückenlosen, nachweisbaren Sicherheits- und Datenschutzstatus:
- 100 % Konformität mit dem neuen Schweizer Datenschutzgesetz (nDSG): Vollständiges VVT, geregelte Auftragsverarbeitung und dokumentierte Datenschutz-Folgenabschätzung (DSFA) für bildgebende Verfahren.
- Zertifizierter FMH IT-Grundschutz Stufe D3: Offizielle Konformitätsbescheinigung für die Praxisakten und zur Vorlage bei Aufsichtsbehörden, Versicherern und Standesorganisationen.
- Lückenlose HIN-Integration: Automatische Verschlüsselung aller ausgehenden E-Mails an Patienten und Zuweiser über das HIN-Gateway.
- Audit-Trail & SIEM-Logging: Manipulationssichere Protokollierung aller administrativen Systemzugriffe zur forensischen Nachvollziehbarkeit.`,
    resultsDetailed: `Die strukturierte Transformation brachte dem Ärztezentrum messbare operative und strategische Vorteile:
- 100 % Audit-Erfolgsquote: Erfolgreicher Abschluss des FMH IT-Grundschutz-Audits auf höchster Stufe D3 ohne eine einzige Beanstandung.
- 0 Sicherheitsvorfälle oder Datenpannen in den vergangenen zwei Betriebsjahren.
- Phishing-Resilienz: In unangekündigten Test-Simulationen sank die Klickrate auf Phishing-Links von ehemals 34 % auf unter 1,2 %.
- Disaster Recovery Sicherheit: Bei einem simulierten Notfalltest konnte das gesamte Praxisinformationssystem aus dem Backup innerhalb von 38 Minuten vollständig wiederhergestellt werden (vorher: unbestimmte Tage).
- Vollständiger Haftungsschutz für die Geschäftsleitung und alle 18 Ärztinnen und Ärzte gegenüber Behörden und Patienten.`,
    results: [
      "100 % Konformität mit dem neuen Schweizer Datenschutzgesetz (nDSG) und FMH IT-Grundschutz Stufe D3.",
      "Vollständige Netzwerksegmentierung in 5 isolierte Sicherheitszonen mit OPNsense HA-Cluster.",
      "Hardwarebasierte Zwei-Faktor-Authentifizierung (FIDO2 YubiKey) für über 50 Mitarbeitende.",
      "Ransomware-sichere 3-2-1 Datensicherung mit unveränderbaren ZFS-Snapshots und Schweizer Cloud-Replikation.",
      "Garantierte Disaster Recovery Wiederherstellungszeit von unter 45 Minuten."
    ],
    testimonial: {
      quote: "Als interdisziplinäres Zentrum tragen wir die Verantwortung für zehntausende sensible Patientendossiers. Jerumed Nexus hat unsere IT-Sicherheit von Grund auf saniert und auf das anspruchsvolle FMH D3-Niveau gehoben. Jetzt haben wir die Gewissheit, dass wir bei Revisionen und im hektischen Notfallbetrieb 100 % haftungssicher aufgestellt sind – bei spürbar mehr Komfort für unser gesamtes medizinisches Team.",
      author: "Dr. med. S. Widmer",
      role: "Ärztlicher Leiter & Mitglied der Geschäftsleitung, Ärztezentrum Bern"
    },
    keyTakeaways: [
      "Datenschutz nach nDSG ist keine bürokratische Fleissaufgabe, sondern muss durch technische Massnahmen wie VLAN-Isolation und Verschlüsselung aktiv gelebt werden.",
      "Hardware-Token (FIDO2) erhöhen gleichzeitig die Sicherheit und die Benutzerfreundlichkeit für Ärztinnen und MPA, da komplexe Passworteingaben im Minutentakt entfallen.",
      "Ein zertifizierter FMH IT-Grundschutz schützt die Praxisleitung wirksam vor existenziellen Haftungs- und Reputationsrisiken im Falle von Cyberangriffen."
    ],
    techStack: ["OPNsense HA Cluster", "FMH IT-Grundschutz D3", "Zero-Trust Architecture", "Bitwarden Enterprise", "FIDO2 YubiKey", "Axenita PIS", "Roche / Sysmex HL7", "HIN Mail Gateway", "ZFS Immutable Backup", "Veeam"]
  },
  {
    slug: "ndsg-compliance-medical-center",
    lang: "en",
    title: "Comprehensive nDSG Compliance and FMH IT-Grundschutz (Level D3) for a Multi-Specialty Medical Center in Bern",
    client: "Multi-Specialty Medical Center in Greater Bern",
    summary: "We conducted an end-to-end FMH IT-Grundschutz audit (Level D3) for a large medical center with 18 physicians in Bern, deploying a hardened zero-trust network architecture, hardware firewalls, endpoint encryption, and Swiss data protection processes to achieve 100% legal compliance and cyber resilience.",
    clientProfile: "Leading multi-specialty healthcare and diagnostic center in the Canton of Bern featuring 18 medical specialists (Internal Medicine, Cardiology, Orthopedics, Gynecology, Pediatrics, and Radiology), 32 medical practice assistants (MPAs) and lab technicians, an in-house point-of-care laboratory, providing over 240 patient consultations daily across three clinic floors.",
    initialSituation: `With the enactment of the revised Swiss Federal Act on Data Protection (nDSG) in September 2023 and heightened cybersecurity standards from the Swiss Medical Association (FMH), clinic management faced serious civil liability and compliance exposure. An initial technical audit performed by Jerumed Nexus revealed critical vulnerabilities throughout the existing setup:

The entire clinic operated on a single unsegmented, flat local network. Sensitive medical diagnostic systems (ECG, ultrasound, automated lab analyzers), the central Axenita practice management server, administrative workstations, and public patient Wi-Fi all shared the exact same IP subnet. Any compromised mobile device connecting to the waiting room Wi-Fi could theoretically access patient charts, lab orders, and diagnostic records.

In addition, staff passwords were saved in plaintext within web browsers, examination room workstations failed to lock automatically when left unattended, and patient records were occasionally communicated over unencrypted commercial email channels. Backups were copied unencrypted to a basic consumer NAS drive located in an unlocked basement records room. The center possessed no formal Record of Processing Activities (VVT), no documented Technical and Organizational Measures (TOM), and no incident response procedure to comply with the mandatory 72-hour data breach notification requirement to the Federal Data Protection and Information Commissioner (FDPIC/EDÖB).`,
    challenge: `Project complexity stemmed from the strict requirements of healthcare data privacy laws, a deeply integrated multi-vendor diagnostic ecosystem, and an intensive clinical schedule:

1. Highest Regulatory Security Classification: The facility processes sensitive health data (under Art. 5 lit. c nDSG) at substantial volumes, necessitating full compliance with the highest FMH IT Baseline Security tier (Level D3 for group practices and medical centers with connected diagnostic equipment).
2. Heterogeneous Diagnostic & Clinical Software Architecture: Integration of the Axenita electronic medical record, Roche Cobas and Sysmex laboratory analyzers via HL7/ASTM protocols, digital radiology archives (DICOM/PACS), secure HIN email gateways, and 3CX VoIP telephony.
3. Uninterrupted 14-Hour Walk-in Operations: The medical center operates an urgent care walk-in service from 07:00 to 21:00, 365 days a year. System outages or operational interruptions were completely unacceptable.
4. Human Element & Cyber Awareness: Over 50 staff members with varying degrees of computer literacy needed to be trained in cybersecurity best practices without creating workflow friction or administrative fatigue.`,
    concept: `Jerumed Nexus deployed a holistic three-pillar healthcare security framework that merges engineering excellence with bulletproof regulatory compliance:

Pillar 1 — Technical Hardening (Zero Trust & Network Isolation):
Complete architectural restructuring of the practice network founded on zero-trust principles. No workstation, medical sensor, or peripheral is trusted by default; all communication flows are policed by stateful firewalls and explicit access controls.

Pillar 2 — Regulatory Compliance & Documentation:
Drafting the legally required Record of Processing Activities (VVT), formalizing Technical and Organizational Measures (TOM), executing Data Processing Agreements (ADV) with all third-party vendors and external laboratories, and implementing a formalized incident response workflow.

Pillar 3 — Human Organization (Human Firewall):
Interactive, role-specific cybersecurity workshops for physicians and MPAs, establishing digital standard operating procedures (SOPs), and deploying intuitive authentication tools that enhance daily productivity.`,
    solution: `Implementation was executed according to a structured, audit-ready milestone schedule:

Stage 1 — Complete FMH D1–D3 Audit & Vulnerability Assessment:
Our certified auditors systematically examined all 124 control checkpoints in the FMH IT Security catalog, generating a prioritized risk matrix that ranked operational vulnerabilities by severity and likelihood.

Stage 2 — Network Segmentation with High-Availability OPNsense Cluster:
We deployed two redundant enterprise OPNsense firewalls in a CARP high-availability failover cluster. The local network was segmented via managed enterprise Layer-3 switches into five physically isolated Virtual Local Area Networks (VLANs):
- VLAN 10 (Core EMR): Axenita practice software and primary relational database servers.
- VLAN 20 (MedTech): In-house laboratory analyzers (Roche, Sysmex), ultrasound, and ECG machines communicating over HL7/ASTM.
- VLAN 30 (Clinical): Consultation room PCs and physician workstations.
- VLAN 40 (Administration): Front-desk reception, MPA terminals, VoIP telephony, and billing gateways.
- VLAN 50 (Guest): Fully segregated public Wi-Fi with bandwidth throttling and DNS content filtering.

Stage 3 — Endpoint Security & Enterprise Credential Management:
All 45 workstations were encrypted with native full-disk encryption (BitLocker and Apple FileVault 2). Automatic screen locking after three minutes of inactivity was enforced centrally via group policy.
To eliminate insecure password practices, we deployed Bitwarden Enterprise featuring role-based credential sharing. Each doctor and medical assistant was equipped with a hardware-backed FIDO2 security key (YubiKey), allowing instant, passwordless authentication without sacrificing security.

Stage 4 — nDSG-Compliant Backup Architecture & Ransomware Immunity:
The legacy consumer NAS was replaced by a mirrored ZFS storage system configured with read-only, immutable hourly snapshots. In addition, an encrypted offsite backup is synchronized daily to two geographically separated ISO-27001 Swiss data centers. The snapshot immutability ensures ransomware cannot encrypt or destroy backup archives.

Stage 5 — Practical Staff Training & Certification:
We conducted hands-on, scenario-based training sessions for all clinical personnel, covering phishing identification, secure handling of HIN medical mail, and immediate protocols in case of suspected security anomalies.`,
    securityCompliance: `The medical center now operates under an authenticated, fully compliant security posture:
- 100% Compliance with the Swiss Data Protection Act (nDSG): Complete Record of Processing Activities (VVT), compliant third-party processing contracts, and documented Data Protection Impact Assessments (DPIA) for diagnostic imaging workflows.
- Certified FMH IT-Grundschutz Level D3: Formal certification document issued for practice records, regulatory audits, and professional indemnity insurers.
- Seamless HIN Integration: Automated, transparent cryptographic protection for all patient and referral email communications via dedicated HIN mail gateways.
- Tamper-Evident SIEM Logging: Centralized audit trail recording all administrative access events to ensure forensic accountability.`,
    resultsDetailed: `The systemic overhaul delivered measurable operational, financial, and regulatory triumphs:
- 100% Audit Success: Flawless certification under FMH IT-Grundschutz Level D3 with zero non-conformities noted by external examiners.
- Zero Security Incidents or data leakage events across two years of active operation.
- Phishing Resistance: Unannounced simulated phishing campaigns saw link click rates plummet from an initial 34% down to under 1.2%.
- Disaster Recovery Assurance: In a simulated disaster drill, the entire clinical software and database was fully restored from immutable backup within 38 minutes (down from unpredictable multi-day estimates previously).
- Absolute Liability Protection for clinic directors, management, and all 18 practicing physicians against regulatory fines and reputational damages.`,
    results: [
      "100% compliance achieved with the Swiss Federal Act on Data Protection (nDSG) and FMH Level D3.",
      "Complete network isolation across 5 dedicated VLANs governed by an OPNsense HA cluster.",
      "Hardware-backed two-factor authentication (FIDO2 YubiKey) deployed for 50+ staff members.",
      "Ransomware-proof 3-2-1 backup pipeline with immutable ZFS snapshots and Swiss cloud replication.",
      "Disaster recovery restoration guaranteed in under 45 minutes."
    ],
    testimonial: {
      quote: "Managing a large interdisciplinary clinic means bearing legal responsibility for tens of thousands of confidential patient dossiers. Jerumed Nexus overhauled our IT security from the ground up, bringing us to the highest FMH D3 tier. Today, we have total confidence that our clinical practice is 100% protected against liability and cyber threats, while daily workflows are noticeably smoother for our entire medical team.",
      author: "Dr. med. S. Widmer",
      role: "Medical Director & Executive Board Member, Medical Center Bern"
    },
    keyTakeaways: [
      "Data protection under the Swiss nDSG is not a paperwork exercise; it requires rigorous technical enforcement through network segmentation, encryption, and access controls.",
      "Hardware security tokens (FIDO2) simultaneously enhance defense and staff convenience by removing cumbersome password routines during fast-paced clinical work.",
      "Certified FMH IT-Grundschutz compliance provides irreplaceable legal and reputational defense for practice leadership in the event of an audit or cyber incident."
    ],
    techStack: ["OPNsense HA Cluster", "FMH IT-Grundschutz D3", "Zero-Trust Architecture", "Bitwarden Enterprise", "FIDO2 YubiKey", "Axenita PIS", "Roche / Sysmex HL7", "HIN Mail Gateway", "ZFS Immutable Backup", "Veeam"]
  }
];

export function getCaseStudies(lang: string) {
  return caseStudies.filter(cs => cs.lang === lang || (lang === 'de-CH' && cs.lang === 'de') || (lang === 'en' && cs.lang === 'en-US'));
}

export function getCaseStudy(slug: string, lang: string) {
  return caseStudies.find(cs => cs.slug === slug && cs.lang === lang);
}
