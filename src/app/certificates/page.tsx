import type { Metadata } from 'next';
import CertificatesView from '@/components/CertificatesView';

export const metadata: Metadata = {
  title: 'MD SAMIUR RAHMAN TANIM — Verified Credentials & Certificates',
  description:
    'Verified certifications, hackathon achievements, and internships of MD SAMIUR RAHMAN TANIM across Meta, Google Cybersecurity, HackerRank, UPenn, Akamai, IBM, and Codec Technologies.',
  alternates: {
    canonical: 'https://codewithtanim.github.io/certificates',
  },
};

export default function CertificatesPage() {
  return (
    <section>
      <CertificatesView />
    </section>
  );
}
