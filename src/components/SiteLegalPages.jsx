import React from 'react';
import { Link } from 'react-router-dom';
import '../css/site-legal-pages.css';

const COMPANY_NAME = 'FALLBACK EDITORIAL COMPANY';
const OPERATOR_NAME = 'Lord Voltage';
const PRIVACY_OFFICER = 'Lord Voltage';
const CONTACT_EMAIL = 'voltagefx6@gmail.com';
const COMPANY_ADDRESS =
  '123 Teheran-ro, Gangnam-gu, Seoul 06133, South Korea';

const updatedDate = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Seoul',
}).format(new Date());

const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  CONTACT_EMAIL
)}&su=${encodeURIComponent('NEWSGRID Legal Enquiry')}`;

function LegalLayout({ title, subtitle, children }) {
  return (
    <div className="legal-page">
      <div className="legal-page-inner">
        <div className="legal-breadcrumb">
          <Link to="/">NEWSGRID</Link>
          <span>/</span>
          <span>LEGAL</span>
        </div>

        <header className="legal-header">
          <p className="legal-eyebrow">
            FALLBACK EDITORIAL COMPANY
          </p>

          <h1>{title}</h1>

          <p className="legal-subtitle">{subtitle}</p>

          <p className="legal-updated">
            Last updated: {updatedDate} · Korea Standard Time
          </p>
        </header>

        <article className="legal-content">
          {children}
        </article>

        <div className="legal-contact-panel">
          <div>
            <h2>Questions about this policy?</h2>
            <p>
              Contact the NEWSGRID privacy and editorial team.
            </p>
          </div>

          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="legal-contact-link"
          >
            Contact NEWSGRID
          </a>
        </div>

        <div className="legal-back-link">
          <Link to="/">← Back to NEWSGRID</Link>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How NEWSGRID handles information when you visit the website."
    >
      <section>
        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy explains how {COMPANY_NAME}, the
          editorial organisation behind NEWSGRID, handles
          information in connection with this website.
        </p>
        <p>
          NEWSGRID is an editorial and presentation website
          covering Korean entertainment, technology, health,
          education and international news.
        </p>
        <p>
          The website operator is {OPERATOR_NAME}. The designated
          privacy contact for this presentation project is
          {` ${PRIVACY_OFFICER}`}.
        </p>
      </section>

      <section>
        <h2>2. Information We May Process</h2>
        <p>
          Depending on the website's hosting configuration and
          the services used to operate it, certain technical
          information may be processed when you visit NEWSGRID.
        </p>
        <ul>
          <li>IP address and general connection information.</li>
          <li>Browser type and device information.</li>
          <li>Pages requested and basic server access logs.</li>
          <li>Date and time of website requests.</li>
          <li>
            Information you voluntarily provide when contacting
            the website by email.
          </li>
        </ul>
        <p>
          NEWSGRID does not currently provide visitor accounts
          or an on-site registration form.
        </p>
      </section>

      <section>
        <h2>3. Purposes of Processing</h2>
        <p>
          Information may be processed where necessary to:
        </p>
        <ul>
          <li>Operate and display the website.</li>
          <li>Maintain website security and reliability.</li>
          <li>Diagnose technical errors.</li>
          <li>Respond to enquiries sent by email.</li>
          <li>Meet applicable legal obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. Hosting and Service Providers</h2>
        <p>
          The website may rely on hosting, infrastructure,
          content delivery or other technical service providers.
          Those providers may process technical information
          required to deliver and secure the website.
        </p>
        <p>
          The specific providers and processing arrangements
          depend on the services configured for the live
          deployment. This policy should be updated if those
          services change.
        </p>
      </section>

      <section>
        <h2>5. Sharing of Information</h2>
        <p>
          NEWSGRID does not intend to sell visitors' personal
          information. Information may be disclosed where
          necessary to operate the website through service
          providers, respond to a lawful request, protect
          website security or comply with applicable law.
        </p>
      </section>

      <section>
        <h2>6. Cookies and Similar Technologies</h2>
        <p>
          The website or its technical providers may use cookies
          or similar technologies for functions such as
          maintaining website operation, security or user
          preferences.
        </p>
        <p>
          The use of these technologies depends on the actual
          configuration of the website and its third-party
          services. See our <Link to="/cookie-policy">Cookie Policy</Link>
          for further information.
        </p>
      </section>

      <section>
        <h2>7. Data Retention</h2>
        <p>
          Information is retained only for as long as reasonably
          necessary for the purposes described in this policy,
          or as required by applicable law. Technical logs may
          be retained according to the hosting provider's
          retention settings.
        </p>
        <p>
          Emails sent to the contact address may be retained
          for as long as needed to handle the enquiry and
          maintain relevant records.
        </p>
      </section>

      <section>
        <h2>8. Your Privacy Rights</h2>
        <p>
          Depending on applicable law, you may have rights to
          request access to, correction of, deletion of or
          restriction of the processing of personal information.
          You may also have the right to raise a complaint with
          the relevant privacy authority.
        </p>
        <p>
          To make a privacy-related enquiry, contact the
          designated privacy officer using the details below.
        </p>
      </section>

      <section>
        <h2>9. International Visitors</h2>
        <p>
          NEWSGRID is presented with an editorial identity based
          in Seoul, South Korea. Technical service providers
          may process information in other locations depending
          on their infrastructure and service arrangements.
        </p>
      </section>

      <section>
        <h2>10. Changes to This Policy</h2>
        <p>
          This Privacy Policy may be revised when the website's
          features, service providers or information practices
          change. The updated date at the top of this page
          indicates the latest revision date.
        </p>
      </section>

      <section className="legal-identity">
        <h2>11. Organisation and Privacy Contact</h2>
        <p><strong>Editorial organisation:</strong> {COMPANY_NAME}</p>
        <p><strong>Website operator:</strong> {OPERATOR_NAME}</p>
        <p><strong>Privacy officer:</strong> {PRIVACY_OFFICER}</p>
        <p><strong>Address:</strong> {COMPANY_ADDRESS}</p>
        <p>
          <strong>Email:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </LegalLayout>
  );
}

export function TermsOfUse() {
  return (
    <LegalLayout
      title="Terms of Use"
      subtitle="The terms governing access to and use of NEWSGRID."
    >
      <section>
        <h2>1. Acceptance of These Terms</h2>
        <p>
          By accessing or using NEWSGRID, you agree to these
          Terms of Use. If you do not agree with these terms,
          please discontinue use of the website.
        </p>
      </section>

      <section>
        <h2>2. About NEWSGRID</h2>
        <p>
          NEWSGRID is an editorial and presentation website
          covering Korean entertainment, technology, health,
          education and international news.
        </p>
        <p>
          The website is operated for this project by
          {` ${OPERATOR_NAME}`} under the editorial identity
          of {COMPANY_NAME}.
        </p>
      </section>

      <section>
        <h2>3. Editorial Content</h2>
        <p>
          Articles and other materials are provided for general
          information and editorial presentation. Content may
          include summaries, commentary, references to external
          reporting and other editorial material.
        </p>
        <p>
          NEWSGRID does not guarantee that every item will
          remain complete, current or error-free at all times.
          Readers should consult original sources for important
          decisions and verify information independently.
        </p>
        <p>
          Any fictional, illustrative or demonstration material
          used as part of a presentation should be clearly
          identified as such and must not be treated as a
          factual report.
        </p>
      </section>

      <section>
        <h2>4. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the website for unlawful purposes.</li>
          <li>Attempt to disrupt or damage the website.</li>
          <li>
            Attempt unauthorised access to its systems or data.
          </li>
          <li>
            Reproduce or distribute protected material unlawfully.
          </li>
          <li>
            Misrepresent editorial or presentation material as
            verified information.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Intellectual Property</h2>
        <p>
          Website design, original text, graphics and other
          original materials may be protected by applicable
          intellectual property laws.
        </p>
        <p>
          Third-party names, trademarks, photographs and
          referenced materials remain the property of their
          respective owners. Their appearance on NEWSGRID does
          not imply ownership or endorsement.
        </p>
      </section>

      <section>
        <h2>6. External Websites</h2>
        <p>
          NEWSGRID may contain links to third-party websites
          and sources. These links are provided for reference
          or convenience. NEWSGRID does not control and is not
          responsible for the content, availability or privacy
          practices of external websites.
        </p>
      </section>

      <section>
        <h2>7. Availability and Changes</h2>
        <p>
          Website features, articles and services may be
          modified, suspended or removed without notice.
          NEWSGRID does not guarantee uninterrupted access.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Responsibility</h2>
        <p>
          To the extent permitted by applicable law, NEWSGRID
          and its operator are not responsible for losses
          arising from reliance on website content, temporary
          unavailability or third-party websites.
        </p>
        <p>
          Nothing in these terms excludes liability that
          cannot lawfully be excluded under applicable law.
        </p>
      </section>

      <section>
        <h2>9. Governing Law</h2>
        <p>
          These terms are presented with reference to the laws
          of the Republic of Korea. Any application of this
          provision remains subject to mandatory legal
          protections that apply to the visitor.
        </p>
      </section>

      <section>
        <h2>10. Changes to These Terms</h2>
        <p>
          These Terms of Use may be updated as the website
          develops. Continued use of the website after an
          update constitutes use under the revised terms,
          to the extent permitted by applicable law.
        </p>
      </section>

      <section className="legal-identity">
        <h2>11. Operator and Contact Details</h2>
        <p><strong>Editorial organisation:</strong> {COMPANY_NAME}</p>
        <p><strong>Website operator:</strong> {OPERATOR_NAME}</p>
        <p><strong>Address:</strong> {COMPANY_ADDRESS}</p>
        <p>
          <strong>Email:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </LegalLayout>
  );
}

export function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookies & Site Data"
      subtitle="Information about cookies and similar technologies used by websites."
    >
      <section>
        <h2>1. What Are Cookies?</h2>
        <p>
          Cookies are small text files that websites may store
          on a visitor's device. They can help websites remember
          settings, support essential functions and understand
          how a service is being used.
        </p>
      </section>

      <section>
        <h2>2. How NEWSGRID May Use Cookies</h2>
        <p>
          Depending on the website configuration, NEWSGRID
          or its service providers may use cookies or similar
          technologies for purposes such as:
        </p>
        <ul>
          <li>Supporting essential website functions.</li>
          <li>Maintaining security and preventing abuse.</li>
          <li>Remembering certain website preferences.</li>
          <li>
            Supporting technical performance and reliability.
          </li>
        </ul>
        <p>
          This policy does not claim that every listed
          technology is currently active. The technologies
          actually used depend on the live website configuration.
        </p>
      </section>

      <section>
        <h2>3. Third-Party Services</h2>
        <p>
          Some website resources or services may be provided
          by third parties. Those providers may use their own
          technologies in accordance with their respective
          policies.
        </p>
        <p>
          Visitors should review the privacy and cookie
          information provided by relevant third-party services.
        </p>
      </section>

      <section>
        <h2>4. Managing Cookies</h2>
        <p>
          Most browsers allow visitors to view, restrict or
          delete cookies through their settings. Blocking
          certain cookies may affect how some websites function.
        </p>
        <p>
          Browser controls differ depending on the browser
          and device being used. Consult your browser's
          documentation for instructions.
        </p>
      </section>

      <section>
        <h2>5. Personal Information and Site Data</h2>
        <p>
          Some technical information collected through cookies
          or similar technologies may qualify as personal
          information under applicable law, depending on the
          circumstances.
        </p>
        <p>
          For details about how information may be processed,
          retained or handled, read the
          {' '}<Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>

      <section>
        <h2>6. Changes to This Policy</h2>
        <p>
          This Cookie Policy may be updated if website
          functionality, technical providers or data practices
          change. The revision date at the top of this page
          indicates the latest update.
        </p>
      </section>

      <section className="legal-identity">
        <h2>7. Organisation and Contact</h2>
        <p><strong>Editorial organisation:</strong> {COMPANY_NAME}</p>
        <p><strong>Website operator:</strong> {OPERATOR_NAME}</p>
        <p><strong>Privacy officer:</strong> {PRIVACY_OFFICER}</p>
        <p><strong>Address:</strong> {COMPANY_ADDRESS}</p>
        <p>
          <strong>Email:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </LegalLayout>
  );
}