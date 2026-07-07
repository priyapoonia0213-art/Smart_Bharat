import React from 'react';

export function FormattedMarkdown({ text }: { text: string }) {
  if (!text) return null;

  // Split by double newlines for paragraphs/blocks
  const paragraphs = text.split(/\n\n+/);

  return (
    <div className="markdown-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {paragraphs.map((para, pIdx) => {
        const trimmed = para.trim();
        if (!trimmed) return null;

        // Check if list block
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.match(/^\d+\.\s/)) {
          const lines = trimmed.split('\n');
          const isOrdered = !!trimmed.match(/^\d+\.\s/);
          
          const items = lines.map((line, lIdx) => {
            // Remove markdown bullets or numbers
            const itemText = line.replace(/^([\*\-]\s+|\d+\.\s+)/, '');
            return (
              <li key={lIdx} style={{ marginBottom: '6px', lineHeight: '1.6' }}>
                {renderTextWithFormatting(itemText)}
              </li>
            );
          });

          const listStyle = { paddingLeft: '20px', margin: '8px 0' };
          return isOrdered ? (
            <ol key={pIdx} style={listStyle}>{items}</ol>
          ) : (
            <ul key={pIdx} style={listStyle}>{items}</ul>
          );
        }

        // Check if header
        if (trimmed.startsWith('#')) {
          const match = trimmed.match(/^(#{1,6})\s+(.*)$/);
          if (match) {
            const level = match[1].length;
            const headingText = match[2];
            const Tag = `h${level}` as any;
            
            // Custom font sizes based on header level
            const fontSize = level === 1 ? '1.8rem' : level === 2 ? '1.5rem' : level === 3 ? '1.25rem' : '1.1rem';
            
            return (
              <Tag key={pIdx} style={{ fontSize, fontWeight: '700', marginTop: '14px', marginBottom: '8px', color: 'var(--text-primary)' }}>
                {renderTextWithFormatting(headingText)}
              </Tag>
            );
          }
        }

        // Default: Paragraph
        const lines = trimmed.split('\n');
        return (
          <p key={pIdx} style={{ lineHeight: '1.6', marginBottom: '6px' }}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {renderTextWithFormatting(line)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

// Function to handle inline elements like bold, links, code
function renderTextWithFormatting(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let currentIndex = 0;

  // Match: **bold**, `code`, or [text](url)
  const regex = /(\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  
  let match;
  while ((match = regex.exec(text)) !== null) {
    const matchIndex = match.index;
    
    // Add preceding plain text
    if (matchIndex > currentIndex) {
      tokens.push(text.slice(currentIndex, matchIndex));
    }

    const fullMatch = match[0];
    if (fullMatch.startsWith('**')) {
      // Bold
      tokens.push(<strong key={matchIndex} style={{ color: 'var(--text-primary)', fontWeight: '700' }}>{match[2]}</strong>);
    } else if (fullMatch.startsWith('`')) {
      // Inline Code
      tokens.push(
        <code 
          key={matchIndex} 
          style={{ 
            backgroundColor: 'var(--border-color)', 
            color: 'var(--accent)', 
            padding: '2px 6px', 
            borderRadius: '4px', 
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9em' 
          }}
        >
          {match[3]}
        </code>
      );
    } else if (fullMatch.startsWith('[')) {
      // Link
      tokens.push(
        <a 
          key={matchIndex} 
          href={match[5]} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            color: 'var(--saffron)', 
            fontWeight: '600', 
            textDecoration: 'underline',
            transition: 'color 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--saffron-hover)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--saffron)'; }}
        >
          {match[4]}
        </a>
      );
    }

    currentIndex = regex.lastIndex;
  }

  // Add trailing plain text
  if (currentIndex < text.length) {
    tokens.push(text.slice(currentIndex));
  }

  return tokens.length > 0 ? tokens : [text];
}
