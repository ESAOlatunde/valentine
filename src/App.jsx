import { useState } from 'react'
import './App.css'

function App() {
  const [showYayScreen, setShowYayScreen] = useState(false)
  const [btnStyle, setBtnStyle] = useState({})

  const runAway = () => {
    // Use percentage-based positioning - always safe
    const x = 10 + Math.random() * 70  // 10% to 80% of screen width
    const y = 10 + Math.random() * 70  // 10% to 80% of screen height
    
    setBtnStyle({
      position: 'fixed',
      left: `${x}%`,
      top: `${y}%`,
    })
  }

  if (showYayScreen) {
    return (
      <div className="container">
        {/* Floating hearts and flowers */}
        <div className="hearts-bg">
          {['💖', '🌸', '💕', '🌹', '💗', '🌷', '💖', '🌸', '💕', '🌹', '💗', '🌷', '💖', '🌸'].map((emoji, i) => (
            <span key={i} className="floating-heart">{emoji}</span>
          ))}
        </div>
        
        <div className="card celebration">
          <img src="/confetti.gif" alt="Celebration" />
          <h1 className="bounce">YAYYYY!! 🎉💖</h1>
          <p>
            Congratulations 🎊<br />
            You're officially my Valentine 💘<br /><br />
            Screenshot this and send it to me 😏
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Floating hearts and flowers */}
      <div className="hearts-bg">
        {['💖', '🌸', '💕', '🌹', '💗', '🌷', '💖', '🌸', '💕', '🌹', '💗', '🌷', '💖', '🌸'].map((emoji, i) => (
          <span key={i} className="floating-heart">{emoji}</span>
        ))}
      </div>
      
      <div className="card">
        <div className="photo-wrapper">
          <img src="/deji_seun.JPEG" alt="Us" />
        </div>
        <h1 className="romantic-text">Ayodeji, will you be my Valentine? 💘</h1>
        <p>You know there's only one correct answer 😌</p>
        <div className="buttons">
          <button className="yes-btn" onClick={() => setShowYayScreen(true)}>
            Yes 💚
          </button>
          <button 
            className="no-btn" 
            style={btnStyle}
            onMouseEnter={runAway}
            onMouseMove={runAway}
            onTouchStart={(e) => { e.preventDefault(); runAway(); }}
          >
            No 😅
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
