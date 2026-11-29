'use client';

import React from 'react';
import { ABOUT_ME } from '@/data/portfolioData';
import { Code, MapPin, GraduationCap, Languages, Layers, CheckCircle2 } from 'lucide-react';

const FACT_ICONS = [MapPin, GraduationCap, Languages, Layers, CheckCircle2];

export default function AboutMe() {
  return (
    <section id="about" className="section-block">
      <div className="section-grid">
        <div className="section-index-badge">
          <span className="number">02</span>
          <span className="label">About</span>
        </div>

        <div>
          <h2 className="section-heading-title">About Me</h2>

          {/* Concise Story & Quick Facts Card */}
          <div className="about-narrative-grid">
            <div className="about-story-col">
              <div className="about-badge-tag">
                <Code size={14} />
                <span>{ABOUT_ME.eyebrow}</span>
              </div>
              <h3 className="about-story-heading">{ABOUT_ME.heading}</h3>
              <div className="about-lead-paragraphs">
                {ABOUT_ME.intro.map((p, idx) => (
                  <p key={idx} className="about-lead-p">{p}</p>
                ))}
              </div>
            </div>

            <div className="about-facts-card">
              <div className="facts-card-header">
                <span className="mono facts-label">Quick Facts</span>
                <span className="pulse-dot"></span>
              </div>
              <ul className="facts-list">
                {ABOUT_ME.facts.map((fact, idx) => {
                  const Icon = FACT_ICONS[idx] || CheckCircle2;
                  return (
                    <li key={fact.label} className="facts-item">
                      <span className="facts-item-label">
                        <Icon size={15} /> {fact.label}
                      </span>
                      <span
                        className={`facts-item-val ${fact.accent ? 'accent-text font-bold' : ''}`}
                      >
                        {fact.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
