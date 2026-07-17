import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import LegalSection from "@/components/sections/legal-section";
import LegalList from "@/components/sections/legal-list";
import { SITE_NAME, SITE_URL, BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const EFFECTIVE_DATE = "July 5, 2026";

// TODO(legal-review): This is an AI-drafted policy intended as a strong starting
// point, not a substitute for review by a licensed attorney. Confirm accuracy
// against your actual data practices (forms, CRM, analytics, hosting) and have
// counsel review before relying on it, particularly the Virginia VCDPA and
// TCPA/communications sections.
export default function PrivacyPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} className="mb-8" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Effective date: {EFFECTIVE_DATE}</p>

        <div className="mt-10">
          <LegalSection title="1. Introduction">
            <p>
              {SITE_NAME} (&ldquo;{SITE_NAME},&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;) provides managed IT and cybersecurity services to businesses in
              Hampton Roads, Virginia, Northern North Carolina, and the surrounding region. This
              Privacy Policy explains how we collect, use, disclose, and safeguard information
              when you visit {SITE_URL}{" "}
              (the &ldquo;Site&rdquo;) or otherwise interact with us,
              such as by submitting a contact form or requesting a free IT assessment.
            </p>
            <p>
              This policy applies to information collected through the Site. It does not govern
              information we collect from clients under a signed managed services agreement,
              which is addressed separately in that agreement.
            </p>
          </LegalSection>

          <LegalSection title="2. Information We Collect">
            <p>We collect information in the following ways:</p>
            <p className="font-semibold text-foreground">Information you provide directly:</p>
            <LegalList
              items={[
                "Contact and identification information, such as your name, company name, email address, and phone number",
                "The content of any message, question, or request you submit through a form on the Site (e.g. our Contact or Free IT Assessment forms)",
                "Information about your business's IT environment, size, or industry, if you choose to share it as part of an assessment or inquiry",
              ]}
            />
            <p className="font-semibold text-foreground">Information collected automatically:</p>
            <LegalList
              items={[
                "Technical information such as IP address, browser type, device type, and operating system",
                "Usage information such as pages visited, time on page, referring website, and general geographic location (city/region level)",
                "Information collected through cookies and similar technologies, described in Section 4 below",
              ]}
            />
          </LegalSection>

          <LegalSection title="3. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <LegalList
              items={[
                "Respond to inquiries, quote requests, and requests for a free IT assessment",
                "Provide, maintain, and improve the Site and our services",
                "Send you information you have requested, including follow-up communications about our services",
                "With your consent, contact you by phone, email, or text message regarding your inquiry (see Section 9)",
                "Understand how visitors use the Site so we can improve its content and performance",
                "Detect, prevent, and address security incidents, fraud, or misuse of the Site",
                "Comply with applicable legal obligations",
              ]}
            />
          </LegalSection>

          <LegalSection title="4. Cookies and Analytics">
            <p>
              The Site may use cookies and similar technologies (such as web analytics tools) to
              understand how visitors use the Site and to support basic functionality. Cookies are
              small text files stored on your device. You can control or disable cookies through
              your browser settings; doing so may affect how portions of the Site function.
            </p>
            <p>
              If we use third-party analytics tools (for example, to measure page views or
              campaign performance), those providers may collect information about your visits to
              the Site under their own privacy policies.
            </p>
          </LegalSection>

          <LegalSection title="5. How We Share Information">
            <p>We do not sell your personal information. We may share information with:</p>
            <LegalList
              items={[
                "Service providers who perform functions on our behalf, such as our customer relationship management (CRM) and form provider (GoHighLevel), hosting providers, and communications tools — solely to help us operate the Site and respond to your inquiries",
                "Professional advisors, such as legal or accounting providers, where necessary",
                "Regulators, law enforcement, or other parties when required by law, legal process, or to protect our rights, property, or safety, or that of others",
                "A successor entity in connection with a merger, acquisition, or sale of business assets",
              ]}
            />
          </LegalSection>

          <LegalSection title="6. Data Retention">
            <p>
              We retain information collected through the Site for as long as reasonably necessary
              to respond to your inquiry, maintain business records, and comply with legal,
              accounting, or reporting obligations. When information is no longer needed for these
              purposes, we take reasonable steps to delete or de-identify it.
            </p>
          </LegalSection>

          <LegalSection title="7. Data Security">
            <p>
              As a cybersecurity-focused company, we take the security of information seriously and
              use reasonable administrative, technical, and physical safeguards designed to protect
              information submitted through the Site. However, no method of transmission over the
              internet or electronic storage is 100% secure, and we cannot guarantee absolute
              security.
            </p>
          </LegalSection>

          <LegalSection title="8. Your Privacy Rights">
            <p>
              Depending on where you live, you may have rights regarding your personal
              information, which can include the right to confirm whether we process your
              information, access or obtain a copy of it, correct inaccurate information, request
              deletion, and opt out of certain uses. This may include rights available to Virginia
              residents under the Virginia Consumer Data Protection Act (VCDPA) and to residents of
              other states with similar consumer privacy laws.
            </p>
            <p>
              To exercise any of these rights, contact us using the information in Section 13. We
              will respond to verifiable requests within the time required by applicable law.
            </p>
          </LegalSection>

          <LegalSection title="9. Communications and Consent">
            <p>
              If you submit a form on the Site indicating your consent, you agree that {SITE_NAME}{" "}
              may contact you by phone, email, or text message regarding your inquiry, including
              using an autodialer or prerecorded messages where applicable. Consent to receive
              communications is not a condition of purchasing any service.
            </p>
            <p>
              You may opt out of marketing communications at any time by following the unsubscribe
              instructions in an email, replying &ldquo;STOP&rdquo; to a text message, or
              contacting us directly. Message and data rates may apply to text communications.
            </p>
          </LegalSection>

          <LegalSection title="10. Children's Privacy">
            <p>
              The Site is intended for business audiences and is not directed to individuals under
              the age of 13. We do not knowingly collect personal information from children under
              13. If you believe a child has provided us with personal information, please contact
              us so we can delete it.
            </p>
          </LegalSection>

          <LegalSection title="11. Third-Party Links">
            <p>
              The Site may contain links to third-party websites or services that we do not
              control. This Privacy Policy does not apply to those third parties, and we encourage
              you to review their privacy policies before providing them with information.
            </p>
          </LegalSection>

          <LegalSection title="12. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or for other operational, legal, or regulatory reasons. We will post the
              updated policy on this page with a revised effective date. Your continued use of the
              Site after changes are posted constitutes acceptance of the updated policy.
            </p>
          </LegalSection>

          <LegalSection title="13. Contact Us">
            <p>If you have questions about this Privacy Policy or your information, contact us:</p>
            <p>
              <span className="block font-semibold text-foreground">{SITE_NAME}</span>
              <a href={`mailto:${BUSINESS.email}`} className="text-primary hover:underline">
                {BUSINESS.email}
              </a>
              <br />
              <a href={`tel:${BUSINESS.phoneHref}`} className="text-primary hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </LegalSection>
        </div>
      </Container>
    </section>
  );
}
