'use client';

import React, { useState } from 'react';
import { 
  FileWarning, 
  MapPin, 
  User, 
  FileText, 
  CheckCircle2, 
  ArrowRight,
  ClipboardList,
  Download
} from 'lucide-react';
import Link from 'next/link';
import styles from './report.module.css';
import { downloadReceipt } from '@/utils/receipt';

export default function ReportPage() {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Indiranagar, Bengaluru, Karnataka');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdIssue, setCreatedIssue] = useState<any>(null);

  const indianCities = [
    'Indiranagar, Bengaluru, Karnataka',
    'Connaught Place, New Delhi, Delhi',
    'T Nagar, Chennai, Tamil Nadu',
    'Andheri West, Mumbai, Maharashtra',
    'Salt Lake Sector 5, Kolkata, West Bengal',
    'Gachibowli, Hyderabad, Telangana',
    'Shastri Nagar, Jaipur, Rajasthan'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !title || !description || !location) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/issues', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          reporterName: name,
          title,
          description,
          location,
          // Simulated mock image for the local database
          imageUrl: 'https://images.unsplash.com/photo-1594913785162-e67853f2352f?q=80&w=600&auto=format&fit=crop'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to register complaint');
      }

      const data = await response.json();
      setCreatedIssue(data);
      setSuccess(true);
      
      // Reset form fields
      setName('');
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error(err);
      alert('Error submitting grievance. Please check connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const getUrgencyClass = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'badge-low';
      case 'medium': return 'badge-medium';
      case 'high': return 'badge-high';
      case 'critical': return 'badge-critical';
      default: return 'badge-low';
    }
  };

  return (
    <div className={`${styles.reportPage} container animate-fade-in-up`}>
      <div className={styles.sectionHeader}>
        <FileWarning size={32} className={styles.headerIcon} />
        <h1>Report Neighborhood Complaint</h1>
        <p>File a civic issue. Smart Bharat’s AI will automatically categorize your request and alert the municipal office.</p>
      </div>

      {!success ? (
        <div className={`${styles.formWrapper} glass-card`}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="reporterName">
                  <User size={16} /> Your Name
                </label>
                <input
                  id="reporterName"
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="locationSelect">
                  <MapPin size={16} /> Geolocation Area
                </label>
                <select
                  id="locationSelect"
                  className="form-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                >
                  {indianCities.map((city, idx) => (
                    <option key={idx} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="complaintTitle">
                <FileText size={16} /> Grievance Title
              </label>
              <input
                id="complaintTitle"
                type="text"
                className="form-input"
                placeholder="e.g. Broken Water Pipe / Non-Functional Streetlights"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="complaintDesc">
                <ClipboardList size={16} /> Description & Impact
              </label>
              <textarea
                id="complaintDesc"
                rows={5}
                className="form-textarea"
                placeholder="Describe the issue in detail. What is the impact? E.g., blocked pedestrian path, safety issues at night..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className={styles.submitRow}>
              <button 
                type="submit" 
                className="btn-primary" 
                disabled={submitting || !name || !title || !description}
              >
                {submitting ? 'Analyzing & Routing Issue...' : 'Submit to Municipal Board'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className={`${styles.successWrapper} glass-card`}>
          <div className={styles.successHeader}>
            <CheckCircle2 className={styles.successIcon} size={48} />
            <h2>Complaint Filed Successfully!</h2>
            <span className={styles.trackingId}>ID: {createdIssue?.id}</span>
          </div>

          <p className={styles.successText}>
            Your grievance has been processed. Our GenAI model evaluated the report parameters and generated the following municipal dispatch logs:
          </p>

          <div className={styles.aiDetails}>
            <div className={styles.detailRow}>
              <strong>Assigned Department:</strong>
              <span className={styles.deptBadge}>{createdIssue?.category}</span>
            </div>
            
            <div className={styles.detailRow}>
              <strong>AI Urgency Assessment:</strong>
              <span className={`badge ${getUrgencyClass(createdIssue?.urgency)}`}>
                {createdIssue?.urgency} urgency
              </span>
            </div>

            <div className={styles.aiAnalysisBox}>
              <h4>GenAI Automated Summary</h4>
              <p>{createdIssue?.aiAnalysis}</p>
            </div>
          </div>

          <div className={styles.successActions}>
            <button className="btn-secondary" onClick={() => setSuccess(false)}>
              File Another Report
            </button>
            <button className="btn-success" onClick={() => downloadReceipt(createdIssue)}>
              <Download size={16} /> Download Receipt
            </button>
            <Link href="/officer" className="btn-primary">
              Open Officer Dashboard <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
