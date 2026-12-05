import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and open-source GPLv3 license information for FluxConvert MediaConverter.",
};

export default function TermsPage() {
  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Terms and conditions">
        <Container size="narrow" className="flex flex-col gap-[24px]">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="preset-section-h2">Terms &amp; conditions</h1>
          <p className="preset-caption-p text-white/60">
            Last updated: December 5, 2026
          </p>
          <div className="flex flex-col gap-[16px] preset-body-p text-white/75">
            <p>
              FluxConvert distributes the open-source MediaConverter applications
              for Android and Desktop under the GNU General Public License v3.0
              (GPLv3).
            </p>
            <p>
              Users are responsible for ensuring they have the rights or
              permission to download, convert, or archive media from third-party
              services using the local extraction and conversion engines.
            </p>
            <p>
              Software is provided &ldquo;as is&rdquo;, without warranty of any
              kind, as detailed in the GPLv3 license included in the source
              repositories.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
