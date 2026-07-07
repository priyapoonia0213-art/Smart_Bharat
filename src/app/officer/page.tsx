'use client';

import React, { useState, useEffect } from 'react';
import { 
  UserCheck, 
  MapPin, 
  Clock, 
  User, 
  Activity, 
  MessageSquare, 
  CheckCircle,
  AlertTriangle,
  FolderOpen
} from 'lucide-react';
import styles from './officer.module.css';

interface IssueUpdate {
  status: 'pending' | 'investigating' | 'in_progress' | 'resolved';
  note: string;
  timestamp: string;
}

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
  updates: IssueUpdate[];
  aiAnalysis?: string;
}

export default function OfficerPage() {
  const [issues, setIssues] = useState<CivicIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  
  // Update Form State
  const [updateStatus, setUpdateStatus] = useState<'pending' | 'investigating' | 'in_progress' | 'resolved'>('investigating');
  const [updateNote, setUpdateNote] = useState('');
  const [updating, setUpdating] = useState(false);

  // Filters State
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchIssues = async () => {
    try {
      const res = await fetch('/api/issues');
      if (res.ok) {
        const data = await res.json();
        setIssues(data);
        
        // If an issue was currently selected, refresh its details from the server response
        if (selectedIssue) {
          const refreshed = data.find((i: CivicIssue) => i.id === selectedIssue.id);
          if (refreshed) {
            setSelectedIssue(refreshed);
          }
        }
      }
    } catch (err) {
      console.error('Failed to load issues:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue || !updateNote.trim()) return;

    setUpdating(true);
    try {
      const response = await fetch('/api/issues', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: selectedIssue.id,
          status: updateStatus,
          note: updateNote.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      setUpdateNote('');
      await fetchIssues();
    } catch (err) {
      console.error(err);
      alert('Error updating complaint status.');
    } finally {
      setUpdating(false);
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

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'pending': return 'badge-pending';
      case 'investigating': return 'badge-investigating';
      case 'in_progress': return 'badge-in_progress';
      case 'resolved': return 'badge-resolved';
      default: return 'badge-pending';
    }
  };

  // Extract unique categories for filtering
  const categories = ['All', ...Array.from(new Set(issues.map(i => i.category)))];

  // Apply filters
  const filteredIssues = issues.filter(issue => {
    const matchesCategory = categoryFilter === 'All' || issue.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || issue.status === statusFilter;
    return matchesCategory && matchesStatus;
  });

  return (
    <div className={`${styles.officerPage} container animate-fade-in-up`}>
      <div className={styles.roleBanner}>
        <UserCheck size={18} />
        <span>Logged in as: **Municipal Desk Officer (Simulation Mode)**</span>
      </div>

      <div className={styles.sectionHeader}>
        <h1>Municipal Officer Dispatch</h1>
        <p>Evaluate citizen grievances, review AI routing classification, and dispatch maintenance crews.</p>
      </div>

      {/* Filters Toolbar */}
      <div className={`${styles.toolbar} glass-card`}>
        <div className={styles.filterGroup}>
          <label htmlFor="deptFilter">Department</label>
          <select 
            id="deptFilter" 
            className="form-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="statFilter">Resolution Status</label>
          <select 
            id="statFilter" 
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="investigating">Investigating</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Issues List Column */}
        <div className={styles.listCol}>
          {loading ? (
            <div className={`${styles.emptyState} glass-card`}>Loading complaints...</div>
          ) : filteredIssues.length === 0 ? (
            <div className={`${styles.emptyState} glass-card`}>No complaints match the selected filter.</div>
          ) : (
            <div className={styles.issuesList}>
              {filteredIssues.map((issue) => {
                const isSelected = selectedIssue?.id === issue.id;
                return (
                  <div
                    key={issue.id}
                    className={`${styles.issueCard} glass-card ${isSelected ? styles.selectedCard : ''}`}
                    onClick={() => {
                      setSelectedIssue(issue);
                      setUpdateStatus(issue.status);
                    }}
                  >
                    <div className={styles.cardHeader}>
                      <span className={styles.cardId}>{issue.id}</span>
                      <span className={`badge ${getUrgencyClass(issue.urgency)}`}>
                        {issue.urgency}
                      </span>
                    </div>

                    <h4>{issue.title}</h4>
                    <p className={styles.cardDesc}>{issue.description.substring(0, 100)}...</p>

                    <div className={styles.cardMeta}>
                      <span className={styles.metaItem}>
                        <MapPin size={12} /> {issue.location.split(',')[0]}
                      </span>
                      <span className={styles.metaItem}>
                        <Clock size={12} /> {new Date(issue.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className={styles.cardFooter}>
                      <span className={styles.categoryName}>{issue.category}</span>
                      <span className={`badge ${getStatusClass(issue.status)}`}>
                        {issue.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Issue Details Column */}
        <div className={styles.detailCol}>
          {selectedIssue ? (
            <div className={`${styles.detailCard} glass-card`}>
              <div className={styles.detailHeader}>
                <span className={styles.detailId}>{selectedIssue.id}</span>
                <h2>{selectedIssue.title}</h2>
                <div className={styles.detailBadges}>
                  <span className={`badge ${getUrgencyClass(selectedIssue.urgency)}`}>
                    {selectedIssue.urgency} urgency
                  </span>
                  <span className={`badge ${getStatusClass(selectedIssue.status)}`}>
                    Status: {selectedIssue.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className={styles.sectionDivider}></div>

              {/* Citizen Details */}
              <div className={styles.citizenInfo}>
                <div className={styles.infoRow}>
                  <User size={14} className={styles.infoIcon} />
                  <span>Reporter: **{selectedIssue.reporterName}**</span>
                </div>
                <div className={styles.infoRow}>
                  <MapPin size={14} className={styles.infoIcon} />
                  <span>Location: {selectedIssue.location}</span>
                </div>
                <div className={styles.infoRow}>
                  <Clock size={14} className={styles.infoIcon} />
                  <span>Filed On: {new Date(selectedIssue.createdAt).toLocaleString()}</span>
                </div>
              </div>

              <div className={styles.descriptionBox}>
                <h5>Citizen Complaint Text</h5>
                <p>{selectedIssue.description}</p>
              </div>

              {/* AI Dispatch Analysis */}
              {selectedIssue.aiAnalysis && (
                <div className={styles.aiAnalysisBox}>
                  <div className={styles.aiTitle}>
                    <Activity size={16} />
                    <h5>GenAI Routing Evaluation</h5>
                  </div>
                  <p>{selectedIssue.aiAnalysis}</p>
                </div>
              )}

              <div className={styles.sectionDivider}></div>

              {/* Status Update Action Form */}
              <div className={styles.updateFormBox}>
                <h5>Update Dispatch Status & Log</h5>
                <form onSubmit={handleUpdateStatus} className={styles.updateForm}>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label htmlFor="statusSelect">Transition Status</label>
                      <select
                        id="statusSelect"
                        className="form-select"
                        value={updateStatus}
                        onChange={(e: any) => setUpdateStatus(e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="investigating">Investigating</option>
                        <option value="in_progress">In Progress / Work Scheduled</option>
                        <option value="resolved">Resolved / Fix Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="noteInput">Official Action Note / Resolution Log</label>
                    <textarea
                      id="noteInput"
                      className="form-textarea"
                      rows={3}
                      placeholder="Specify work details, crew assignments, or resolution description..."
                      value={updateNote}
                      onChange={(e) => setUpdateNote(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-success" disabled={updating || !updateNote.trim()}>
                    {updating ? 'Updating logs...' : 'Save Dispatch Update'}
                  </button>
                </form>
              </div>

              <div className={styles.sectionDivider}></div>

              {/* Status Updates Timeline */}
              <div className={styles.timelineBox}>
                <h5>Complaint Progress Timeline</h5>
                <div className={styles.timeline}>
                  {selectedIssue.updates.map((update, idx) => (
                    <div key={idx} className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <div className={styles.timelineContent}>
                        <div className={styles.timelineHeader}>
                          <span className={`badge ${getStatusClass(update.status)}`}>
                            {update.status.replace('_', ' ')}
                          </span>
                          <span className={styles.timelineTime}>
                            {new Date(update.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <p className={styles.timelineNote}>{update.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className={`${styles.detailEmptyCard} glass-card`}>
              <FolderOpen size={40} className={styles.emptyIcon} />
              <h4>Select a Grievance</h4>
              <p>Click on any issue card from the left panel to inspect citizen details, check AI assessments, and issue dispatch logs.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
