import fs from 'fs';
import path from 'path';

// Define DB path
const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'db.json');

export interface IssueUpdate {
  status: 'pending' | 'investigating' | 'in_progress' | 'resolved';
  note: string;
  timestamp: string;
}

export interface CivicIssue {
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
  upvotes: number;
  mapX?: number;
  mapY?: number;
}

const defaultIssues: CivicIssue[] = [
  {
    id: 'iss-001',
    title: 'Severe Water Leakage from Main Line',
    description: 'The main drinking water pipe has burst near Sector 5 market, wasting thousands of liters of clean water and causing minor flooding on the road.',
    category: 'Water Supply & Sewerage',
    urgency: 'high',
    location: 'Sector 5 Market Road, near Central Park, Delhi',
    reporterName: 'Rajesh Kumar',
    status: 'in_progress',
    createdAt: '2026-07-06T09:30:00.000Z',
    updates: [
      {
        status: 'pending',
        note: 'Complaint registered successfully.',
        timestamp: '2026-07-06T09:30:00.000Z'
      },
      {
        status: 'investigating',
        note: 'Assigned to Delhi Jal Board Junior Engineer.',
        timestamp: '2026-07-06T11:15:00.000Z'
      },
      {
        status: 'in_progress',
        note: 'Repair team has reached the site. Excavation in progress to replace the damaged pipeline segment.',
        timestamp: '2026-07-06T14:00:00.000Z'
      }
    ],
    aiAnalysis: 'Water line rupture. High severity due to potable water wastage and potential road subsidence/traffic disruption.',
    upvotes: 12,
    mapX: 35,
    mapY: 45
  },
  {
    id: 'iss-002',
    title: 'Deep Potholes Creating Accident Risk',
    description: 'There are three very deep potholes right after the main flyover exit, making it highly dangerous for two-wheelers, especially at night when streetlights are dim.',
    category: 'Roads & Footpaths',
    urgency: 'critical',
    location: 'Koramangala 100 Feet Road, near Sony World Junction, Bengaluru, Karnataka',
    reporterName: 'Ananya Sharma',
    status: 'investigating',
    createdAt: '2026-07-06T18:45:00.000Z',
    updates: [
      {
        status: 'pending',
        note: 'Complaint registered with geolocation data.',
        timestamp: '2026-07-06T18:45:00.000Z'
      },
      {
        status: 'investigating',
        note: 'Inspection scheduled by BBMP ward engineer to evaluate depth and arrange cold-mix asphalt.',
        timestamp: '2026-07-07T08:00:00.000Z'
      }
    ],
    aiAnalysis: 'Pothole on high-traffic exit. Critical urgency due to high speed exit traffic and risk to two-wheeler riders.',
    upvotes: 28,
    mapX: 65,
    mapY: 30
  },
  {
    id: 'iss-003',
    title: 'Streetlights Not Working for Over a Week',
    description: 'A stretch of 5 streetlights from House 102 to 125 is completely dark. This has raised safety concerns for women and senior citizens walking in the evening.',
    category: 'Electricity & Public Lighting',
    urgency: 'medium',
    location: 'Lane 4, Shastri Nagar, Jaipur, Rajasthan',
    reporterName: 'Amit Patel',
    status: 'resolved',
    createdAt: '2026-07-04T12:00:00.000Z',
    updates: [
      {
        status: 'pending',
        note: 'Complaint registered successfully.',
        timestamp: '2026-07-04T12:00:00.000Z'
      },
      {
        status: 'investigating',
        note: 'Complaint routed to local electricity board maintenance cell.',
        timestamp: '2026-07-05T09:00:00.000Z'
      },
      {
        status: 'in_progress',
        note: 'New LED bulbs and wiring inspection scheduled.',
        timestamp: '2026-07-05T15:30:00.000Z'
      },
      {
        status: 'resolved',
        note: 'Faulty underground cable replaced. All 5 LED streetlights are now fully functional. Photos uploaded for verification.',
        timestamp: '2026-07-06T16:20:00.000Z'
      }
    ],
    aiAnalysis: 'Public lighting outage. Medium urgency. Safety hazard for pedestrians in residential zone.',
    upvotes: 5,
    mapX: 50,
    mapY: 65
  }
];

export function getDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ issues: defaultIssues }, null, 2), 'utf-8');
    return { issues: defaultIssues };
  }

  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading mock DB, returning default:', error);
    return { issues: defaultIssues };
  }
}

export function saveDb(data: { issues: CivicIssue[] }) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}
