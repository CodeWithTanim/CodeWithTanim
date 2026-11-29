'use client';

import React from 'react';
import { EDUCATION } from '@/data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="section-block">
      <div className="section-grid">
        <div className="section-index-badge">
          <span className="number">04</span>
          <span className="label">Academic</span>
        </div>

        <div>
          <h2 className="section-heading-title" style={{ marginBottom: '20px' }}>
            Education
          </h2>

          <div className="education-list">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="education-card">
                <div className="edu-card-header">
                  <div className="edu-title-group">
                    <div className="edu-icon-badge">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <div className="edu-level-eyebrow mono">
                        <span>{edu.status === 'Pursuing' ? 'Undergraduate' : 'Schooling'}</span>
                        {edu.board && <span className="edu-board-tag"> · {edu.board}</span>}
                      </div>
                      <h3 className="edu-degree-title">{edu.degree}</h3>
                      <div className="edu-institution-name">{edu.institution}</div>
                      <div className="edu-location mono" style={{ marginTop: '6px' }}>
                        <MapPin size={12} />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="edu-meta-badges">
                    <div className="edu-period-pill mono">
                      <Calendar size={13} />
                      <span>{edu.period}</span>
                    </div>
                    {edu.grade && (
                      <div className="edu-grade-pill mono">
                        <Award size={13} />
                        <span>{edu.grade}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
