import { NextResponse } from 'next/server';
import { getDb, saveDb, CivicIssue, IssueUpdate } from '@/utils/db';
import { analyzeCivicIssue } from '@/utils/gemini';

export async function GET() {
  try {
    const db = getDb();
    // Sort issues by newest first
    const sortedIssues = [...db.issues].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json(sortedIssues);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch issues' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, location, reporterName, imageUrl } = body;

    if (!title || !description || !location || !reporterName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Run AI analysis
    let category = 'Others';
    let urgency: 'low' | 'medium' | 'high' | 'critical' = 'medium';
    let aiSummary = 'No automated analysis available.';
    let actionRequired = 'Inspect issue location and details.';

    try {
      const aiAnalysis = await analyzeCivicIssue(title, description, null);
      category = aiAnalysis.category;
      urgency = aiAnalysis.urgency;
      aiSummary = aiAnalysis.summary;
      actionRequired = aiAnalysis.actionRequired;
    } catch (aiError) {
      console.error('AI Analysis failed during issue submission, using defaults:', aiError);
    }

    const db = getDb();
    
    // Generate simple incremental ID
    const nextIdNum = db.issues.length + 1;
    const id = `iss-${String(nextIdNum).padStart(3, '0')}`;

    const timestamp = new Date().toISOString();
    const initialUpdate: IssueUpdate = {
      status: 'pending',
      note: 'Complaint registered. AI automated routing completed.',
      timestamp
    };

    const newIssue: CivicIssue = {
      id,
      title,
      description,
      category,
      urgency,
      location,
      imageUrl: imageUrl || undefined,
      reporterName,
      status: 'pending',
      createdAt: timestamp,
      updates: [initialUpdate],
      aiAnalysis: `AI Summary: ${aiSummary} | Action: ${actionRequired}`,
      upvotes: 1,
      mapX: Math.floor(Math.random() * 70) + 15,
      mapY: Math.floor(Math.random() * 60) + 20
    };

    db.issues.push(newIssue);
    saveDb(db);

    return NextResponse.json(newIssue, { status: 201 });
  } catch (error: any) {
    console.error('Error creating issue:', error);
    return NextResponse.json({ error: error.message || 'Failed to create issue' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, note, action } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    const db = getDb();
    const issueIndex = db.issues.findIndex((i: CivicIssue) => i.id === id);

    if (issueIndex === -1) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 });
    }

    // Handle upvote action
    if (action === 'upvote') {
      db.issues[issueIndex].upvotes = (db.issues[issueIndex].upvotes || 0) + 1;
      saveDb(db);
      return NextResponse.json(db.issues[issueIndex]);
    }

    // Handle standard status update
    if (!status || !note) {
      return NextResponse.json({ error: 'Missing status or note' }, { status: 400 });
    }

    const timestamp = new Date().toISOString();
    const statusUpdate: IssueUpdate = {
      status,
      note,
      timestamp
    };

    db.issues[issueIndex].status = status;
    db.issues[issueIndex].updates.push(statusUpdate);
    saveDb(db);

    return NextResponse.json(db.issues[issueIndex]);
  } catch (error: any) {
    console.error('Error updating issue:', error);
    return NextResponse.json({ error: error.message || 'Failed to update issue' }, { status: 500 });
  }
}
