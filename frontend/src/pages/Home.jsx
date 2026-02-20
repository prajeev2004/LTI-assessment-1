import React, { useState } from 'react';
import UploadResume from '../components/UploadResume';
import MatchScore from '../components/MatchScore';
import Insights from '../components/Insights';
import ChatBox from '../components/ChatBox';
import { getAnalysis } from '../services/api';

const Home = () => {
  const [resumeId, setResumeId] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUploadSuccess = async (id) => {
    setResumeId(id);
    setLoading(true);
    setError('');

    try {
      const result = await getAnalysis(id);
      setAnalysis(result);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeId(null);
    setAnalysis(null);
    setError('');
  };

  return (
    <div style={styles.container}>
      <header style={styles.header} className="fade-in">
        <div style={styles.headerContent}>
          <h1 style={styles.title}>TalentLens</h1>
          <p style={styles.subtitle}>Smarter hiring begins with intelligent resume screening</p>
        </div>
      </header>

      <div style={styles.content}>
        {!resumeId ? (
          <div className="fade-in">
            <UploadResume onUploadSuccess={handleUploadSuccess} />
          </div>
        ) : loading ? (
          <div style={styles.loadingContainer} className="fade-in">
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Analyzing Resume</p>
            <p style={styles.loadingSubtext}>Extracting insights and matching requirements</p>
          </div>
        ) : error ? (
          <div style={styles.errorContainer} className="fade-in">
            <p style={styles.errorText}>{error}</p>
            <button onClick={handleReset} style={styles.retryButton}>
              Try Again
            </button>
          </div>
        ) : analysis ? (
          <div className="fade-in">
            <button onClick={handleReset} style={styles.newAnalysisButton}>
              New Analysis
            </button>
            
            <div style={styles.resultsGrid}>
              <div style={styles.leftColumn} className="slide-in">
                <MatchScore score={analysis.match_score} />
                <Insights analysis={analysis} />
              </div>
              
              <div style={styles.rightColumn} className="slide-in">
                <ChatBox resumeId={resumeId} />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0e27',
    padding: '16px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '24px',
    padding: '20px 16px',
  },
  headerContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    fontSize: '50px',
    color: '#e8eaf6',
    marginBottom: '8px',
    fontWeight: '700',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '14px',
    color: '#9fa8da',
    fontWeight: '400',
  },
  content: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '48px 20px',
    backgroundColor: '#1a1f3a',
    borderRadius: '12px',
    border: '1px solid #2d3454',
    maxWidth: '500px',
    margin: '0 auto',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid #2d3454',
    borderTop: '3px solid #7c4dff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    margin: '0 auto 20px',
  },
  loadingText: {
    fontSize: '18px',
    color: '#e8eaf6',
    marginBottom: '6px',
    fontWeight: '600',
  },
  loadingSubtext: {
    fontSize: '13px',
    color: '#9fa8da',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '40px 24px',
    backgroundColor: '#1a1f3a',
    borderRadius: '12px',
    border: '1px solid #2d3454',
    maxWidth: '500px',
    margin: '0 auto',
  },
  errorText: {
    fontSize: '15px',
    color: '#ff5252',
    marginBottom: '20px',
  },
  retryButton: {
    padding: '10px 24px',
    backgroundColor: '#7c4dff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  newAnalysisButton: {
    padding: '10px 20px',
    backgroundColor: '#1a1f3a',
    color: '#e8eaf6',
    border: '1px solid #2d3454',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '20px',
    transition: 'all 0.2s',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 420px',
    gap: '20px',
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
};

export default Home;
