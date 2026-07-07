import { NextResponse } from 'next/server';
import { getDocumentChecklist, verifyDocumentOcr, draftOfficialLetter } from '@/utils/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === 'checklist') {
      const { serviceName } = body;
      if (!serviceName) {
        return NextResponse.json({ error: 'Service name is required' }, { status: 400 });
      }
      const checklist = await getDocumentChecklist(serviceName, null);
      return NextResponse.json(checklist);
    } 
    
    if (action === 'ocr') {
      const { documentType, documentText, serviceName, expectedUserName } = body;
      if (!documentType || !documentText || !serviceName || !expectedUserName) {
        return NextResponse.json(
          { error: 'Missing documentType, documentText, serviceName, or expectedUserName' }, 
          { status: 400 }
        );
      }
      const verificationResult = await verifyDocumentOcr(
        documentType,
        documentText,
        serviceName,
        expectedUserName,
        null
      );
      return NextResponse.json(verificationResult);
    }

    if (action === 'draft_letter') {
      const { authority, agency, category, details, language, tone } = body;
      if (!authority || !agency || !category || !details || !language || !tone) {
        return NextResponse.json(
          { error: 'Missing required parameters for drafting: authority, agency, category, details, language, tone' },
          { status: 400 }
        );
      }

      const letterText = await draftOfficialLetter(
        { authority, agency, category, details, language, tone },
        null
      );
      return NextResponse.json({ letter: letterText });
    }

    return NextResponse.json({ error: 'Invalid action. Must be checklist, ocr, or draft_letter' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in documents API route:', error);
    return NextResponse.json({ error: error.message || 'Failed to process document request' }, { status: 500 });
  }
}
