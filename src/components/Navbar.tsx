'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Landmark, UserCheck } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', path: '/' },
    { name: 'AI Companion', path: '/companion' },
    { name: 'Report Issue', path: '/report' },
    { name: 'Officer Portal', path: '/officer' },
    { name: 'Schemes Recommender', path: '/schemes' },
    { name: 'Document Checklist', path: '/documents' },
  ];

  return (
    <header className={styles.header}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logoWrap}>
          <div className={styles.logoIcon}>
            <Landmark size={24} />
          </div>
          <span className={styles.logoText}>
            <span className={styles.saffron}>Smart</span>
            <span className={styles.white}> Bharat</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />

          <Link href="/officer" className={styles.officerBtn} title="Municipal Officer Portal">
            <UserCheck size={18} />
            <span>Officer Log</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
