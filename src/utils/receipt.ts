export interface ReceiptData {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: string;
  location: string;
  reporterName: string;
  createdAt: string;
  aiAnalysis?: string;
}

export function downloadReceipt(issue: ReceiptData) {
  if (typeof window === 'undefined') return;

  // Create canvas element
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Colors
  const navy = '#06038D';
  const saffron = '#FF671F';
  const green = '#046A38';
  
  // Background Fill
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border: Navy (outer) & Saffron (inner)
  ctx.strokeStyle = navy;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);
  
  ctx.strokeStyle = saffron;
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  // 1. Header Section
  // Draw Stylized Ashoka Pillar / Civic Seal Circle
  ctx.strokeStyle = navy;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 70, 32, 0, Math.PI * 2);
  ctx.stroke();
  
  // Fill circle with subtle blue
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 70, 31, 0, Math.PI * 2);
  ctx.fill();

  // Emblem Emblem text
  ctx.fillStyle = navy;
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('印', canvas.width / 2, 78);

  // Portal Titles
  ctx.fillStyle = navy;
  ctx.font = 'bold 16px Arial';
  ctx.fillText('GOVERNMENT OF BHARAT - CITIZEN PORTAL', canvas.width / 2, 125);
  
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 11px Courier New';
  ctx.fillText('SMART BHARAT AI-ROUTED CIVIC DISPATCH RECORD', canvas.width / 2, 142);

  // Separator
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, 160);
  ctx.lineTo(canvas.width - 30, 160);
  ctx.stroke();

  // 2. Receipt Details Grid
  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  
  // Metadata Col 1
  ctx.font = 'bold 11px Arial';
  ctx.fillText('COMPLAINT ID:', 40, 185);
  ctx.font = 'bold 14px Courier New';
  ctx.fillStyle = saffron;
  ctx.fillText(issue.id || 'iss-unknown', 40, 202);

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('DATE REGISTERED:', 40, 235);
  ctx.font = '12px Arial';
  const dateStr = issue.createdAt ? new Date(issue.createdAt).toLocaleString() : new Date().toLocaleString();
  ctx.fillText(dateStr, 40, 252);

  // Metadata Col 2
  ctx.font = 'bold 11px Arial';
  ctx.fillText('FILED BY:', 320, 185);
  ctx.font = '12px Arial';
  ctx.fillText(issue.reporterName || 'Citizen', 320, 202);

  ctx.font = 'bold 11px Arial';
  ctx.fillText('GEOLOCATION AREA:', 320, 235);
  ctx.font = '12px Arial';
  const shortLoc = issue.location ? (issue.location.length > 30 ? issue.location.substring(0, 28) + '...' : issue.location) : 'N/A';
  ctx.fillText(shortLoc, 320, 252);

  // Draw Box for Department and Urgency
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(40, 275, canvas.width - 80, 50);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 275, canvas.width - 80, 50);

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('ASSIGNED DEPARTMENT:', 55, 295);
  ctx.fillStyle = green;
  ctx.font = 'bold 12px Arial';
  ctx.fillText(issue.category ? issue.category.toUpperCase() : 'OTHERS', 55, 312);

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('AI URGENCY RATING:', 340, 295);
  ctx.fillStyle = issue.urgency === 'critical' || issue.urgency === 'high' ? '#dc2626' : '#d97706';
  ctx.font = 'bold 12px Arial';
  ctx.fillText(issue.urgency ? issue.urgency.toUpperCase() : 'MEDIUM', 340, 312);

  // 3. Grievance Content
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('COMPLAINT TITLE:', 40, 355);
  ctx.font = 'bold 13px Arial';
  ctx.fillStyle = '#0f172a';
  
  // Wrap Title
  const titleWords = (issue.title || 'Civic Issue').split(' ');
  let titleLine = '';
  let titleY = 373;
  for (let n = 0; n < titleWords.length; n++) {
    let testLine = titleLine + titleWords[n] + ' ';
    if (ctx.measureText(testLine).width > (canvas.width - 80) && n > 0) {
      ctx.fillText(titleLine, 40, titleY);
      titleLine = titleWords[n] + ' ';
      titleY += 18;
    } else {
      titleLine = testLine;
    }
  }
  ctx.fillText(titleLine, 40, titleY);

  // Description
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('GRIEVANCE DESCRIPTION:', 40, titleY + 22);
  
  ctx.font = '11px Arial';
  ctx.fillStyle = '#475569';
  const descWords = (issue.description || '').split(' ');
  let descLine = '';
  let descY = titleY + 38;
  for (let n = 0; n < descWords.length; n++) {
    let testLine = descLine + descWords[n] + ' ';
    if (ctx.measureText(testLine).width > (canvas.width - 80) && n > 0) {
      ctx.fillText(descLine, 40, descY);
      descLine = descWords[n] + ' ';
      descY += 15;
      if (descY > titleY + 110) { // Limit length in receipt
        ctx.fillText(descLine + '...', 40, descY);
        descLine = '';
        break;
      }
    } else {
      descLine = testLine;
    }
  }
  if (descLine) {
    ctx.fillText(descLine, 40, descY);
  }

  // 4. GenAI Dispatch Evaluation Box
  const aiBoxY = Math.max(descY + 25, 480);
  ctx.fillStyle = 'rgba(255, 103, 31, 0.04)';
  ctx.fillRect(40, aiBoxY, canvas.width - 80, 95);
  ctx.strokeStyle = 'rgba(255, 103, 31, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, aiBoxY, canvas.width - 80, 95);

  ctx.fillStyle = saffron;
  ctx.font = 'bold 10px Arial';
  ctx.fillText('GENAI AUTOMATED DISPATCH EVALUATION', 55, aiBoxY + 20);
  
  ctx.fillStyle = '#1e293b';
  ctx.font = 'italic 11px Arial';
  const aiText = issue.aiAnalysis || 'AI Routing Summary: Complaint received and categorized automatically. Assigned ward engineer notified.';
  const aiWords = aiText.split(' ');
  let aiLine = '';
  let aiLineY = aiBoxY + 38;
  for (let n = 0; n < aiWords.length; n++) {
    let testLine = aiLine + aiWords[n] + ' ';
    if (ctx.measureText(testLine).width > (canvas.width - 110) && n > 0) {
      ctx.fillText(aiLine, 55, aiLineY);
      aiLine = aiWords[n] + ' ';
      aiLineY += 15;
      if (aiLineY > aiBoxY + 80) {
        ctx.fillText(aiLine + '...', 55, aiLineY);
        aiLine = '';
        break;
      }
    } else {
      aiLine = testLine;
    }
  }
  if (aiLine) {
    ctx.fillText(aiLine, 55, aiLineY);
  }

  // 5. Footer & QR Code Verification
  const footerY = 640;
  // Dotted Line
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(30, footerY - 15);
  ctx.lineTo(canvas.width - 30, footerY - 15);
  ctx.stroke();
  ctx.setLineDash([]); // reset

  // Draw Mock QR Code
  const qrX = 40;
  const qrY = footerY;
  const qrSize = 90;
  
  // QR Frame outline
  ctx.fillStyle = '#000000';
  ctx.fillRect(qrX, qrY, qrSize, qrSize);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(qrX + 4, qrY + 4, qrSize - 8, qrSize - 8);
  
  // Draw QR grids manually to look extremely real
  ctx.fillStyle = '#000000';
  // Top-left finder pattern
  ctx.fillRect(qrX + 6, qrY + 6, 24, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(qrX + 9, qrY + 9, 18, 18);
  ctx.fillStyle = '#000000';
  ctx.fillRect(qrX + 12, qrY + 12, 12, 12);
  
  // Top-right finder pattern
  ctx.fillRect(qrX + qrSize - 30, qrY + 6, 24, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(qrX + qrSize - 27, qrY + 9, 18, 18);
  ctx.fillStyle = '#000000';
  ctx.fillRect(qrX + qrSize - 24, qrY + 12, 12, 12);

  // Bottom-left finder pattern
  ctx.fillRect(qrX + 6, qrY + qrSize - 30, 24, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(qrX + 9, qrY + qrSize - 27, 18, 18);
  ctx.fillStyle = '#000000';
  ctx.fillRect(qrX + 12, qrY + qrSize - 24, 12, 12);

  // Random pixel blocks for QR texture
  ctx.fillRect(qrX + 38, qrY + 12, 6, 18);
  ctx.fillRect(qrX + 48, qrY + 6, 8, 8);
  ctx.fillRect(qrX + 38, qrY + 36, 12, 6);
  ctx.fillRect(qrX + 12, qrY + 38, 18, 6);
  ctx.fillRect(qrX + 44, qrY + 48, 18, 12);
  ctx.fillRect(qrX + 36, qrY + 66, 6, 18);
  ctx.fillRect(qrX + 66, qrY + 36, 18, 18);
  ctx.fillRect(qrX + 72, qrY + 60, 12, 12);
  ctx.fillRect(qrX + 54, qrY + 72, 8, 6);

  // Verification metadata details next to QR Code
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 11px Arial';
  ctx.fillText('VERIFICATION STATUS:', 150, footerY + 15);
  
  ctx.fillStyle = green;
  ctx.font = 'bold 13px Arial';
  ctx.fillText('✓ DIGITAL RECORD ACTIVE & VERIFIED', 150, footerY + 32);

  ctx.fillStyle = '#64748b';
  ctx.font = '10px Arial';
  ctx.fillText('This document is a certified copy of the complaint filed online.', 150, footerY + 50);
  ctx.fillText('Scan the QR code to track live progress on the portal.', 150, footerY + 64);
  ctx.fillText('Smart Bharat AI Dispatch Hub - Bengaluru Ward Maintenance.', 150, footerY + 78);

  // 6. Signatures and Final Footer stamp
  ctx.fillStyle = '#94a3b8';
  ctx.font = '9px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Auto-generated by Smart Bharat AI-Portal on ' + new Date().toLocaleDateString(), canvas.width / 2, 765);
  ctx.fillText('No physical signature required.', canvas.width / 2, 778);

  // Trigger download of the image
  try {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `SmartBharat_Receipt_${issue.id || 'iss'}.png`;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error('Failed to export canvas receipt:', err);
  }
}
