'use client';

import React from 'react';
import { Landmark, Heart, ShieldAlert } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Landmark size={20} />
              <h3>Smart Bharat</h3>
            </div>
            <p className={styles.desc}>
              Empowering Indian citizens with cutting-edge Generative AI to bridge the gap between technology, government services, and civic responsibility.
            </p>
          </div>

          <div className={styles.linksSection}>
            <div className={styles.col}>
              <h4>Public Services</h4>
              <ul>
                <li><a href="https://uidai.gov.in" target="_blank" rel="noopener noreferrer">Aadhaar Services</a></li>
                <li><a href="https://www.passportindia.gov.in" target="_blank" rel="noopener noreferrer">Passport Seva</a></li>
                <li><a href="https://www.nvsp.in" target="_blank" rel="noopener noreferrer">Voter Services</a></li>
                <li><a href="https://sarathi.parivahan.gov.in" target="_blank" rel="noopener noreferrer">Parivahan Sarathi</a></li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4>Citizen Initiatives</h4>
              <ul>
                <li><a href="https://www.mygov.in" target="_blank" rel="noopener noreferrer">MyGov Platform</a></li>
                <li><a href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer">CPGRAMS Portal</a></li>
                <li><a href="https://data.gov.in" target="_blank" rel="noopener noreferrer">Open Data India</a></li>
                <li><a href="https://digitalindia.gov.in" target="_blank" rel="noopener noreferrer">Digital India</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.middle}>
          <div className={styles.alert}>
            <ShieldAlert size={16} className={styles.alertIcon} />
            <p>
              **Mock Project Disclaimer:** This website is an AI-powered simulation of citizen civic services and is not affiliated with the Government of India or any municipal corporation. All reports and scheme submissions are processed locally.
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Smart Bharat Initiative. All rights reserved.</p>
          <p className={styles.credit}>
            Made for Digital Inclusion with <Heart size={12} className={styles.heart} /> & Gemini GenAI
          </p>
        </div>
      </div>
    </footer>
  );
}
