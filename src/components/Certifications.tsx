import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import CertificateCard from "./CertificateCard";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  const visibleCertifications = certifications.filter(
    (certificate) => certificate.verified
  );

  return (
    <section id="certificates" className="section-shell">
      <SectionHeading
        eyebrow="06 / Certificates & Achievements"
        title="Proof points, contributions, and continued practice."
        description="Certificates and contributions currently listed in Rahul's supplied profile."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {visibleCertifications.map((certificate, index) => (
          <Reveal key={certificate.id} delay={index * 0.08}>
            <CertificateCard certificate={certificate} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}