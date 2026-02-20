import React, { useState } from 'react';

const UploadResume = ({ onUploadSuccess }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!resumeFile || !jdFile) {
      setError('Please select both resume and job description files');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { uploadDocuments } = await import('../services/api');
      const result = await uploadDocuments(resumeFile, jdFile);
      onUploadSuccess(result.resume_id);
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Upload Documents</h2>
        <p style={styles.description}>Select resume and job description to begin analysis</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.uploadSection}>
            <label style={styles.label}>Resume</label>
            <div style={styles.fileInputWrapper}>
              <input
                type="file"
                accept=".pdf,.txt"
                onChange={(e) => setResumeFile(e.target.files[0])}
                style={styles.fileInput}
                id="resume-upload"
              />
              <label htmlFor="resume-upload" style={styles.fileLabel}>
                <span style={styles.fileName}>
                  {resumeFile ? resumeFile.name : 'Choose file'}
                </span>
                <span style={styles.fileButton}>Browse</span>
              </label>
            </div>
            <span style={styles.fileHint}>PDF or TXT format (Max. 10MB)</span>
          </div>

          <div style={styles.uploadSection}>
            <label style={styles.label}>Job Description</label>
            <div style={styles.fileInputWrapper}>
              <input
                type="file"
                accept=".pdf,.txt"
                onChange={(e) => setJdFile(e.target.files[0])}
                style={styles.fileInput}
                id="jd-upload"
              />
              <label htmlFor="jd-upload" style={styles.fileLabel}>
                <span style={styles.fileName}>
                  {jdFile ? jdFile.name : 'Choose file'}
                </span>
                <span style={styles.fileButton}>Browse</span>
              </label>
            </div>
            <span style={styles.fileHint}>PDF or TXT format (Max. 10MB)</span>
          </div>

          {error && (
            <div style={styles.error}>{error}</div>
          )}

          <button 
            type="submit" 
            disabled={loading || !resumeFile || !jdFile}
            style={{
              ...styles.button,
              ...(loading || !resumeFile || !jdFile ? styles.buttonDisabled : {})
            }}
          >
            {loading ? 'Processing...' : 'Analyze Resume'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px 0',
  },
  card: {
    backgroundColor: '#1a1f3a',
    padding: '32px',
    borderRadius: '12px',
    border: '1px solid #2d3454',
    maxWidth: '600px',
    width: '100%',
  },
  title: {
    fontSize: '24px',
    marginBottom: '6px',
    color: '#e8eaf6',
    fontWeight: '700',
  },
  description: {
    fontSize: '14px',
    color: '#9fa8da',
    marginBottom: '24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  uploadSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#b39ddb',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  fileInputWrapper: {
    position: 'relative',
  },
  fileInput: {
    display: 'none',
  },
  fileLabel: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    backgroundColor: '#0a0e27',
    border: '1px solid #2d3454',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
  },
  fileName: {
    fontSize: '14px',
    color: '#9fa8da',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  fileButton: {
    padding: '6px 16px',
    backgroundColor: '#2d3454',
    color: '#e8eaf6',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
  },
  fileHint: {
    fontSize: '12px',
    color: '#7986cb',
  },
  button: {
    padding: '12px 24px',
    backgroundColor: '#7c4dff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginTop: '8px',
  },
  buttonDisabled: {
    backgroundColor: '#2d3454',
    cursor: 'not-allowed',
    color: '#7986cb',
  },
  error: {
    color: '#ff5252',
    fontSize: '13px',
    padding: '10px 14px',
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    borderRadius: '6px',
    border: '1px solid rgba(255, 82, 82, 0.2)',
  },
};

export default UploadResume;
