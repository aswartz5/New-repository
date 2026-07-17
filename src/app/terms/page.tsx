import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import LegalSection from "@/components/sections/legal-section";
import LegalList from "@/components/sections/legal-list";
import { SITE_NAME, SITE_URL, BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

const EFFECTIVE_DATE = "July 5, 2026";

// TODO(legal-review): This is an AI-drafted terms-of-service document intended
// as a strong starting point, not a substitute for review by a licensed
// attorney licensed in Virginia. Have counsel review before relying on it,
// particularly the limitation of liability and governing law sections, and
// confirm it's consistent with your actual client services agreement.
export default function TermsPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumb items={[{ label: "Terms of Service" }]} className="mb-8" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Effective date: {EFFECTIVE_DATE}</p>

        <div className="mt-10">
          <LegalSection title="1. Acceptance of Terms">
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
              {SITE_URL}
              {" "}(the &ldquo;Site&rdquo;), operated by {SITE_NAME}
              {" "}(&ldquo;{SITE_NAME},&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;). By accessing or using the Site, you agree to be bound by these
              Terms. If you do not agree, please do not use the Site.
            </p>
          </LegalSection>

          <LegalSection title="2. About This Site">
            <p>
              The Site is provided to share information about {SITE_NAME}&rsquo;s managed IT and
              cybersecurity services, publish educational content, and allow visitors to request
              information, a free IT assessment, or contact our team. These Terms govern your use
              of the Site itself.
            </p>
            <p>
              Actual managed IT, cybersecurity, or related services are provided under a separate
              written services agreement between {SITE_NAME} and the client, which will govern the
              scope, fees, and terms of any engagement. Nothing on this Site constitutes an offer
              to contract or a binding service commitment.
            </p>
          </LegalSection>

          <LegalSection title="3. Acceptable Use">
            <p>When using the Site, you agree not to:</p>
            <LegalList
              items={[
                "Use the Site for any unlawful purpose or in violation of these Terms",
                "Attempt to gain unauthorized access to the Site, our systems, or related networks",
                "Interfere with or disrupt the Site's operation, including through malware, excessive automated requests, or denial-of-service activity",
                "Scrape, harvest, or collect information from the Site by automated means without our consent",
                "Submit false, misleading, or fraudulent information through any form on the Site",
                "Impersonate any person or entity, or misrepresent your affiliation with any person or entity",
              ]}
            />
          </LegalSection>

          <LegalSection title="4. Intellectual Property">
            <p>
              The Site and its content — including text, graphics, logos, the {SITE_NAME} name and
              marks, and the overall look and feel — are owned by {SITE_NAME} or our licensors and
              are protected by copyright, trademark, and other intellectual property laws. You may
              view and print pages from the Site for your own personal or internal business use,
              but you may not reproduce, distribute, modify, or create derivative works from any
              part of the Site without our prior written consent.
            </p>
          </LegalSection>

          <LegalSection title="5. Educational Content Disclaimer">
            <p>
              Articles and guides published in our Resources section are provided for general
              informational and educational purposes only. They do not constitute professional IT,
              cybersecurity, legal, or compliance advice, and should not be relied upon as a
              substitute for an assessment of your specific environment or applicable legal
              requirements. Always seek guidance specific to your organization before making
              security or compliance decisions.
            </p>
          </LegalSection>

          <LegalSection title="6. Free IT Assessment">
            <p>
              Our free IT risk assessment is offered as a preliminary, good-faith review based on
              information you provide and, where applicable, limited technical review. It is not a
              comprehensive audit, penetration test, or compliance certification, and does not
              guarantee that all risks or vulnerabilities will be identified. Any recommendations
              provided are general in nature until confirmed through a formal engagement.
            </p>
          </LegalSection>

          <LegalSection title="7. Third-Party Links and Services">
            <p>
              The Site may link to or embed third-party services (for example, our contact and
              assessment forms). We are not responsible for the content, accuracy, or practices of
              third-party websites or services, and linking to them does not imply endorsement.
            </p>
          </LegalSection>

          <LegalSection title="8. Disclaimer of Warranties">
            <p>
              The Site and its content are provided &ldquo;as is&rdquo; and &ldquo;as
              available,&rdquo; without warranties of any kind, whether express or implied,
              including but not limited to implied warranties of merchantability, fitness for a
              particular purpose, non-infringement, or that the Site will be uninterrupted, secure,
              or error-free.
            </p>
          </LegalSection>

          <LegalSection title="9. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, {SITE_NAME} and its owners, employees, and
              affiliates will not be liable for any indirect, incidental, special, consequential,
              or punitive damages, or any loss of profits, revenue, or data, arising out of or
              related to your use of the Site, even if we have been advised of the possibility of
              such damages. Our total liability for any claim arising from your use of the Site
              will not exceed one hundred dollars ($100).
            </p>
          </LegalSection>

          <LegalSection title="10. Indemnification">
            <p>
              You agree to indemnify and hold harmless {SITE_NAME} and its owners and employees
              from any claims, damages, liabilities, and expenses (including reasonable attorneys&rsquo;
              fees) arising from your violation of these Terms or your misuse of the Site.
            </p>
          </LegalSection>

          <LegalSection title="11. Governing Law">
            <p>
              These Terms are governed by the laws of the Commonwealth of Virginia, without regard
              to its conflict-of-laws principles. Any dispute arising from these Terms or your use
              of the Site will be subject to the exclusive jurisdiction of the state or federal
              courts located in Virginia.
            </p>
          </LegalSection>

          <LegalSection title="12. Changes to These Terms">
            <p>
              We may update these Terms from time to time. Changes will be posted on this page
              with a revised effective date. Your continued use of the Site after changes are
              posted constitutes acceptance of the updated Terms.
            </p>
          </LegalSection>

          <LegalSection title="13. Contact Us">
            <p>Questions about these Terms can be directed to:</p>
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
