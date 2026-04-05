import React from 'react';

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(`Error in Section [${this.props.name}]:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="section-error-placeholder">
          <div className="error-panel glass-panel">
            <div className="error-icon">⚠️</div>
            <div className="error-content">
              <h3>Section Unavailable</h3>
              <p>The <strong>{this.props.name}</strong> module is currently undergoing system maintenance.</p>
              <div className="error-meta">REASON: RENDERING_FAILURE_ID_AX90</div>
            </div>
          </div>
          <style>{`
            .section-error-placeholder {
              padding: 100px 20px;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            .error-panel {
              max-width: 600px;
              padding: 40px;
              display: flex;
              gap: 24px;
              align-items: center;
              border-color: rgba(255, 77, 77, 0.2);
              background: rgba(255, 77, 77, 0.05);
            }
            .error-icon {
              font-size: 40px;
            }
            .error-content h3 {
              color: #ff4d4d;
              margin-bottom: 8px;
            }
            .error-content p {
              color: var(--text-muted);
              font-size: 14px;
              margin-bottom: 16px;
            }
            .error-meta {
              font-family: var(--font-mono);
              font-size: 10px;
              color: #ff4d4d;
              opacity: 0.6;
            }
          `}</style>
        </section>
      );
    }

    return this.props.children;
  }
}

export default SectionErrorBoundary;
