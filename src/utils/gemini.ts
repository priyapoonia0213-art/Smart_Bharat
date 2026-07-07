// Mock AI responses - No API key required
// All AI functions now use simulated responses for demonstration purposes

/**
 * AI Companion Chat Response (Mock)
 */
export async function getChatResponse(
  messages: { role: 'user' | 'model'; parts: { text: string }[] }[],
  clientKey?: string | null,
  language: string = 'English'
): Promise<string> {
  const userMessage = messages[messages.length - 1]?.parts[0]?.text?.toLowerCase() || '';
  
  // Simulate AI responses based on keywords
  if (userMessage.includes('aadhaar')) {
    return `**Aadhaar Card Services**

For Aadhaar-related services, you can:

• **Update/Correction**: Visit [uidai.gov.in](https://uidai.gov.in) or your nearest Aadhaar Seva Kendra
• **Download e-Aadhaar**: Use the mAadhaar app or visit the official portal
• **Link with Mobile**: Dial 14546 from your registered mobile number

**Required Documents:**
- Aadhaar number
- Registered mobile number
- Proof of identity (for corrections)

*Note: This is a simulated response. For actual services, please visit the official UIDAI portal.*`;
  }
  
  if (userMessage.includes('passport')) {
    return `**Passport Application Guide**

To apply for a fresh passport in India:

**Step-by-Step Process:**
1. Register on [passportindia.gov.in](https://passportindia.gov.in)
2. Fill the online application form
3. Schedule an appointment at PSK
4. Visit PSK with original documents

**Required Documents:**
- Aadhaar Card (mandatory)
- Proof of address (Voter ID, Utility bills)
- Proof of date of birth (Birth certificate, School certificate)
- Passport-size photographs

**Processing Time:** Normal - 30-45 days, Tatkal - 1-3 days

*This is a simulated response. Please visit the official Passport Seva portal for accurate information.*`;
  }
  
  if (userMessage.includes('pan')) {
    return `**PAN Card Application**

To apply for a new PAN card:

**Online Application:**
1. Visit [nsdl.co.in](https://nsdl.co.in) or [utiitsl.com](https://utiitsl.com)
2. Fill Form 49A online
3. Upload documents (Aadhaar, proof of address, photo)
4. Pay fee (₹106 for physical card, ₹66 for e-PAN)
5. Submit and track application

**Required Documents:**
- Aadhaar Card (mandatory)
- Proof of identity
- Passport-size photograph
- Proof of address

**Processing Time:** 7-15 working days

*This is a simulated response. Visit NSDL/UTIITSL for official procedures.*`;
  }
  
  if (userMessage.includes('scheme') || userMessage.includes('yojana')) {
    return `**Popular Government Schemes**

Here are some key government welfare schemes:

**Central Schemes:**
• **PM-Kisan**: ₹6,000 annual income support for farmers
• **PM-AWAS Yojana**: Housing for urban and rural poor
• **Ayushman Bharat**: Health coverage up to ₹5 lakh
• **PM Jan Dhan Yojana**: Banking access for all

**How to Apply:**
Visit the respective official portals or your nearest Common Service Center (CSC).

*Use the Schemes Recommender tool on this platform for personalized recommendations based on your profile.*`;
  }
  
  if (userMessage.includes('complaint') || userMessage.includes('grievance')) {
    return `**Filing Civic Complaints**

To report public issues in your area:

**Through Smart Bharat:**
1. Use the "Report Issue" feature
2. Provide details of the problem
3. Our system will automatically categorize and route to the concerned department

**Alternative Channels:**
• **CPGRAMS**: [pgportal.gov.in](https://pgportal.gov.in) for central grievances
• **State Portals**: Each state has its own grievance redressal system
• **Municipal Helplines**: Call your city's civic helpline number

**Tips for Effective Complaints:**
- Be specific about location
- Include photos if possible
- Follow up regularly
- Keep your complaint reference number

*This is a simulated response. Use our Report Issue tool for automated complaint filing.*`;
  }
  
  // Default response
  return `**Welcome to Smart Bharat AI Companion!**

I can help you with:

• **Government Services** - Passport, Aadhaar, PAN, Voter ID, Driving License
• **Welfare Schemes** - Information about central and state government schemes
• **Civic Complaints** - How to file and track public grievances
• **Document Requirements** - Checklists for various government applications

**Ask me about:**
- "How to apply for passport?"
- "What documents are needed for Aadhaar correction?"
- "Tell me about PM-Kisan scheme"
- "How to file a complaint about potholes?"

*Note: I'm currently running in demonstration mode with simulated responses. For official procedures, always verify with government portals.*`;
}

/**
 * Civic Issue Categorizer and Urgency Detector (Mock)
 */
export interface IssueAiAnalysis {
  category: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  summary: string;
  actionRequired: string;
}

export async function analyzeCivicIssue(
  title: string,
  description: string,
  clientKey?: string | null
): Promise<IssueAiAnalysis> {
  const combinedText = (title + ' ' + description).toLowerCase();
  
  // Mock categorization based on keywords
  let category = 'Others';
  let urgency: 'low' | 'medium' | 'high' | 'critical' = 'medium';
  
  if (combinedText.includes('road') || combinedText.includes('pothole') || combinedText.includes('footpath')) {
    category = 'Roads & Footpaths';
    urgency = combinedText.includes('accident') || combinedText.includes('danger') ? 'critical' : 'high';
  } else if (combinedText.includes('water') || combinedText.includes('leak') || combinedText.includes('sewer')) {
    category = 'Water Supply & Sewerage';
    urgency = combinedText.includes('burst') || combinedText.includes('flood') ? 'high' : 'medium';
  } else if (combinedText.includes('garbage') || combinedText.includes('waste') || combinedText.includes('sanitation')) {
    category = 'Sanitation & Solid Waste (Garbage)';
    urgency = 'medium';
  } else if (combinedText.includes('light') || combinedText.includes('electricity') || combinedText.includes('power')) {
    category = 'Electricity & Public Lighting';
    urgency = combinedText.includes('live wire') || combinedText.includes('shock') ? 'critical' : 'medium';
  } else if (combinedText.includes('traffic') || combinedText.includes('transport')) {
    category = 'Traffic & Public Transport';
    urgency = 'medium';
  }
  
  const summary = `${title}. Reported issue requires attention from ${category} department.`;
  const actionRequired = 'Inspect the location and assess the situation. Assign appropriate maintenance crew based on urgency level.';
  
  return {
    category,
    urgency,
    summary,
    actionRequired
  };
}

/**
 * Scheme Finder & Profile Recommender (Mock)
 */
export interface SchemeRecommendation {
  name: string;
  description: string;
  benefits: string[];
  eligibilityRationale: string;
  requiredDocuments: string[];
  officialPortal: string;
}

export interface SchemeRecommendationsResponse {
  recommendations: SchemeRecommendation[];
  generalAdvice: string;
}

export async function recommendSchemes(
  profile: {
    age: number;
    state: string;
    annualIncome: number;
    occupation: string;
    category: string;
    specialStatus?: string;
  },
  clientKey?: string | null
): Promise<SchemeRecommendationsResponse> {
  const recommendations: SchemeRecommendation[] = [];
  
  // Mock scheme recommendations based on profile
  if (profile.occupation.toLowerCase().includes('farmer') || profile.annualIncome < 300000) {
    recommendations.push({
      name: 'PM-Kisan Samman Nidhi',
      description: 'Income support of ₹6,000 per year to farmer families',
      benefits: ['₹6,000 annual income support in three installments', 'Direct benefit transfer to bank accounts'],
      eligibilityRationale: `Based on your occupation as ${profile.occupation} and annual income of ₹${profile.annualIncome}, you qualify for this farmer welfare scheme.`,
      requiredDocuments: ['Aadhaar Card', 'Land records', 'Bank account passbook', 'Mobile number linked to Aadhaar'],
      officialPortal: 'https://pmkisan.gov.in'
    });
  }
  
  if (profile.annualIncome < 500000) {
    recommendations.push({
      name: 'PM Jan Dhan Yojana',
      description: 'Financial inclusion program providing access to banking services',
      benefits: ['Zero balance bank account', 'Accidental insurance cover of ₹2 lakh', 'Overdraft facility up to ₹10,000'],
      eligibilityRationale: `Your annual income of ₹${profile.annualIncome} makes you eligible for this financial inclusion scheme.`,
      requiredDocuments: ['Aadhaar Card', 'PAN Card', 'Passport-size photograph'],
      officialPortal: 'https://pmjdy.gov.in'
    });
  }
  
  if (profile.age >= 60) {
    recommendations.push({
      name: 'Pradhan Mantri Vaya Vandana Yojana',
      description: 'Pension scheme for senior citizens providing regular pension income',
      benefits: ['Guaranteed pension at 8% per annum', 'Pension payable monthly, quarterly, or yearly'],
      eligibilityRationale: `Your age of ${profile.age} years qualifies you for this senior citizen pension scheme.`,
      requiredDocuments: ['Aadhaar Card', 'Birth certificate', 'Bank account details'],
      officialPortal: 'https://licindia.in'
    });
  }
  
  if (profile.category === 'SC' || profile.category === 'ST' || profile.category === 'OBC') {
    recommendations.push({
      name: 'Post Matric Scholarship for SC/ST/OBC',
      description: 'Scholarship scheme for students belonging to SC/ST/OBC communities',
      benefits: ['Full reimbursement of course fees', 'Monthly maintenance allowance', 'Book grant'],
      eligibilityRationale: `Based on your category (${profile.category}), you are eligible for this scholarship scheme.`,
      requiredDocuments: ['Caste certificate', 'Income certificate', 'Aadhaar Card', 'Mark sheets', 'Bank account'],
      officialPortal: 'https://scholarships.gov.in'
    });
  }
  
  if (profile.specialStatus === 'Woman' || profile.specialStatus === 'Differently-Abled') {
    recommendations.push({
      name: 'Stand-Up India Scheme',
      description: 'Loan scheme for SC/ST and women entrepreneurs',
      benefits: ['Loans between ₹10 lakh to ₹1 crore', 'For greenfield enterprises in manufacturing/services/trading'],
      eligibilityRationale: `Your special status (${profile.specialStatus}) makes you eligible for this entrepreneurship scheme.`,
      requiredDocuments: ['Aadhaar Card', 'PAN Card', 'Business plan', 'Caste certificate (if applicable)'],
      officialPortal: 'https://standupmitra.gov.in'
    });
  }
  
  // Add a general scheme if none matched
  if (recommendations.length === 0) {
    recommendations.push({
      name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana',
      description: 'Health insurance scheme providing coverage of ₹5 lakh per family per year',
      benefits: ['Health coverage up to ₹5 lakh', 'Cashless treatment at empaneled hospitals', 'Pre and post-hospitalization expenses'],
      eligibilityRationale: 'This scheme is available to all families based on socio-economic criteria. Check your eligibility on the official portal.',
      requiredDocuments: ['Aadhaar Card', 'Ration card', 'Income certificate'],
      officialPortal: 'https://pmjay.gov.in'
    });
  }
  
  return {
    recommendations,
    generalAdvice: 'Visit the official portals mentioned for each scheme to verify eligibility and apply. Ensure all documents are ready before application. For state-specific schemes, check your state government portal.'
  };
}

/**
 * Document Checklist Advisor (Mock)
 */
export interface DocumentChecklistResponse {
  serviceName: string;
  checklist: {
    documentName: string;
    purpose: string;
    commonRejectionReasons: string[];
    isMandatory: boolean;
  }[];
  stepByStepProcess: string[];
  tipsForApproval: string[];
}

export async function getDocumentChecklist(
  serviceName: string,
  clientKey?: string | null
): Promise<DocumentChecklistResponse> {
  const serviceLower = serviceName.toLowerCase();
  
  // Mock document checklists based on service type
  if (serviceLower.includes('passport')) {
    return {
      serviceName: 'Passport Application',
      checklist: [
        {
          documentName: 'Aadhaar Card',
          purpose: 'Proof of Identity and Address',
          commonRejectionReasons: ['Name mismatch with other documents', 'Expired Aadhaar', 'Blurred photocopy'],
          isMandatory: true
        },
        {
          documentName: 'Passport-size photographs',
          purpose: 'Identity verification',
          commonRejectionReasons: ['Not meeting specifications (4.5cm x 3.5cm)', 'White background not used', 'Face not clearly visible'],
          isMandatory: true
        },
        {
          documentName: 'Proof of Address',
          purpose: 'Address verification',
          commonRejectionReasons: ['Document older than 1 year', 'Name mismatch', 'Not in applicant name'],
          isMandatory: true
        },
        {
          documentName: 'Birth Certificate',
          purpose: 'Date of Birth proof',
          commonRejectionReasons: ['Not issued by municipal authority', 'Name mismatch', 'Damaged document'],
          isMandatory: true
        },
        {
          documentName: 'PAN Card',
          purpose: 'Additional identity proof',
          commonRejectionReasons: ['PAN not linked to Aadhaar', 'Name mismatch'],
          isMandatory: false
        }
      ],
      stepByStepProcess: [
        'Register on passportindia.gov.in and create account',
        'Fill the online application form with accurate details',
        'Upload scanned copies of required documents',
        'Pay the application fee online',
        'Schedule appointment at nearest Passport Seva Kendra',
        'Visit PSK on scheduled date with original documents',
        'Complete biometric verification and photo capture',
        'Track application status online'
      ],
      tipsForApproval: [
        'Ensure all documents are self-attested',
        'Use recent passport-size photographs with white background',
        'Fill address exactly as per proof documents',
        'Carry original documents to PSK for verification',
        'Apply well in advance if you need passport urgently (consider Tatkal)'
      ]
    };
  }
  
  if (serviceLower.includes('aadhaar')) {
    return {
      serviceName: 'Aadhaar Card Services',
      checklist: [
        {
          documentName: 'Aadhaar Card',
          purpose: 'Existing Aadhaar for updates',
          commonRejectionReasons: ['Aadhaar number incorrect', 'Name mismatch'],
          isMandatory: true
        },
        {
          documentName: 'Proof of Identity',
          purpose: 'Identity verification for updates',
          commonRejectionReasons: ['Document not accepted by UIDAI', 'Expired document'],
          isMandatory: true
        },
        {
          documentName: 'Proof of Address',
          purpose: 'Address verification for updates',
          commonRejectionReasons: ['Address not matching current residence', 'Document older than 3 months'],
          isMandatory: true
        },
        {
          documentName: 'Birth Certificate',
          purpose: 'Date of birth update',
          commonRejectionReasons: ['Not issued by competent authority', 'Name mismatch'],
          isMandatory: false
        }
      ],
      stepByStepProcess: [
        'Visit uidai.gov.in or nearest Aadhaar Seva Kendra',
        'Fill the update/correction form online or offline',
        'Upload supporting documents',
        'Book appointment at Aadhaar center',
        'Visit center with original documents',
        'Provide biometric verification',
        'Receive acknowledgment with URN',
        'Track update status using URN'
      ],
      tipsForApproval: [
        'Carry original documents to Aadhaar center',
        'Ensure mobile number is registered with Aadhaar',
        'Provide correct Aadhaar number in application',
        'Download updated e-Aadhaar after approval'
      ]
    };
  }
  
  if (serviceLower.includes('driving license') || serviceLower.includes('dl')) {
    return {
      serviceName: 'Driving License Application',
      checklist: [
        {
          documentName: 'Aadhaar Card',
          purpose: 'Proof of Identity and Address',
          commonRejectionReasons: ['Name mismatch', 'Expired document'],
          isMandatory: true
        },
        {
          documentName: 'Passport-size photographs',
          purpose: 'License photo',
          commonRejectionReasons: ['Not meeting specifications', 'Background not white/light blue'],
          isMandatory: true
        },
        {
          documentName: 'Proof of Address',
          purpose: 'Address verification',
          commonRejectionReasons: ['Document older than 6 months', 'Name mismatch'],
          isMandatory: true
        },
        {
          documentName: 'Learner License',
          purpose: 'For permanent license application',
          commonRejectionReasons: ['Learner license expired', 'Not from same RTO'],
          isMandatory: true
        },
        {
          documentName: 'Educational Certificate',
          purpose: 'Age proof',
          commonRejectionReasons: ['Not showing date of birth', 'Not attested'],
          isMandatory: false
        }
      ],
      stepByStepProcess: [
        'Apply for Learner License at local RTO or online',
        'Pass written test about traffic rules',
        'Receive Learner License (valid for 6 months)',
        'Practice driving with Learner License',
        'Apply for Permanent License after 30 days',
        'Pass driving test at RTO',
        'Receive Permanent Driving License'
      ],
      tipsForApproval: [
        'Learn traffic rules thoroughly before written test',
        'Practice driving in empty areas before road test',
        'Carry all original documents to RTO',
        'Ensure vehicle is in good condition for driving test',
        'Apply for permanent license before learner license expires'
      ]
    };
  }
  
  // Default generic checklist
  return {
    serviceName: serviceName,
    checklist: [
      {
        documentName: 'Aadhaar Card',
        purpose: 'Proof of Identity and Address',
        commonRejectionReasons: ['Name mismatch', 'Expired document', 'Blurred copy'],
        isMandatory: true
      },
      {
        documentName: 'PAN Card',
        purpose: 'Proof of Identity',
        commonRejectionReasons: ['PAN not linked to Aadhaar', 'Name mismatch'],
        isMandatory: false
      },
      {
        documentName: 'Passport-size photographs',
        purpose: 'Identity verification',
        commonRejectionReasons: ['Not meeting specifications', 'Background not white'],
        isMandatory: true
      },
      {
        documentName: 'Proof of Address',
        purpose: 'Address verification',
        commonRejectionReasons: ['Document older than 1 year', 'Name mismatch'],
        isMandatory: true
      }
    ],
    stepByStepProcess: [
      'Visit the official government portal for this service',
      'Register or login to your account',
      'Fill the application form with accurate details',
      'Upload required documents in specified format',
      'Pay the applicable fees online',
      'Submit application and note reference number',
      'Track application status online',
      'Collect or download the final document'
    ],
    tipsForApproval: [
      'Ensure all documents are scanned clearly',
      'Fill all details accurately to avoid rejection',
      'Use the same name across all documents',
      'Keep your mobile number registered for updates',
      'Apply well before the deadline if applicable'
    ]
  };
}

/**
 * Mock OCR Verification Simulator
 */
export interface OcrVerificationResult {
  isValid: boolean;
  confidenceScore: number;
  extractedDetails: Record<string, string>;
  issuesFound: string[];
  recommendation: string;
}

export async function verifyDocumentOcr(
  documentType: string,
  documentText: string,
  serviceName: string,
  expectedUserName: string,
  clientKey?: string | null
): Promise<OcrVerificationResult> {
  const textLower = documentText.toLowerCase();
  const nameLower = expectedUserName.toLowerCase();
  
  // Extract details from document text
  const extractedDetails: Record<string, string> = {};
  
  // Try to find document number
  const aadhaarMatch = documentText.match(/(\d{4}\s\d{4}\s\d{4})/);
  const panMatch = documentText.match(/PAN:\s*([A-Z0-9]+)/i);
  
  if (aadhaarMatch) {
    extractedDetails['Document Number'] = aadhaarMatch[0];
  } else if (panMatch) {
    extractedDetails['Document Number'] = panMatch[1];
  } else {
    extractedDetails['Document Number'] = 'Not Found';
  }
  
  // Try to find name
  const nameMatch = documentText.match(/(?:To:|Name:)\s*([A-Za-z\s]+)/i);
  extractedDetails['Name Found'] = nameMatch ? nameMatch[1].trim() : 'Not Found';
  
  extractedDetails['Expiry/Issue Date'] = textLower.includes('year of birth') ? 'Found (DOB)' : 'Not Found';
  
  // Check name match
  const foundName = extractedDetails['Name Found'].toLowerCase();
  const nameMatchScore = foundName.includes(nameLower.split(' ')[0]) || nameLower.includes(foundName.split(' ')[0]);
  
  const issuesFound: string[] = [];
  let isValid = true;
  let confidenceScore = 85;
  
  if (!nameMatchScore) {
    issuesFound.push('Name mismatch detected between application and document');
    confidenceScore -= 20;
    isValid = false;
  }
  
  if (!aadhaarMatch && !panMatch) {
    issuesFound.push('Document number not found in extracted text');
    confidenceScore -= 15;
  }
  
  if (documentText.length < 50) {
    issuesFound.push('Document text appears incomplete or too short');
    confidenceScore -= 25;
    isValid = false;
  }
  
  // Check document type mismatch
  if (documentType.toLowerCase().includes('aadhaar') && panMatch) {
    issuesFound.push('Document type mismatch: PAN card submitted as Aadhaar');
    confidenceScore -= 30;
    isValid = false;
  }
  
  const recommendation = isValid 
    ? 'Document verified successfully. Ready for officer inspection.'
    : 'Document has discrepancies. Please review the issues and resubmit with correct document.';
  
  return {
    isValid,
    confidenceScore: Math.max(0, confidenceScore),
    extractedDetails,
    issuesFound,
    recommendation
  };
}

/**
 * AI-Powered Official Letter Drafter (Mock)
 */
export async function draftOfficialLetter(
  params: {
    authority: string;
    agency: string;
    category: string;
    details: string;
    language: string;
    tone: string;
  },
  clientKey?: string | null
): Promise<string> {
  const { authority, agency, category, details, language, tone } = params;
  
  // Mock letter template
  const letter = `
[Your Name]
[Your Address]
[City, State - Pin Code]
[Email Address]
[Contact Number]

Date: [Date]

To,
The ${authority},
${agency},
[City, State]

**Subject: ${tone.toUpperCase()} - ${category} Issue**

Dear Sir/Madam,

I am writing to bring to your attention a serious issue regarding ${category.toLowerCase()} in our area.

**Problem Description:**
${details}

**Impact on Citizens:**
This issue is causing significant inconvenience to the residents and poses potential safety hazards. The situation has persisted for an unreasonable time and requires immediate attention.

**Request for Action:**
I request you to:
1. Inspect the location at the earliest
2. Take necessary measures to resolve the issue
3. Provide a timeline for completion
4. Inform the residents about the action taken

I hope you will treat this matter with the urgency it deserves and take appropriate action promptly.

Thank you for your attention to this matter.

Yours faithfully,

[Your Name]
[Contact Number]
[Email Address]

---
**Copy To:**
- [Local Ward Office]
- [Resident Welfare Association]
`;

  return letter.trim();
}
