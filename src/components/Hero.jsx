import './Hero.css';
import videoClaudeUrl from '../assets/video-claude.mp4';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-video">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="video-element"
            onError={(e) => {
              console.log('Video failed to load:', e);
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
            onLoadStart={() => console.log('Video loading started')}
            onCanPlay={() => console.log('Video can play')}
          >
            <source src={videoClaudeUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">🎥</div>
              <div className="placeholder-text">video-claude.mp4</div>
              <div className="placeholder-subtitle">Place video file in /public folder</div>
            </div>
          </div>
        </div>
        <div className="hero-text">
          <h1>Welcome to Texas Claude Builder Club</h1>
          <p>Empowering UT Austin students to build the future with AI through hands-on learning, collaboration, and responsible innovation.</p>
          <div className="hero-features">
            <div>Free Claude Pro access</div>
            <div>$50 monthly API credits</div>
            <div>Weekly workshops & build nights</div>
            <div>AI ethics & community</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;