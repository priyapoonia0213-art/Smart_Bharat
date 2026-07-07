'use client';

import React, { useState } from 'react';
import { 
  SearchCode, 
  UserCheck, 
  MapPin, 
  IndianRupee, 
  Briefcase, 
  Layers, 
  Award, 
  CheckCircle, 
  FileText, 
  ExternalLink 
} from 'lucide-react';
import styles from './schemes.module.css';

interface Scheme {
  name: string;
  description: string;
  benefits: string[];
  eligibilityRationale: string;
  requiredDocuments: string[];
  officialPortal: string;
}

export default function SchemesPage() {
  const [age, setAge] = useState<number>(30);
  const [state, setState] = useState('Maharashtra');
  const [income, setIncome] = useState<number>(300000);
  const [occupation, setOccupation] = useState('Farmer');
  const [category, setCategory] = useState('General');
  const [specialStatus, setSpecialStatus] = useState('None');
  
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Scheme[]>([]);
  const [advice, setAdvice] = useState('');
  const [searched, setSearched] = useState(false);

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim',
    'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal', 'Delhi'
  ];

  const occupations = [
    'Farmer / Agricultural Worker',
    'Daily Wage Labourer',
    'Self-Employed / Micro Business Owner',
    'Private Job / Salaried employee',
    'Unemployed',
    'Student',
    'Retired / Senior Citizen'
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch('/api/schemes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          age,
          state,
          annualIncome: income,
          occupation,
          category,
          specialStatus: specialStatus === 'None' ? '' : specialStatus
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations || []);
      setAdvice(data.generalAdvice || '');
    } catch (err) {
      console.error(err);
      alert('Error fetching matching welfare schemes. Please verify your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.schemesPage} container animate-fade-in-up`}>
      <div className={styles.sectionHeader}>
        <SearchCode size={32} className={styles.headerIcon} />
        <h1>Welfare Scheme Recommender</h1>
        <p>Enter your profile details to search central and state government schemes you qualify for.</p>
      </div>

      <div className={styles.layout}>
        {/* Form Column */}
        <div className={`${styles.formCard} glass-card`}>
          <h3>Citizen Profiling</h3>
          <form onSubmit={handleSearch} className={styles.form}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="ageInput">
                  <UserCheck size={14} /> Age (Years)
                </label>
                <input
                  id="ageInput"
                  type="number"
                  min={1}
                  max={120}
                  className="form-input"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="stateSelect">
                  <MapPin size={14} /> Domicile State
                </label>
                <select
                  id="stateSelect"
                  className="form-select"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                >
                  {indianStates.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="incomeInput">
                  <IndianRupee size={14} /> Annual Family Income
                </label>
                <input
                  id="incomeInput"
                  type="number"
                  min={0}
                  step={10000}
                  className="form-input"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="occupationSelect">
                  <Briefcase size={14} /> Primary Occupation
                </label>
                <select
                  id="occupationSelect"
                  className="form-select"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  required
                >
                  {occupations.map((o, idx) => (
                    <option key={idx} value={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="categorySelect">
                  <Layers size={14} /> Social Category
                </label>
                <select
                  id="categorySelect"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value="General">General / Unreserved</option>
                  <option value="OBC">OBC (Other Backward Classes)</option>
                  <option value="SC">SC (Scheduled Caste)</option>
                  <option value="ST">ST (Scheduled Tribe)</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="specialSelect">
                  <Award size={14} /> Special Criteria
                </label>
                <select
                  id="specialSelect"
                  className="form-select"
                  value={specialStatus}
                  onChange={(e) => setSpecialStatus(e.target.value)}
                  required
                >
                  <option value="None">None</option>
                  <option value="Woman">Woman-Led Household</option>
                  <option value="Minority">Religious Minority</option>
                  <option value="Differently-Abled">Differently-Abled (PwD)</option>
                  <option value="Retired">Retired / Senior Citizen</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '10px' }} disabled={loading}>
              {loading ? 'Evaluating Schemes...' : 'Search Matching Schemes'}
            </button>
          </form>
        </div>

        {/* Results Column */}
        <div className={styles.resultsArea}>
          {!searched ? (
            <div className={`${styles.emptyState} glass-card`}>
              <SearchCode size={40} className={styles.emptyIcon} />
              <h4>Scheme Results Directory</h4>
              <p>Complete the profile form on the left to activate the AI Scheme recommendation engine.</p>
            </div>
          ) : loading ? (
            <div className={`${styles.loadingState} glass-card`}>
              <div className={styles.spinner}></div>
              <h4>Scanning databases...</h4>
              <p>Analyzing Central & State scheme eligibility parameters against your demographic profile.</p>
            </div>
          ) : recommendations.length === 0 ? (
            <div className={`${styles.emptyState} glass-card`}>
              <h4>No Schemes Found</h4>
              <p>Try modifying your income or social parameters to check other welfare brackets.</p>
            </div>
          ) : (
            <div className={styles.recommendationsList}>
              <div className={styles.resultsHeader}>
                <h3>Matching Schemes ({recommendations.length})</h3>
                {advice && <p className={styles.generalAdvice}>{advice}</p>}
              </div>

              {recommendations.map((scheme, idx) => (
                <div key={idx} className={`${styles.schemeCard} glass-card animate-fade-in-up`} style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className={styles.schemeHeader}>
                    <h4>{scheme.name}</h4>
                    {scheme.officialPortal && (
                      <a href={scheme.officialPortal} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        Official Portal <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  
                  <p className={styles.schemeDesc}>{scheme.description}</p>

                  <div className={styles.sectionDivider}></div>

                  <div className={styles.detailBlock}>
                    <strong>Eligibility Rationale:</strong>
                    <p>{scheme.eligibilityRationale}</p>
                  </div>

                  <div className={styles.twoCol}>
                    <div className={styles.subCol}>
                      <h5>Key Benefits</h5>
                      <ul>
                        {scheme.benefits.map((b, i) => (
                          <li key={i}><CheckCircle size={12} className={styles.checkIcon} /> {b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.subCol}>
                      <h5>Required Documents</h5>
                      <ul>
                        {scheme.requiredDocuments.map((doc, i) => (
                          <li key={i}><FileText size={12} className={styles.docIcon} /> {doc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
