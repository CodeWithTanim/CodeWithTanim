'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CERTIFICATES, Certificate } from '@/data/portfolioData';
import { Search, ExternalLink, Eye, X, ArrowLeft } from 'lucide-react';

type FilterCategory = 'All' | 'Certifications' | 'Hackathons' | 'Internships';

const TAB_PARAM_TO_FILTER: Record<string, FilterCategory> = {
  all: 'All',
  certifications: 'Certifications',
  hackathons: 'Hackathons',
  internships: 'Internships',
};

const FILTER_TO_TAB_PARAM: Record<FilterCategory, string | null> = {
  All: null,
  Certifications: 'certifications',
  Hackathons: 'hackathons',
  Internships: 'internships',
};

const isMainCert = (c: Certificate) => c.provider === 'Coursera' || c.provider === 'HackerRank';

export default function CertificatesView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = (params.get('tab') || '').toLowerCase();
      setActiveFilter(TAB_PARAM_TO_FILTER[tab] || 'All');
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const handleFilterChange = (category: FilterCategory) => {
    setActiveFilter(category);
    const url = new URL(window.location.href);
    const param = FILTER_TO_TAB_PARAM[category];
    if (param) {
      url.searchParams.set('tab', param);
    } else {
      url.searchParams.delete('tab');
    }
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  };

  const filteredCerts = CERTIFICATES.filter((cert) => {
    const matchesCategory =
      activeFilter === 'All' ||
      (activeFilter === 'Certifications' && isMainCert(cert)) ||
      (activeFilter === 'Hackathons' && cert.provider === 'Hackathon') ||
      (activeFilter === 'Internships' && cert.provider === 'Internship');

    const q = searchTerm.toLowerCase();
    const matchesSearch =
      cert.title.toLowerCase().includes(q) ||
      cert.description.toLowerCase().includes(q) ||
      cert.provider.toLowerCase().includes(q) ||
      (cert.issuer && cert.issuer.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  const filterTabs: { label: string; value: FilterCategory; count: number }[] = [
    { label: 'All', value: 'All', count: CERTIFICATES.length },
    {
      label: 'Certifications',
      value: 'Certifications',
      count: CERTIFICATES.filter(isMainCert).length,
    },
    {
      label: 'Hackathons',
      value: 'Hackathons',
      count: CERTIFICATES.filter((c) => c.provider === 'Hackathon').length,
    },
    {
      label: 'Internships',
      value: 'Internships',
      count: CERTIFICATES.filter((c) => c.provider === 'Internship').length,
    },
  ];

  return (
    <div style={{ paddingTop: '20px', paddingBottom: '60px' }}>
      {/* Top Banner Box */}
      <div className="page-hero-banner">
        <div>
          <div style={{ marginBottom: '16px' }}>
            <Link href="/" className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.78rem' }}>
              <ArrowLeft size={16} />
              <span>Back to Main Portfolio</span>
            </Link>
          </div>
          <h1>Verified Credentials</h1>
          <p>
            Selected certifications, HackerRank skill verifications, hackathon achievements, and industry internships.
          </p>
        </div>
        <div className="badge-counter mono">{CERTIFICATES.length} VERIFIED CREDENTIALS</div>
      </div>

      {/* Search and Category Filter Bar */}
      <div className="cert-search-bar">
        <div style={{ position: 'relative', flexGrow: 1 }}>
          <input
            type="text"
            className="cert-search-input"
            placeholder="Search by topic, title, or issuer (e.g. Meta, Google, HackerRank, UPenn)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search
            size={18}
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-faint)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div className="filter-bar" style={{ marginBottom: 0 }}>
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleFilterChange(tab.value)}
              className={`filter-btn ${activeFilter === tab.value ? 'active' : ''}`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div
        className="mono"
        style={{
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>
          Displaying {filteredCerts.length} credential{filteredCerts.length === 1 ? '' : 's'}
        </span>
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            style={{ color: 'var(--accent-signal)', textDecoration: 'underline' }}
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Certificates Grid */}
      <div className="certs-grid">
        {filteredCerts.map((cert, index) => (
          <div key={cert.id} className="cert-card">
            <div
              className="cert-image-frame"
              onClick={() => setSelectedCert(cert)}
              title="Click to preview credential full-size"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="cert-cover"
                loading={index < 6 ? 'eager' : 'lazy'}
                decoding="async"
              />
              <div className="cert-zoom-overlay">
                <Eye size={18} />
                <span>Enlarge View</span>
              </div>
            </div>

            <div className="cert-card-body">
              <div className="cert-badge-row">
                <span className={`cert-provider-tag ${cert.provider}`}>
                  {cert.issuer || cert.provider}
                </span>
                <span className="cert-date">{cert.issueDate}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>

              <div className="cert-action-row">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="cert-verify-link"
                  style={{ cursor: 'pointer' }}
                >
                  <Eye size={14} />
                  <span>Preview</span>
                </button>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-link"
                  style={{ color: 'var(--accent-signal)' }}
                >
                  <span>{cert.verifyLabel || 'Verify Credential'}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Lightbox for viewing certificate images full-size */}
      {selectedCert && (
        <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{selectedCert.title}</div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedCert(null)}
                aria-label="Close Preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-image-container">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="modal-cert-image"
              />
            </div>

            <div className="modal-footer">
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Issuer:{' '}
                <strong style={{ color: 'var(--text-main)' }}>
                  {selectedCert.issuer || selectedCert.provider}
                </strong>{' '}
                · Date: {selectedCert.issueDate}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.78rem' }}
                >
                  <span>{selectedCert.verifyLabel || 'Open Verification Link'}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
