'use client';

import React, { useState } from 'react';
import { 
  FileCheck2, 
  Search, 
  Upload, 
  CheckCircle, 
  XCircle, 
  HelpCircle,
  FileText,
  AlertTriangle,
  ArrowRight,
  X
} from 'lucide-react';
import styles from './documents.module.css';

interface ChecklistItem {
  documentName: string;
  purpose: string;
  commonRejectionReasons: string[];
  isMandatory: boolean;
}

interface ChecklistData {
  serviceName: string;
  checklist: ChecklistItem[];
  stepByStepProcess: string[];
  tipsForApproval: string[];
}

interface OcrResult {
  isValid: boolean;
  confidenceScore: number;
  extractedDetails: Record<string, string>;
  issuesFound: string[];
  recommendation: string;
}

export default function DocumentsPage() {
  const [activeTab, setActiveTab] = useState<'checklist' | 'ocr' | 'drafter'>('checklist');
  
  // Checklist Tab State
  const [serviceQuery, setServiceQuery] = useState('Driving License New Application');
  const [checklistLoading, setChecklistLoading] = useState(false);
  const [checklistResult, setChecklistResult] = useState<ChecklistData | null>(null);

  // OCR Tab State
  const [targetService, setTargetService] = useState('Aadhaar Card Correction');
  const [docType, setDocType] = useState('Aadhaar Card');
  const [applicantName, setApplicantName] = useState('Rajesh Kumar');
  const [documentText, setDocumentText] = useState('');
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrResult, setOcrResult] = useState<OcrResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanningLogs, setScanningLogs] = useState<string[]>([]);

  // Drafter Tab State
  const [draftAuthority, setDraftAuthority] = useState('Municipal Commissioner');
  const [draftAgency, setDraftAgency] = useState('Municipal Corporation');
  const [draftCategory, setDraftCategory] = useState('Roads & Footpaths');
  const [draftDetails, setDraftDetails] = useState('');
  const [draftLanguage, setDraftLanguage] = useState('English');
  const [draftTone, setDraftTone] = useState('Urgent Complaint');
  const [draftLoading, setDraftLoading] = useState(false);
  const [draftResult, setDraftResult] = useState('');

  const mockTemplates = [
    {
      label: 'Correct Aadhaar Card (Valid Name)',
      text: `GOVERNMENT OF INDIA\nUNIQUE IDENTIFICATION AUTHORITY OF INDIA\nTo,\nRajesh Kumar\nS/O Ramesh Kumar\n123, Lane 4, Shastri Nagar, Jaipur, Rajasthan - 302016\nYear of Birth: 1990\nMALE\n9876 5432 1098\nAadhaar is a proof of identity, not of citizenship.`
    },
    {
      label: 'Aadhaar with Name Mismatch (Misspelled)',
      text: `GOVERNMENT OF INDIA\nUNIQUE IDENTIFICATION AUTHORITY OF INDIA\nTo,\nRajesh Kmar\nS/O Ramesh Kumar\n123, Lane 4, Shastri Nagar, Jaipur, Rajasthan\nYear of Birth: 1990\n9876 5432 1098`
    },
    {
      label: 'Wrong Document Type (PAN Card uploaded as Aadhaar)',
      text: `INCOME TAX DEPARTMENT\nGOVERNMENT OF INDIA\nPERMANENT ACCOUNT NUMBER\nPAN: ABCDE1234F\nName: RAJESH KUMAR\nFather's Name: RAMESH KUMAR\nDate of Birth: 12/04/1990`
    }
  ];

  const handleFetchChecklist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceQuery.trim()) return;

    setChecklistLoading(true);
    try {
      const storedKey = localStorage.getItem('gemini_api_key') || '';
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-key': storedKey
        },
        body: JSON.stringify({
          action: 'checklist',
          serviceName: serviceQuery
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get checklist');
      }

      const data = await response.json();
      setChecklistResult(data);
    } catch (err) {
      console.error(err);
      alert('Error fetching checklist. Please try again.');
    } finally {
      setChecklistLoading(false);
    }
  };

  const handleVerifyOcr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentText.trim() || !applicantName.trim()) return;

    setIsScanning(true);
    setOcrResult(null);
    setScanningLogs([]);

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
    const addLog = (msg: string) => {
      setScanningLogs(prev => [...prev, msg]);
    };

    try {
      addLog('[OCR SYSTEM] Booting neural text matching chamber...');
      await delay(400);
      addLog(`[OCR SYSTEM] Calibrating lasers for: ${docType}...`);
      await delay(400);
      addLog(`[OCR SYSTEM] Scanning applicant name "${applicantName}"...`);
      await delay(400);
      addLog('[OCR SYSTEM] Extracting card serial number and barcodes...');
      await delay(400);
      addLog('[OCR SYSTEM] Character recognition complete. Dispatching to Gemini AI...');
      
      setIsScanning(false);
      setOcrLoading(true);

      const storedKey = localStorage.getItem('gemini_api_key') || '';
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-key': storedKey
        },
        body: JSON.stringify({
          action: 'ocr',
          documentType: docType,
          documentText,
          serviceName: targetService,
          expectedUserName: applicantName
        })
      });

      if (!response.ok) {
        throw new Error('Verification failed');
      }

      const data = await response.json();
      setOcrResult(data);
    } catch (err) {
      console.error(err);
      alert('Error running document verification. Please check connection and try again.');
    } finally {
      setIsScanning(false);
      setOcrLoading(false);
    }
  };

  const handleDraftLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftDetails.trim()) return;

    setDraftLoading(true);
    setDraftResult('');
    try {
      const storedKey = localStorage.getItem('gemini_api_key') || '';
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-key': storedKey
        },
        body: JSON.stringify({
          action: 'draft_letter',
          authority: draftAuthority,
          agency: draftAgency,
          category: draftCategory,
          details: draftDetails,
          language: draftLanguage,
          tone: draftTone
        })
      });

      if (!response.ok) {
        throw new Error('Letter generation failed');
      }

      const data = await response.json();
      setDraftResult(data.letter || '');
    } catch (err) {
      console.error(err);
      alert('Failed to draft official letter. Please verify your connection.');
    } finally {
      setDraftLoading(false);
    }
  };

  const renderDocumentPreview = () => {
    if (!documentText) {
      return (
        <div className={styles.dropzone}>
          <Upload size={32} style={{ color: 'var(--saffron)', marginBottom: '8px' }} />
          <strong>No document loaded</strong>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Select a preset above or paste text below to preview.
          </p>
        </div>
      );
    }

    const panMatch = documentText.match(/PAN:\s*([A-Z0-9]+)/i);
    const panNo = panMatch ? panMatch[1] : 'ABCDE1234F';

    const aadhaarMatch = documentText.match(/(\d{4}\s\d{4}\s\d{4})/);
    const aadhaarNo = aadhaarMatch ? aadhaarMatch[0] : '9876 5432 1098';

    const isAadhaar = docType.toLowerCase().includes('aadhaar');
    const isPan = docType.toLowerCase().includes('pan');

    return (
      <div className={styles.dropzone} style={{ padding: '20px' }}>
        {isScanning && <div className={styles.scannerLaser} />}
        
        <div className={styles.docCardPreview}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>
              {isAadhaar ? 'Government of India' : isPan ? 'Income Tax Department' : 'Official Document'}
            </span>
            <div className={styles.cardEmblem}>印</div>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.cardPhoto}>
              PHOTO MOCK
            </div>
            
            <div className={styles.cardDetails}>
              <span className={styles.cardName}>{applicantName}</span>
              {isAadhaar ? (
                <>
                  <span style={{ fontSize: '9px' }}>Father: Ramesh Kumar</span>
                  <span style={{ fontSize: '9px' }}>DOB: 12/04/1990</span>
                  <span style={{ fontSize: '9px' }}>Gender: Male</span>
                </>
              ) : isPan ? (
                <>
                  <span style={{ fontSize: '9px' }}>Father: Ramesh Kumar</span>
                  <span style={{ fontSize: '9px' }}>DOB: 12/04/1990</span>
                  <span style={{ fontWeight: 'bold', fontSize: '9px' }}>PAN: {panNo}</span>
                </>
              ) : (
                <>
                  <span style={{ fontSize: '9px' }}>Status: Active Preset</span>
                  <span style={{ fontSize: '9px' }}>Format: Text Match</span>
                </>
              )}
            </div>
          </div>

          <div className={styles.cardFooter}>
            {isAadhaar ? (
              <>
                <span className={styles.cardUid}>{aadhaarNo}</span>
                <div className={styles.cardBarcode} />
              </>
            ) : (
              <>
                <span className={styles.cardUid} style={{ fontSize: '9px' }}>
                  {isPan ? 'Permanent Account Number' : 'Verified Badge'}
                </span>
                <div className={styles.cardBarcode} />
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`${styles.documentsPage} container animate-fade-in-up`}>
      <div className={styles.sectionHeader}>
        <FileCheck2 size={32} className={styles.headerIcon} />
        <h1>Document Advisor & Verification</h1>
        <p>Prepare application checklist for any public service, run simulated OCR checks, or draft formal petitions using GenAI.</p>
      </div>

      {/* Tabs Controller */}
      <div className={styles.tabContainer}>
        <button
          className={`${styles.tab} ${activeTab === 'checklist' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('checklist')}
        >
          Checklist Advisor
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'ocr' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('ocr')}
        >
          Document Verification Scanner
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'drafter' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('drafter')}
        >
          AI Official Letter Drafter
        </button>
      </div>

      {/* Tab 1: Checklist Advisor */}
      {activeTab === 'checklist' && (
        <div className={styles.tabContent}>
          <div className={`${styles.searchCard} glass-card`}>
            <h3>Search Checklist</h3>
            <form onSubmit={handleFetchChecklist} className={styles.searchForm}>
              <input
                type="text"
                className="form-input"
                placeholder="E.g., Passport Fresh Application, E-Shram, Voter ID card"
                value={serviceQuery}
                onChange={(e) => setServiceQuery(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary" disabled={checklistLoading}>
                <Search size={16} /> {checklistLoading ? 'Analyzing...' : 'Generate Checklist'}
              </button>
            </form>
          </div>

          {checklistResult && !checklistLoading && (
            <div className={styles.checklistGrid}>
              <div className={styles.checklistLeft}>
                <div className={`${styles.infoCard} glass-card`}>
                  <h3>Required Documents Checklist</h3>
                  <div className={styles.itemsList}>
                    {checklistResult.checklist?.map((item, idx) => (
                      <div key={idx} className={styles.checkItem}>
                        <div className={styles.checkItemHeader}>
                          <div className={styles.checkItemName}>
                            <FileText size={16} className={styles.docIcon} />
                            <strong>{item.documentName}</strong>
                            <span className={item.isMandatory ? styles.mandatory : styles.optional}>
                              {item.isMandatory ? 'Mandatory' : 'Optional'}
                            </span>
                          </div>
                        </div>
                        <p className={styles.purpose}>{item.purpose}</p>
                        
                        {item.commonRejectionReasons?.length > 0 && (
                          <div className={styles.rejectionBox}>
                            <strong>Common Rejection Reasons:</strong>
                            <ul>
                              {item.commonRejectionReasons.map((r, i) => (
                                <li key={i}><AlertTriangle size={12} /> {r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.checklistRight}>
                <div className={`${styles.infoCard} glass-card`}>
                  <h3>Roadmap & Approval Tips</h3>
                  <div className={styles.roadmap}>
                    <h4>Application Steps</h4>
                    <ol>
                      {checklistResult.stepByStepProcess?.map((step, idx) => (
                        <li key={idx}>
                          <span className={styles.stepNum}>{idx + 1}</span>
                          <span className={styles.stepText}>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className={styles.roadmap} style={{ marginTop: '20px' }}>
                    <h4>Application Tips</h4>
                    <ul>
                      {checklistResult.tipsForApproval?.map((tip, idx) => (
                        <li key={idx} className={styles.tipLi}>
                          <HelpCircle size={14} className={styles.helpIcon} />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: OCR Scanner Simulator */}
      {activeTab === 'ocr' && (
        <div className={styles.tabContent}>
          <div className={styles.ocrGrid}>
            <div className={`${styles.ocrFormCard} glass-card`}>
              <h3>Document Verification Setup</h3>
              <form onSubmit={handleVerifyOcr} className={styles.form}>
                <div className={styles.field}>
                  <label htmlFor="serviceSelect">Target Scheme / Application</label>
                  <input
                    id="serviceSelect"
                    type="text"
                    className="form-input"
                    value={targetService}
                    onChange={(e) => setTargetService(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="docTypeSelect">Document Type</label>
                    <select
                      id="docTypeSelect"
                      className="form-select"
                      value={docType}
                      onChange={(e) => setDocType(e.target.value)}
                    >
                      <option value="Aadhaar Card">Aadhaar Card</option>
                      <option value="PAN Card">PAN Card</option>
                      <option value="Voter ID Card">Voter ID Card</option>
                      <option value="Driving License">Driving License</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="applicantInput">Applicant Name</label>
                    <input
                      id="applicantInput"
                      type="text"
                      className="form-input"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Simulated OCR Document Presets</label>
                  <div className={styles.presets}>
                    {mockTemplates.map((t, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={styles.presetBtn}
                        onClick={() => setDocumentText(t.text)}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.scannerArea}>
                  <label>Document Scanning Viewport</label>
                  {renderDocumentPreview()}
                  
                  {isScanning && scanningLogs.length > 0 && (
                    <div className={styles.scanLogBox}>
                      {scanningLogs.map((log, idx) => (
                        <div key={idx}>{log}</div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="ocrTextInput">Extracted Document Text (OCR Input)</label>
                  <textarea
                    id="ocrTextInput"
                    className="form-textarea"
                    rows={4}
                    placeholder="Upload document text or click a preset above to load template details..."
                    value={documentText}
                    onChange={(e) => setDocumentText(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={isScanning || ocrLoading || !documentText.trim()}>
                  <Upload size={16} /> {isScanning ? 'Scanning Card Lasers...' : ocrLoading ? 'Evaluating AI Authenticity...' : 'Run Verification Scan'}
                </button>
              </form>
            </div>

            <div className={styles.ocrResultsArea}>
              {!ocrResult && !isScanning && !ocrLoading ? (
                <div className={`${styles.ocrEmptyCard} glass-card`}>
                  <FileCheck2 size={40} className={styles.emptyIcon} />
                  <h4>Verification Results Panel</h4>
                  <p>Submit the document details and mock text to run the simulated OCR check.</p>
                </div>
              ) : (isScanning || ocrLoading) ? (
                <div className={`${styles.ocrEmptyCard} glass-card`}>
                  <div className={styles.spinner}></div>
                  <h4>{isScanning ? 'Running OCR Chamber...' : 'Generating Gemini Assessment...'}</h4>
                  <p>{isScanning ? 'Aligning laser focus and reading printed character strings in viewport...' : 'Comparing applicant database entries and validating signatures via Generative AI.'}</p>
                </div>
              ) : ocrResult ? (
                <div className={`${styles.ocrResultCard} glass-card animate-fade-in-up`}>
                  <div className={styles.resultHeader}>
                    {ocrResult.isValid ? (
                      <div className={styles.validStatus}>
                        <CheckCircle size={32} className={styles.successIcon} />
                        <div>
                          <h4>Document Verified</h4>
                          <p>Ready for officer inspection</p>
                        </div>
                      </div>
                    ) : (
                      <div className={styles.invalidStatus}>
                        <XCircle size={32} className={styles.errorIcon} />
                        <div>
                          <h4>Verification Warning</h4>
                          <p>Discrepancies found in text data</p>
                        </div>
                      </div>
                    )}
                    <div className={styles.confidenceScore}>
                      <span className={styles.scoreVal}>{ocrResult.confidenceScore}%</span>
                      <span className={styles.scoreLbl}>Confidence</span>
                    </div>
                  </div>

                  <div className={styles.sectionDivider}></div>

                  <div className={styles.ocrBlock}>
                    <h5>Extracted Metadata details</h5>
                    <div className={styles.extractedList}>
                      {Object.entries(ocrResult.extractedDetails || {}).map(([key, value]) => (
                        <div key={key} className={styles.extractedRow}>
                          <span className={styles.extractedKey}>{key}:</span>
                          <span className={styles.extractedVal}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {ocrResult.issuesFound?.length > 0 && (
                    <div className={styles.ocrIssues}>
                      <h5>Flagged Warnings ({ocrResult.issuesFound.length})</h5>
                      <ul>
                        {ocrResult.issuesFound.map((issue, idx) => (
                          <li key={idx}><AlertTriangle size={14} /> {issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className={styles.aiRecommendationBox}>
                    <h5>AI Recommendation</h5>
                    <p>{ocrResult.recommendation}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Official Letter Drafter */}
      {activeTab === 'drafter' && (
        <div className={styles.tabContent}>
          <div className={styles.drafterGrid}>
            <div className={`${styles.ocrFormCard} glass-card`}>
              <h3>Grievance Drafting Parameters</h3>
              <form onSubmit={handleDraftLetter} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="draftAuthority">Addressee Authority Head</label>
                    <input
                      id="draftAuthority"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Municipal Commissioner, Ward Engineer"
                      value={draftAuthority}
                      onChange={(e) => setDraftAuthority(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className={styles.field}>
                    <label htmlFor="draftAgency">Department / Agency</label>
                    <input
                      id="draftAgency"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Municipal Corporation, Jal Board"
                      value={draftAgency}
                      onChange={(e) => setDraftAgency(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="draftCategory">Grievance Category</label>
                    <select
                      id="draftCategory"
                      className="form-select"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                    >
                      <option value="Roads & Footpaths">Roads & Footpaths</option>
                      <option value="Water Supply & Sewerage">Water Supply & Sewerage</option>
                      <option value="Sanitation & Solid Waste (Garbage)">Sanitation & Solid Waste (Garbage)</option>
                      <option value="Electricity & Public Lighting">Electricity & Public Lighting</option>
                      <option value="Public Safety & Security">Public Safety & Security</option>
                      <option value="Public Health & Hygiene">Public Health & Hygiene</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="draftLanguage">Target Language</label>
                    <select
                      id="draftLanguage"
                      className="form-select"
                      value={draftLanguage}
                      onChange={(e) => setDraftLanguage(e.target.value)}
                    >
                      <option value="English">English</option>
                      <option value="Hindi">हिन्दी (Hindi)</option>
                      <option value="Bengali">বাংলা (Bengali)</option>
                      <option value="Telugu">తెలుగు (Telugu)</option>
                      <option value="Tamil">தமிழ் (Tamil)</option>
                      <option value="Marathi">मराठी (Marathi)</option>
                      <option value="Gujarati">ગુજરાતી (Gujarati)</option>
                      <option value="Kannada">ಕನ್ನಡ (Kannada)</option>
                      <option value="Malayalam">മലയാളം (Malayalam)</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="draftTone">Urgency Tone</label>
                  <select
                    id="draftTone"
                    className="form-select"
                    value={draftTone}
                    onChange={(e) => setDraftTone(e.target.value)}
                  >
                    <option value="Formal Request">Formal Request (Polite appeal)</option>
                    <option value="Urgent Complaint">Urgent Complaint (Needs priority repair)</option>
                    <option value="Reminder Letter">Reminder Letter (Follow-up on request)</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="draftDetails">Grievance Raw Context (AI will formalize it)</label>
                  <textarea
                    id="draftDetails"
                    className="form-textarea"
                    rows={5}
                    placeholder="Provide description and details... e.g. Large open potholes on Sector 5 main crossing causing vehicles to break and creating accidents risks for two wheelers during water stagnation."
                    value={draftDetails}
                    onChange={(e) => setDraftDetails(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={draftLoading || !draftDetails.trim()}>
                  {draftLoading ? 'Formulating Legal Draft...' : 'Generate Official Letter'}
                </button>
              </form>
            </div>

            <div className={styles.ocrResultsArea}>
              {draftLoading ? (
                <div className={`${styles.ocrEmptyCard} glass-card`}>
                  <div className={styles.spinner}></div>
                  <h4>Formulating Letter...</h4>
                  <p>Analyzing context inputs and writing formal addressing blocks using Gemini AI in {draftLanguage}.</p>
                </div>
              ) : !draftResult ? (
                <div className={`${styles.ocrEmptyCard} glass-card`}>
                  <FileText size={40} className={styles.emptyIcon} />
                  <h4>Letter Draft Preview</h4>
                  <p>Complete the parameters on the left and tap the button to draft a professional citizen petition letter.</p>
                </div>
              ) : (
                <div className={`${styles.draftLetterCard} glass-card animate-fade-in-up`}>
                  <div className={styles.draftLetterHeader}>
                    <span>CITIZEN COMPLAINT FORMHEAD</span>
                    <span className={styles.letterheadBadge}>DRAFT PRINT READY</span>
                  </div>

                  <div className={styles.draftLetterBody}>
                    <pre className={styles.letterPre}>{draftResult}</pre>
                  </div>

                  <div className={styles.draftLetterActions}>
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        navigator.clipboard.writeText(draftResult);
                        alert('Copied letter content to clipboard!');
                      }}
                    >
                      Copy Draft
                    </button>
                    <button 
                      className="btn-success"
                      onClick={() => {
                        const blob = new Blob([draftResult], { type: 'text/plain;charset=utf-8' });
                        const link = document.createElement('a');
                        link.href = URL.createObjectURL(blob);
                        link.download = `smartbharat_grievance_${draftAuthority.replace(/\s+/g, '_')}.txt`;
                        link.click();
                      }}
                    >
                      Download TXT
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
