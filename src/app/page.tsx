'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  MessageSquareCode, 
  FileWarning, 
  SearchCode, 
  FileCheck2, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Layers, 
  ShieldCheck,
  ArrowRight,
  X,
  Map
} from 'lucide-react';
import styles from './page.module.css';

interface CivicIssue {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  imageUrl?: string;
  reporterName: string;
  status: 'pending' | 'investigating' | 'in_progress' | 'resolved';
  createdAt: string;
  updates: any[];
  aiAnalysis?: string;
  upvotes: number;
  mapX?: number;
  mapY?: number;
}

export default function Dashboard() {
  const [allIssues, setAllIssues] = useState<CivicIssue[]>([]);
  const [issues, setIssues] = useState<CivicIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMapIssue, setActiveMapIssue] = useState<CivicIssue | null>(null);

  const fetchIssues = async () => {
    try {
      const res = await fetch('/api/issues');
      if (res.ok) {
        const data = await res.json();
        setAllIssues(data);
        // Take only the 3 most recent issues for the dashboard feed
        setIssues(data.slice(0, 3));
      }
    } catch (err) {
      console.error('Failed to load recent issues:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const handleUpvote = async (issueId: string) => {
    try {
      const res = await fetch('/api/issues', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: issueId,
          action: 'upvote'
        })
      });

      if (res.ok) {
        const updated = await res.json();
        
        // Refresh items in arrays
        setAllIssues(prev => prev.map(i => i.id === issueId ? updated : i));
        setIssues(prev => prev.map(i => i.id === issueId ? updated : i));
        
        // Refresh active popups
        if (activeMapIssue && activeMapIssue.id === issueId) {
          setActiveMapIssue(updated);
        }
      }
    } catch (err) {
      console.error('Failed to upvote issue:', err);
    }
  };

  // Compute analytics
  const totalGrievances = allIssues.length;

  const categories = [
    'Roads & Footpaths',
    'Water Supply & Sewerage',
    'Sanitation & Solid Waste (Garbage)',
    'Electricity & Public Lighting',
    'Others'
  ];

  const categoryCounts = allIssues.reduce((acc, issue) => {
    const cat = issue.category || 'Others';
    let normalized = cat;
    if (cat.includes('Water')) normalized = 'Water Supply & Sewerage';
    else if (cat.includes('Road')) normalized = 'Roads & Footpaths';
    else if (cat.includes('Sanitation') || cat.includes('Garbage')) normalized = 'Sanitation & Solid Waste (Garbage)';
    else if (cat.includes('Electricity') || cat.includes('Lighting')) normalized = 'Electricity & Public Lighting';
    else normalized = 'Others';

    acc[normalized] = (acc[normalized] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusCounts = allIssues.reduce((acc, issue) => {
    const stat = issue.status || 'pending';
    acc[stat] = (acc[stat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getStatusPercentage = (status: string) => {
    if (totalGrievances === 0) return 0;
    const count = statusCounts[status] || 0;
    return Math.round((count / totalGrievances) * 100);
  };

  const features = [
    {
      title: 'AI Civic Companion',
      desc: 'Ask our multilingual GenAI assistant about citizen services, public forms, or legal checklists in your native language.',
      icon: <MessageSquareCode className={styles.featIcon} />,
      link: '/companion',
      color: 'var(--saffron)'
    },
    {
      title: 'Report Civic Issue',
      desc: 'File neighborhood complaints (potholes, garbage, water leaks). Our AI instantly routes and tags severity automatically.',
      icon: <FileWarning className={styles.featIcon} />,
      link: '/report',
      color: '#e05300'
    },
    {
      title: 'Schemes Recommender',
      desc: 'Input your background details to discover central & state government welfare schemes tailored specifically for you.',
      icon: <SearchCode className={styles.featIcon} />,
      link: '/schemes',
      color: 'var(--navy)'
    },
    {
      title: 'Document Advisor & OCR',
      desc: 'Generate checklists of required files for licenses or passports. Run a mock OCR scanner to catch validation mismatches.',
      icon: <FileCheck2 className={styles.featIcon} />,
      link: '/documents',
      color: 'var(--green)'
    }
  ];

  const getUrgencyClass = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'badge-low';
      case 'medium': return 'badge-medium';
      case 'high': return 'badge-high';
      case 'critical': return 'badge-critical';
      default: return 'badge-low';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'pending': return 'badge-pending';
      case 'investigating': return 'badge-investigating';
      case 'in_progress': return 'badge-in_progress';
      case 'resolved': return 'badge-resolved';
      default: return 'badge-pending';
    }
  };

  return (
    <div className={`${styles.dashboard} animate-fade-in-up`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`${styles.heroContent} container`}>
          <div className={styles.tagline}>
            <span className={styles.tagBadge}>Empowering Citizens, Elevating Governance</span>
          </div>
          <h1 className={styles.heroTitle}>
            Bridging Civic Needs with <span className="gradient-text">Generative AI</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Welcome to Smart Bharat. Resolve neighborhood grievances, explore personalized government schemes, get document advice, and interact with your AI Civic Companion.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/companion" className="btn-primary">
              Chat with Companion <ArrowRight size={18} />
            </Link>
            <Link href="/report" className="btn-secondary">
              Report An Issue
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className={`${styles.metricsSection} container`}>
        <div className={`${styles.metricsGrid} glass-card`}>
          <div className={styles.metricItem}>
            <Layers className={styles.metricIcon} style={{ color: 'var(--saffron)' }} />
            <div>
              <h3>{totalGrievances > 3 ? 2400 + totalGrievances : '2,403'}</h3>
              <p>Complaints Registered</p>
            </div>
          </div>
          <div className={styles.metricItem}>
            <ShieldCheck className={styles.metricIcon} style={{ color: 'var(--green)' }} />
            <div>
              <h3>94.8%</h3>
              <p>Resolution Rate</p>
            </div>
          </div>
          <div className={styles.metricItem}>
            <TrendingUp className={styles.metricIcon} style={{ color: 'var(--navy)' }} />
            <div>
              <h3>42.8k+</h3>
              <p>Welfare Recommendations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Civic Grid Map */}
      <section className={`${styles.mapSection} container`}>
        <div className={styles.sectionHeader}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
            <Map size={24} style={{ color: 'var(--saffron)' }} />
            <h2>Interactive Civic GIS Map</h2>
          </div>
          <p>Real-time visual routing map. Locate public service outages, support resolution priorities, or report new complaints to populate pins.</p>
        </div>

        <div className={`${styles.mapGridCard} glass-card`}>
          <div className={styles.mapWorkspace}>
            {/* Styled Map Background Grid */}
            <div className={styles.mapGridLines} />
            <div className={styles.mapRiver} />
            <div className={styles.mapPark}><span>Central Green Park</span></div>
            <div className={styles.mapLake}><span>Grievance Zone B</span></div>

            {/* Roads */}
            <div className={`${styles.mapRoad} ${styles.roadHorizontal}`} style={{ top: '30%' }} />
            <div className={`${styles.mapRoad} ${styles.roadHorizontal}`} style={{ top: '70%' }} />
            <div className={`${styles.mapRoad} ${styles.roadVertical}`} style={{ left: '32%' }} />
            <div className={`${styles.mapRoad} ${styles.roadVertical}`} style={{ left: '72%' }} />

            {/* Labels */}
            <div className={styles.landmarkText} style={{ top: '10%', left: '8%' }}>Sector 5 Complex</div>
            <div className={styles.landmarkText} style={{ top: '10%', left: '78%' }}>Rajpath Chowk</div>
            <div className={styles.landmarkText} style={{ top: '85%', left: '8%' }}>Koramangala Ward</div>
            <div className={styles.landmarkText} style={{ top: '85%', left: '78%' }}>Shastri Nagar Rd</div>

            {/* Plot pins */}
            {allIssues.map((issue) => {
              const x = issue.mapX || 50;
              const y = issue.mapY || 50;
              const isSelected = activeMapIssue?.id === issue.id;

              let pinColor = 'var(--text-muted)';
              if (issue.status === 'resolved') pinColor = 'var(--green)';
              else if (issue.urgency === 'critical') pinColor = '#dc2626';
              else if (issue.urgency === 'high') pinColor = 'var(--saffron)';
              else if (issue.urgency === 'medium') pinColor = '#0e7490';

              return (
                <button
                  key={issue.id}
                  className={`${styles.mapPin} ${isSelected ? styles.selectedPin : ''}`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    backgroundColor: pinColor,
                    boxShadow: `0 0 12px ${pinColor}`
                  }}
                  onClick={() => setActiveMapIssue(issue)}
                >
                  <MapPin size={16} style={{ color: '#ffffff' }} />
                </button>
              );
            })}

            {/* Detailed Popup Card */}
            {activeMapIssue && (
              <div className={`${styles.mapPopup} glass-card animate-fade-in-up`}>
                <button 
                  className={styles.closePopup} 
                  onClick={() => setActiveMapIssue(null)}
                  title="Close Map View"
                  aria-label="Close Map View"
                >
                  <X size={16} />
                </button>
                <div className={styles.popupHeader}>
                  <span className={styles.popupId}>{activeMapIssue.id}</span>
                  <span className={`badge ${getUrgencyClass(activeMapIssue.urgency)}`}>
                    {activeMapIssue.urgency}
                  </span>
                </div>
                <h4>{activeMapIssue.title}</h4>
                <p className={styles.popupLoc}><MapPin size={12} /> {activeMapIssue.location}</p>
                <p className={styles.popupDesc}>{activeMapIssue.description.substring(0, 80)}...</p>
                <div className={styles.popupFooter}>
                  <button 
                    className={styles.supportBtn}
                    onClick={() => handleUpvote(activeMapIssue.id)}
                  >
                    ▲ Support ({activeMapIssue.upvotes || 0})
                  </button>
                  <span className={`badge ${getStatusClass(activeMapIssue.status)}`}>
                    {activeMapIssue.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className={`${styles.analyticsSection} container`}>
        <div className={styles.sectionHeader}>
          <h2>Civic Analytics Hub</h2>
          <p>Real-time statistical breakdown of neighborhood complaints, municipal department load, and resolution progress.</p>
        </div>

        <div className={styles.analyticsGrid}>
          {/* Department Load Bar Chart */}
          <div className={`${styles.chartCard} glass-card`}>
            <h3>Municipal Department Load</h3>
            <div className={styles.barChart}>
              {categories.map((cat, idx) => {
                const count = categoryCounts[cat] || 0;
                const percent = totalGrievances > 0 ? Math.round((count / totalGrievances) * 100) : 0;
                return (
                  <div key={idx} className={styles.barRow}>
                    <div className={styles.barInfo}>
                      <span>{cat}</span>
                      <span>{count} {count === 1 ? 'Complaint' : 'Complaints'} ({percent}%)</span>
                    </div>
                    <div className={styles.barContainer}>
                      <div 
                        className={styles.barFill} 
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resolution Pipeline Donut Chart / Status Rings */}
          <div className={`${styles.chartCard} glass-card`}>
            <h3>Resolution Pipeline</h3>
            <div className={styles.statusRingContainer}>
              {[
                { key: 'pending', label: 'Pending', color: 'var(--text-muted)' },
                { key: 'investigating', label: 'Reviewing', color: '#0e7490' },
                { key: 'in_progress', label: 'In Progress', color: 'var(--saffron)' },
                { key: 'resolved', label: 'Resolved', color: 'var(--green)' }
              ].map((status, idx) => {
                const percent = getStatusPercentage(status.key);
                const count = statusCounts[status.key] || 0;
                const radius = 40;
                const circ = 2 * Math.PI * radius;
                const offset = circ - (percent / 100) * circ;
                return (
                  <div key={idx} className={styles.statusDial}>
                    <svg width="100" height="100" className={styles.dialSvg}>
                      <circle cx="50" cy="50" r={radius} className={styles.dialTrack} />
                      <circle 
                        cx="50" 
                        cy="50" 
                        r={radius} 
                        className={styles.dialIndicator} 
                        style={{
                          stroke: status.color,
                          strokeDasharray: circ,
                          strokeDashoffset: offset
                        }}
                      />
                    </svg>
                    <div className={styles.dialTextContainer}>
                      <span className={styles.dialPercent}>{percent}%</span>
                    </div>
                    <span className={styles.dialLabel}>{status.label} ({count})</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className={`${styles.featuresSection} container`}>
        <div className={styles.sectionHeader}>
          <h2>GenAI Public Services</h2>
          <p>Explore tools designed to automate public information access and grievance procedures.</p>
        </div>

        <div className={styles.grid}>
          {features.map((feat, idx) => (
            <div key={idx} className="glass-card glass-card-hover">
              <div className={styles.cardContent}>
                <div 
                  className={styles.iconCircle}
                  style={{ background: `rgba(${feat.color === 'var(--saffron)' ? '255,103,31' : feat.color === 'var(--green)' ? '4,106,56' : '6,3,141'}, 0.12)`, color: feat.color }}
                >
                  {feat.icon}
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
                <Link href={feat.link} className={styles.learnMore}>
                  Open Tool <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity and Civic Feed */}
      <section className={`${styles.feedSection} container`}>
        <div className={styles.feedLayout}>
          <div className={styles.feedInfo}>
            <h2>Active Neighborhood Complaints</h2>
            <p>
              Smart Bharat promotes complete transparency. View real-time complaints reported by citizens, classified by department and processed automatically.
            </p>
            <div className={styles.feedCta}>
              <Link href="/officer" className="btn-secondary">
                Switch to Officer Portal
              </Link>
            </div>
          </div>

          <div className={styles.feedList}>
            {loading ? (
              <div className={styles.loading}>Loading active feed...</div>
            ) : issues.length === 0 ? (
              <div className={styles.emptyFeed}>No active complaints registered.</div>
            ) : (
              issues.map((issue) => (
                <div key={issue.id} className={`${styles.feedCard} glass-card`}>
                  <div className={styles.feedCardHeader}>
                    <h4>{issue.title}</h4>
                    <span className={`badge ${getUrgencyClass(issue.urgency)}`}>
                      {issue.urgency}
                    </span>
                  </div>
                  <div className={styles.feedDetails}>
                    <span className={styles.detailItem}>
                      <MapPin size={14} /> {issue.location}
                    </span>
                    <span className={styles.detailItem}>
                      <Clock size={14} /> {new Date(issue.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className={styles.feedCardFooter}>
                    <span className={styles.departmentName}>{issue.category}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button 
                        className={styles.inlineUpvote}
                        onClick={() => handleUpvote(issue.id)}
                        title="Support this report"
                      >
                        ▲ {issue.upvotes || 0} Supports
                      </button>
                      <span className={`badge ${getStatusClass(issue.status)}`}>
                        {issue.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
