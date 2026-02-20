import React, { useState } from 'react';

const Insights = ({ analysis }) => {
  const [expandedSections, setExpandedSections] = useState({
    summary: true,
    strengths: true,
    gaps: true,
    skills: true,
    experience: true,
    education: true,
  });

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  return (
    <div style={styles.container}>
      <Section
        title="Summary"
        isExpanded={expandedSections.summary}
        onToggle={() => toggleSection('summary')}
      >
        <p style={styles.summary}>{analysis.summary}</p>
      </Section>

      <Section
        title="Key Strengths"
        isExpanded={expandedSections.strengths}
        onToggle={() => toggleSection('strengths')}
        badge={analysis.strengths.length}
      >
        <div style={styles.tagContainer}>
          {analysis.strengths.length > 0 ? (
            analysis.strengths.map((strength, idx) => (
              <span key={idx} style={{...styles.tag, ...styles.strengthTag}}>
                {strength}
              </span>
            ))
          ) : (
            <p style={styles.emptyText}>No matching strengths identified</p>
          )}
        </div>
      </Section>

      <Section
        title="Missing Skills"
        isExpanded={expandedSections.gaps}
        onToggle={() => toggleSection('gaps')}
        badge={analysis.gaps.length}
      >
        <div style={styles.tagContainer}>
          {analysis.gaps.length > 0 ? (
            analysis.gaps.map((gap, idx) => (
              <span key={idx} style={{...styles.tag, ...styles.gapTag}}>
                {gap}
              </span>
            ))
          ) : (
            <p style={styles.emptyText}>No gaps identified</p>
          )}
        </div>
      </Section>

      <Section
        title="Skills"
        isExpanded={expandedSections.skills}
        onToggle={() => toggleSection('skills')}
        badge={analysis.skills.length}
      >
        <div style={styles.tagContainer}>
          {analysis.skills.map((skill, idx) => (
            <span key={idx} style={{...styles.tag, ...styles.skillTag}}>
              {skill}
            </span>
          ))}
        </div>
      </Section>

      <Section
        title="Experience"
        isExpanded={expandedSections.experience}
        onToggle={() => toggleSection('experience')}
        badge={analysis.experience.length}
      >
        <div style={styles.list}>
          {analysis.experience.map((exp, idx) => (
            <div key={idx} style={styles.listItem}>
              <span style={styles.listItemBullet}>•</span>
              {exp}
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Education"
        isExpanded={expandedSections.education}
        onToggle={() => toggleSection('education')}
        badge={analysis.education.length}
      >
        <div style={styles.list}>
          {analysis.education.map((edu, idx) => (
            <div key={idx} style={styles.listItem}>
              <span style={styles.listItemBullet}>•</span>
              {edu}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

const Section = ({ title, children, isExpanded, onToggle, badge }) => (
  <div style={styles.section}>
    <div style={styles.sectionHeader} onClick={onToggle}>
      <div style={styles.sectionTitleContainer}>
        <h3 style={styles.sectionTitle}>{title}</h3>
        {badge !== undefined && (
          <span style={styles.badge}>{badge}</span>
        )}
      </div>
      <span style={{
        ...styles.expandIcon,
        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
      }}>
        ▼
      </span>
    </div>
    {isExpanded && (
      <div style={styles.sectionContent}>
        {children}
      </div>
    )}
  </div>
);

const styles = {
  container: {
    backgroundColor: '#1a1f3a',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #2d3454',
  },
  section: {
    marginBottom: '12px',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: '#0a0e27',
    border: '1px solid #2d3454',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  sectionTitleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  sectionTitle: {
    fontSize: '13px',
    color: '#e8eaf6',
    fontWeight: '600',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  badge: {
    backgroundColor: '#7c4dff',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '10px',
    fontSize: '11px',
    fontWeight: '600',
  },
  expandIcon: {
    fontSize: '10px',
    color: '#9fa8da',
    transition: 'transform 0.2s',
  },
  sectionContent: {
    padding: '16px',
    borderTop: '1px solid #2d3454',
  },
  summary: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#b39ddb',
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  tag: {
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
  strengthTag: {
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    color: '#00e676',
    border: '1px solid rgba(0, 230, 118, 0.2)',
  },
  gapTag: {
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    color: '#ff5252',
    border: '1px solid rgba(255, 82, 82, 0.2)',
  },
  skillTag: {
    backgroundColor: 'rgba(124, 77, 255, 0.1)',
    color: '#b39ddb',
    border: '1px solid rgba(124, 77, 255, 0.2)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  listItem: {
    fontSize: '13px',
    color: '#b39ddb',
    lineHeight: '1.6',
    paddingLeft: '20px',
    position: 'relative',
    wordSpacing: 'normal',
    letterSpacing: 'normal',
    wordBreak: 'normal',
    overflowWrap: 'normal',
    whiteSpace: 'normal',
  },
  listItemBullet: {
    position: 'absolute',
    left: '0',
    top: '0',
    color: '#7c4dff',
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: '13px',
    color: '#7986cb',
    fontStyle: 'italic',
  },
};

export default Insights;
