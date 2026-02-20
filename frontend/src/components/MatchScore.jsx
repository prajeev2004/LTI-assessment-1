import React from 'react';

const MatchScore = ({ score }) => {
  const getScoreColor = (score) => {
    if (score >= 75) return '#00e676';
    if (score >= 50) return '#ffd740';
    return '#ff5252';
  };

  const getScoreLabel = (score) => {
    if (score >= 75) return 'Excellent Match';
    if (score >= 50) return 'Good Match';
    return 'Needs Improvement';
  };

  const getScoreDescription = (score) => {
    if (score >= 75) return 'Strong candidate with most required skills and experience';
    if (score >= 50) return 'Qualified candidate with some skill gaps to address';
    return 'Candidate may need significant training or development';
  };

  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div style={styles.container}>
      <div style={styles.contentWrapper}>
        <div style={styles.leftSection}>
          <h3 style={styles.title}>Match Score</h3>
          
          <div style={styles.legend}>
            <div style={styles.legendItem}>
              <div style={{...styles.legendDot, backgroundColor: '#00e676'}}></div>
              <span style={styles.legendText}>75%+ Excellent</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendDot, backgroundColor: '#ffd740'}}></div>
              <span style={styles.legendText}>50-74% Good</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendDot, backgroundColor: '#ff5252'}}></div>
              <span style={styles.legendText}>Below 50%</span>
            </div>
          </div>

          <div style={styles.descriptionBox}>
            <div style={styles.descriptionLabel}>Assessment</div>
            <div style={styles.descriptionText}>{getScoreDescription(score)}</div>
          </div>

          <div style={styles.statsRow}>
            <div style={styles.statItem}>
              <div style={styles.statLabel}>Skill Match</div>
              <div style={styles.statBar}>
                <div style={{...styles.statBarFill, width: `${score}%`, backgroundColor: getScoreColor(score)}}></div>
              </div>
            </div>
          </div>
        </div>
        
        <div style={styles.scoreContainer}>
          <svg style={styles.svg} viewBox="0 0 140 140">
            <circle
              style={styles.circleBackground}
              cx="70"
              cy="70"
              r="60"
            />
            <circle
              style={{
                ...styles.circleProgress,
                stroke: getScoreColor(score),
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
              }}
              cx="70"
              cy="70"
              r="60"
            />
          </svg>
          
          <div style={styles.scoreContent}>
            <div style={{...styles.scoreValue, color: getScoreColor(score)}}>
              {score}%
            </div>
            <div style={styles.scoreLabel}>{getScoreLabel(score)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#1a1f3a',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #2d3454',
  },
  contentWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '24px',
  },
  leftSection: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  title: {
    fontSize: '16px',
    color: '#e8eaf6',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '0',
  },
  scoreContainer: {
    position: 'relative',
    width: '140px',
    height: '140px',
    flexShrink: 0,
  },
  svg: {
    width: '100%',
    height: '100%',
    transform: 'rotate(-90deg)',
  },
  circleBackground: {
    fill: 'none',
    stroke: '#2d3454',
    strokeWidth: '8',
  },
  circleProgress: {
    fill: 'none',
    strokeWidth: '8',
    strokeLinecap: 'round',
    transition: 'stroke-dashoffset 1s ease-in-out',
  },
  scoreContent: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    width: '100px',
  },
  scoreValue: {
    fontSize: '36px',
    fontWeight: 'bold',
    lineHeight: '1',
    marginBottom: '6px',
  },
  scoreLabel: {
    fontSize: '9px',
    color: '#9fa8da',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    whiteSpace: 'nowrap',
  },
  legend: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  legendDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  legendText: {
    fontSize: '11px',
    color: '#9fa8da',
  },
  descriptionBox: {
    backgroundColor: '#0a0e27',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #2d3454',
  },
  descriptionLabel: {
    fontSize: '10px',
    color: '#7c4dff',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '4px',
  },
  descriptionText: {
    fontSize: '12px',
    color: '#b39ddb',
    lineHeight: '1.4',
  },
  statsRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  statLabel: {
    fontSize: '10px',
    color: '#9fa8da',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  statBar: {
    height: '6px',
    backgroundColor: '#2d3454',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 1s ease-in-out',
  },
};

export default MatchScore;
