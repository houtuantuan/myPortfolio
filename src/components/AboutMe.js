import React from 'react'

const experience = [
  {
    role: 'Frontend-Entwicklerin',
    company: 'Pinuts Media & Science GmbH, Berlin',
    period: '09/2024 – heute',
    intro: 'Digitalagentur für Unternehmenswebsites und Portale. Projekte für neun Kunden aus öffentlichem Sektor, Luftfahrt und Finanzwesen, meist mehrere parallel.',
    highlights: [
      'Zentrale Funktionen eines React-Self-Service-Portals für die kommunale Abfallwirtschaft auf SAP OData entwickelt, darunter Abfallleistungen, Containeränderungen, Kontoauswahl, Dashboard und Formulare. Authentifizierte API-Aufrufe zentralisiert und Endlos-Retries bei HTTP-Fehlern behoben.',
      'Einen Recyclinghof-Finder mit Karte, Standort-Clustering, Suche, Filtern und Detailansichten entwickelt. Die Mock-API am geplanten Backend-Vertrag ausgerichtet.',
      'Concludis in Karriereseiten integriert und Ausbildung, Zero Waste Agentur sowie Brandportal in einer gemeinsamen Multisite-Codebasis weiterentwickelt. Das Brandportal um Login-Schutz und teambezogene Zugriffsprüfung ergänzt.',
      'Rund 25 redaktionell pflegbare Scrivito-Widgets und interaktive Funktionen für den Flughafenbetrieb entwickelt, darunter Flugzielkarte und Parkplatzbuchung.',
      'Serverless-REST-APIs für Gutscheine, Warnmeldungen und Darksite einer Passagier-App mit Node.js, AWS Lambda, API Gateway und AWS SAM umgesetzt. Dabei Paginierung, Bildauslieferung, CORS und Zugriffsschutz berücksichtigt.',
      'Lambda@Edge-Funktionen für URLs ohne Unterscheidung von Groß- und Kleinschreibung mit 301-Weiterleitungen sowie Download-Kurzlinks und einen Download-Proxy mit serverseitigem DAM-Token entwickelt.',
      'Den Großteil der Frontend-Arbeit für ein Barrierefreiheitsprojekt nach WCAG 2.1 AA mit rund 60 Komponenten umgesetzt. Rechner, Tabellen und Suche für Tastatur und Screenreader verbessert, das LCP-Bild priorisiert und ausgewählte Widgets verzögert geladen.',
      'Eine Komponentenbibliothek und zentrale Widgets mit React 19, TypeScript, Vite und Storybook aufgebaut sowie Microsoft-Dynamics-Formulare und Bynder integriert.',
      'Eine GitLab-Jira-Integration für CI/CD-Preview-Deployments konzipiert und als Proof of Concept getestet, damit Release- und Feature-Preview-Links im zugehörigen Jira-Ticket sichtbar sind.'
    ]
  },
  {
    role: 'Frontend-Entwicklerin',
    company: 'Lohmann & Birkner checkpoint GmbH, Berlin',
    period: '08/2023 – 08/2024',
    intro: 'Softwareanbieter im Gesundheitswesen.',
    highlights: [
      'Interaktive Weboberflächen mit Angular, React, TypeScript und Next.js entwickelt und REST-APIs integriert.',
      'An einer gemeinsamen Codebasis für Web-, Desktop- und mobile Anwendungen mitentwickelt und OAuth 2.0 mit PKCE umgesetzt.',
      'Anwendungen mit Docker containerisiert und auf Firebase sowie Vercel bereitgestellt.'
    ]
  },
  {
    role: 'Geschäftsführungsassistentin',
    company: 'embeddeers GmbH, Berlin',
    period: '08/2021 – 11/2022',
    highlights: ['Interne Geschäftsprozesse unterstützt, Prozessoptimierung begleitet und an TISAX-Projekten mitgearbeitet.']
  }
]

const skills = [
  ['Frontend und CMS', 'React, Angular, Next.js, Scrivito, HTML5, SCSS, Tailwind CSS'],
  ['Programmiersprachen', 'TypeScript, JavaScript, Python (Projektpraxis)'],
  ['Backend und APIs', 'Node.js, Express.js, FastAPI, REST, SAP OData, OAuth 2.0, MongoDB'],
  ['Cloud und CI/CD', 'AWS Lambda, Lambda@Edge, API Gateway, CloudFront, S3, AWS SAM, CodePipeline, GitLab CI/CD, Docker'],
  ['Qualität und Barrierefreiheit', 'Jest, React Testing Library, Storybook, WCAG 2.1 AA, BITV, ARIA, Tastatur- und Screenreader-Tests'],
  ['KI-Anwendungen', 'Gemini API, Embeddings, semantische Suche, Claude Code']
]

const education = [
  ['01/2023 – 05/2023', 'Weiterbildung Full-Stack Web & App Development, WBS Coding School'],
  ['2012 – 2015', 'Master Umweltmanagement, TU Bergakademie Freiberg'],
  ['2010 – 2011', 'B.Sc. Umweltingenieurwesen, Hochschule Lübeck'],
  ['2007 – 2010', 'B.Sc. Chemieingenieurwesen, East China University of Science and Technology']
]

export default function AboutMe () {
  return (
    <section className='content-section' id='lebenslauf' aria-labelledby='lebenslauf-titel'>
      <h2 id='lebenslauf-titel'>Lebenslauf</h2>
      <p className='section-intro'>
        Ich habe über drei Jahre Berufserfahrung in der Webentwicklung und Systemintegration.
        Mein Schwerpunkt liegt auf React und TypeScript, ergänzt durch Node.js- und AWS-Lambda-APIs,
        REST- und SAP-OData-Integrationen sowie Python und FastAPI aus einem Eigenprojekt.
        Claude Code nutze ich regelmäßig im Entwicklungsalltag.
      </p>

      <h3>Berufserfahrung</h3>
      <div className='experience-list'>
        {experience.map(({ role, company, period, intro, highlights }) => (
          <article className='experience-entry' key={company}>
            <p className='entry-period'>{period}</p>
            <h4>{role}</h4>
            <p className='entry-company'>{company}</p>
            {intro && <p>{intro}</p>}
            <ul>
              {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <h3>Technische Kenntnisse</h3>
      <dl className='skills-grid'>
        {skills.map(([label, technologies]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{technologies}</dd>
          </div>
        ))}
      </dl>

      <h3>Ausbildung und Weiterbildung</h3>
      <ul className='education-list'>
        {education.map(([period, qualification]) => (
          <li key={qualification}><span className='entry-period'>{period}</span> {qualification}</li>
        ))}
      </ul>

      <h3>Weitere Angaben</h3>
      <ul className='education-list'>
        <li>Deutsch und Englisch – verhandlungssicher · Chinesisch – Muttersprache</li>
        <li><span className='entry-period'>10/2015 – 07/2021</span> Familiäre Auszeit</li>
      </ul>
    </section>
  )
}
