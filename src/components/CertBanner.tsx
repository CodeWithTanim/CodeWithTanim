'use client';

import React from 'react';
import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';
import { CERTIFICATES } from '@/data/portfolioData';

export default function CertBanner() {
  return (
    <section id="certificates" className="section-block">
      <div className="section-grid">
        <div className="section-index-badge">
          <span className="number">08</span>
          <span className="label">Certificates</span>
        </div>

        <div className="cert-banner-box">
          <div className="cert-banner-metric mono">{CERTIFICATES.length}</div>
          <div className="cert-banner-text">
            <h3>Verified Credentials & Achievements</h3>
            <p>
              Includes Meta JavaScript, Google Cybersecurity, HackerRank Problem Solving, UPenn, Akamai, hackathons, and software engineering internships.
            </p>
          </div>
          <Link href="/certificates" className="btn-primary">
            <Award size={18} />
            <span>View All Certificates</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
