import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../services/api';

const ChatBox = ({ resumeId }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "Does the candidate have a degree from a state university?",
    "Can they lead a backend team?",
    "What is their experience with databases?",
    "What programming languages do they know?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (question = input) => {
    if (!question.trim()) return;

    const userMessage = { role: 'user', content: question };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await sendChatMessage(resumeId, question);
      const aiMessage = { 
        role: 'assistant', 
        content: response.answer,
        sources: response.sources 
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Ask About Candidate</h3>
        <p style={styles.subtitle}>Ask questions, get insights</p>
      </div>
      
      {messages.length === 0 && (
        <div style={styles.suggestions}>
          <p style={styles.suggestionsTitle}>Suggested Questions</p>
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              style={styles.suggestionButton}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <div style={styles.messagesContainer}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              ...styles.messageWrapper,
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div
              style={{
                ...styles.message,
                ...(msg.role === 'user' ? styles.userMessage : styles.aiMessage),
              }}
            >
              <div style={styles.messageContent}>{msg.content}</div>
              {msg.sources && msg.sources.length > 0 && (
                <details style={styles.sources}>
                  <summary style={styles.sourcesTitle}>
                    View Sources ({msg.sources.length})
                  </summary>
                  <div style={styles.sourcesContent}>
                    {msg.sources.map((source, i) => (
                      <div key={i} style={styles.sourceItem}>
                        <div style={styles.sourceNumber}>{i + 1}</div>
                        <div style={styles.sourceText}>{source}</div>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div style={styles.messageWrapper}>
            <div style={{...styles.message, ...styles.aiMessage}}>
              <div style={styles.typingIndicator}>
                <span style={styles.typingDot}></span>
                <span style={styles.typingDot}></span>
                <span style={styles.typingDot}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask a question..."
          style={styles.input}
          disabled={loading}
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          style={{
            ...styles.sendButton,
            ...(loading || !input.trim() ? styles.sendButtonDisabled : {})
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#1a1f3a',
    borderRadius: '12px',
    border: '1px solid #2d3454',
    height: '500px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '12px 16px',
    borderBottom: '1px solid #2d3454',
  },
  title: {
    fontSize: '14px',
    margin: 0,
    fontWeight: '600',
    color: '#e8eaf6',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  subtitle: {
    fontSize: '11px',
    margin: '2px 0 0 0',
    color: '#9fa8da',
  },
  suggestions: {
    padding: '12px',
    borderBottom: '1px solid #2d3454',
  },
  suggestionsTitle: {
    fontSize: '11px',
    color: '#9fa8da',
    marginBottom: '8px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  suggestionButton: {
    display: 'block',
    width: '100%',
    padding: '8px 10px',
    marginBottom: '6px',
    backgroundColor: '#0a0e27',
    border: '1px solid #2d3454',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '12px',
    color: '#b39ddb',
    transition: 'all 0.2s',
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '12px',
    backgroundColor: '#0a0e27',
  },
  messageWrapper: {
    display: 'flex',
    marginBottom: '10px',
    gap: '8px',
    alignItems: 'flex-start',
  },
  message: {
    maxWidth: '85%',
    padding: '8px 12px',
    borderRadius: '8px',
    fontSize: '12px',
    lineHeight: '1.5',
  },
  userMessage: {
    backgroundColor: '#7c4dff',
    color: 'white',
  },
  aiMessage: {
    backgroundColor: '#1a1f3a',
    color: '#e8eaf6',
    border: '1px solid #2d3454',
  },
  messageContent: {
    marginBottom: '6px',
  },
  sources: {
    marginTop: '8px',
    fontSize: '10px',
    color: '#9fa8da',
  },
  sourcesTitle: {
    cursor: 'pointer',
    fontWeight: '600',
    marginBottom: '6px',
  },
  sourcesContent: {
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  sourceItem: {
    display: 'flex',
    gap: '6px',
    padding: '6px',
    backgroundColor: '#0a0e27',
    borderRadius: '4px',
    border: '1px solid #2d3454',
  },
  sourceNumber: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    backgroundColor: '#7c4dff',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '9px',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  sourceText: {
    fontSize: '10px',
    lineHeight: '1.4',
    color: '#9fa8da',
  },
  typingIndicator: {
    display: 'flex',
    gap: '4px',
    padding: '2px 0',
  },
  typingDot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    backgroundColor: '#7c4dff',
    animation: 'pulse 1.4s infinite ease-in-out',
  },
  inputContainer: {
    display: 'flex',
    gap: '8px',
    padding: '12px',
    borderTop: '1px solid #2d3454',
  },
  input: {
    flex: 1,
    padding: '8px 12px',
    border: '1px solid #2d3454',
    borderRadius: '6px',
    fontSize: '12px',
    outline: 'none',
    backgroundColor: '#0a0e27',
    color: '#e8eaf6',
  },
  sendButton: {
    padding: '8px 16px',
    backgroundColor: '#7c4dff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  sendButtonDisabled: {
    backgroundColor: '#2d3454',
    cursor: 'not-allowed',
    color: '#7986cb',
  },
};

export default ChatBox;
