import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import AuthModal from './components/AuthModal';
import { sessionsAPI, authAPI } from './services/api';

// Position coordinates for each position number (relative to court)
// Positions: 1 (back right), 2 (front right), 3 (front middle), 4 (front left), 5 (back left), 6 (back middle)
const POSITION_COORDS = {
  1: { x: 0.83, y: 0.83 },  // Back right
  2: { x: 0.83, y: 0.17 },  // Front right
  3: { x: 0.5, y: 0.17 },   // Front middle
  4: { x: 0.17, y: 0.17 },  // Front left
  5: { x: 0.17, y: 0.83 },  // Back left
  6: { x: 0.5, y: 0.83 },   // Back middle
};

// Helper function to rotate positions clockwise
const rotatePositions = (positions, rotation) => {
  // Each rotation moves everyone one position clockwise
  // Position mapping: 1->6->5->4->3->2->1
  const rotationMap = {
    1: [1, 2, 3, 4, 5, 6],
    2: [6, 1, 2, 3, 4, 5],
    3: [5, 6, 1, 2, 3, 4],
    4: [4, 5, 6, 1, 2, 3],
    5: [3, 4, 5, 6, 1, 2],
    6: [2, 3, 4, 5, 6, 1],
  };
  
  const newPositions = rotationMap[rotation];
  return positions.map((pos, idx) => ({
    ...pos,
    x: POSITION_COORDS[newPositions[idx]].x,
    y: POSITION_COORDS[newPositions[idx]].y,
  }));
};

// Rotation data for different systems
const ROTATION_DATA = {
  '5-1': {
    positions: [
      { id: 'S', label: 'Setter', role: 'S' },
      { id: 'OH1', label: 'Outside Hitter 1', role: 'OH' },
      { id: 'OH2', label: 'Outside Hitter 2', role: 'OH' },
      { id: 'M1', label: 'Middle Blocker 1', role: 'MB' },
      { id: 'M2', label: 'Middle Blocker 2', role: 'MB' },
      { id: 'OP', label: 'Opposite', role: 'OP' },
    ],
    // Rotation 1 starting positions
    rotation1: [
      { id: 'S', position: 1 },      // Back right
      { id: 'OP', position: 2 },    // Front right
      { id: 'M1', position: 3 },    // Front middle
      { id: 'OH1', position: 4 },   // Front left
      { id: 'OH2', position: 5 },   // Back left
      { id: 'M2', position: 6 },    // Back middle
    ],
  },
  '6-2': {
    positions: [
      { id: 'S1', label: 'Setter 1', role: 'S' },
      { id: 'S2', label: 'Setter 2', role: 'S' },
      { id: 'OH1', label: 'Outside Hitter 1', role: 'OH' },
      { id: 'OH2', label: 'Outside Hitter 2', role: 'OH' },
      { id: 'M1', label: 'Middle Blocker 1', role: 'MB' },
      { id: 'M2', label: 'Middle Blocker 2', role: 'MB' },
    ],
    rotation1: [
      { id: 'S1', position: 1 },     // Back right
      { id: 'OH1', position: 2 },    // Front right
      { id: 'M1', position: 3 },     // Front middle
      { id: 'S2', position: 4 },     // Front left
      { id: 'OH2', position: 5 },    // Back left
      { id: 'M2', position: 6 },     // Back middle
    ],
  }
};

// Generate all 6 rotations for a system
const generateRotations = (systemType) => {
  const baseRotation = ROTATION_DATA[systemType].rotation1;
  const rotations = {};
  
  for (let rot = 1; rot <= 6; rot++) {
    rotations[`rotation${rot}`] = baseRotation.map(player => {
      // Calculate position for this rotation (clockwise rotation)
      // In volleyball, rotating clockwise means:
      // Position 1 -> Position 6 -> Position 5 -> Position 4 -> Position 3 -> Position 2 -> Position 1
      // Rotation 1: positions as-is
      // Rotation 2: everyone moves one position clockwise (1->6, 2->1, 3->2, 4->3, 5->4, 6->5)
      // Rotation 3: everyone moves two positions clockwise, etc.
      const rotationOffset = rot - 1;
      // Subtract because we're rotating clockwise (going backwards in position numbers)
      const newPosition = ((player.position - 1 - rotationOffset + 6) % 6) + 1;
      return {
        id: player.id,
        x: POSITION_COORDS[newPosition].x,
        y: POSITION_COORDS[newPosition].y,
      };
    });
  }
  
  return rotations;
};

const POSITION_MARGIN = 0.08; // 8% margin of error

// Rotation Selection Screen
const RotationSelection = ({ onSelect, user, onLoginClick, onLogout }) => {
  return (
    <div className="rotation-selection">
      <div className="selection-card">
        <div className="auth-header">
          {user ? (
            <div className="user-info">
              <span>Welcome, {user.username}!</span>
              <button className="logout-btn" onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <button className="login-btn" onClick={onLoginClick}>Login / Sign Up</button>
          )}
        </div>
        <h1>🏐 Volleyball Rotation Trainer</h1>
        <p className="subtitle">Choose a rotation system to practice:</p>
        <div className="rotation-buttons">
          <button className="rotation-btn" onClick={() => onSelect('5-1')}>
            <div className="btn-title">5-1 Rotation</div>
            <div className="btn-desc">One setter, five hitters</div>
          </button>
          <button className="rotation-btn" onClick={() => onSelect('6-2')}>
            <div className="btn-title">6-2 Rotation</div>
            <div className="btn-desc">Two setters, six hitters</div>
          </button>
        </div>
        <div className="video-link-section">
          <p className="video-text">📺 Need help understanding rotations?</p>
          <a 
            href="https://www.youtube.com/results?search_query=volleyball+rotation+5-1+6-2+tutorial" 
            target="_blank" 
            rel="noopener noreferrer"
            className="video-link"
          >
            Watch Rotation Tutorial Videos
          </a>
        </div>
        {user && (
          <div className="user-benefits">
            <p>✨ Logged in users can track their progress and view statistics!</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Draggable Player Component
const Player = ({ player, position, isDragging, onDragStart }) => {
  return (
    <div
      className={`player ${isDragging ? 'dragging' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onMouseDown={(e) => onDragStart(player.id, e)}
    >
      <div className="player-label">{player.label}</div>
      <div className="player-id">{player.id}</div>
    </div>
  );
};

// Volleyball Court Component
const VolleyballCourt = ({ children, onCourtBoundsChange }) => {
  const courtRef = useRef(null);

  useEffect(() => {
    if (courtRef.current && onCourtBoundsChange) {
      const updateBounds = () => {
        const rect = courtRef.current.getBoundingClientRect();
        onCourtBoundsChange({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        });
      };
      
      updateBounds();
      window.addEventListener('resize', updateBounds);
      return () => window.removeEventListener('resize', updateBounds);
    }
  }, [onCourtBoundsChange]);

  return (
    <div ref={courtRef} className="volleyball-court">
      <div className="court-line attack-line"></div>
      <div className="position-marker" style={{ left: '17%', top: '17%' }}>4</div>
      <div className="position-marker" style={{ left: '50%', top: '17%' }}>3</div>
      <div className="position-marker" style={{ left: '83%', top: '17%' }}>2</div>
      <div className="position-marker" style={{ left: '17%', top: '83%' }}>5</div>
      <div className="position-marker" style={{ left: '50%', top: '83%' }}>6</div>
      <div className="position-marker" style={{ left: '83%', top: '83%' }}>1</div>
      {children}
    </div>
  );
};

// Starting Box Component
const StartingBox = ({ players, onDragStart, courtBounds }) => {
  return (
    <div className="starting-box">
      <div className="starting-box-header">Drag players to court</div>
      <div className="starting-box-content">
        {players.map((player) => (
          <div
            key={player.id}
            className="starting-player"
            onMouseDown={(e) => onDragStart(player.id, e)}
          >
            <div className="starting-player-label">{player.label}</div>
            <div className="starting-player-id">{player.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Results Screen
const ResultsScreen = ({ score, total, feedback, onRestart, onNewRotation, onNextRotation, currentRotation, isLastRotation }) => {
  const percentage = Math.round((score / total) * 100);
  
  return (
    <div className="results-screen">
      <div className="results-card">
        <h1>🎉 Rotation {currentRotation} Complete!</h1>
        <div className="score-display">
          <div className="score-circle">
            <div className="score-number">{score}/{total}</div>
            <div className="score-percentage">{percentage}%</div>
          </div>
        </div>
        <div className="feedback-section">
          <h2>Feedback:</h2>
          <div className="feedback-content">
            {feedback.map((item, index) => (
              <div key={index} className="feedback-item">
                <span className={`feedback-icon ${item.correct ? 'correct' : 'incorrect'}`}>
                  {item.correct ? '✓' : '✗'}
                </span>
                <span className="feedback-text">{item.message}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="study-tips">
          <h3>Study Tips:</h3>
          <ul>
            {feedback.filter(f => !f.correct).length > 0 ? (
              feedback
                .filter(f => !f.correct)
                .map((item, index) => (
                  <li key={index}>{item.studyTip || `Review ${item.playerId} positioning`}</li>
                ))
            ) : (
              <li>Excellent work! You've mastered this rotation! 🏆</li>
            )}
          </ul>
        </div>
        <div className="results-buttons">
          <button className="action-btn secondary" onClick={onRestart}>
            Try Again
          </button>
          {!isLastRotation ? (
            <button className="action-btn primary" onClick={onNextRotation}>
              Next Rotation ({currentRotation + 1}/6)
            </button>
          ) : (
            <div className="completion-message">
              <h2>🎊 All Rotations Complete! 🎊</h2>
              <button className="action-btn primary" onClick={onNewRotation}>
                Practice Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Game Component
const Game = ({ rotationType, onBack }) => {
  const [currentRotation, setCurrentRotation] = useState(1);
  const [players, setPlayers] = useState(
    ROTATION_DATA[rotationType].positions.map((p, index) => ({
      ...p,
      position: { x: 100 + (index % 3) * 120, y: 150 + Math.floor(index / 3) * 80 },
      placed: false,
    }))
  );
  const [draggingId, setDraggingId] = useState(null);
  const [courtBounds, setCourtBounds] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState([]);
  const dragOffset = useRef({ x: 0, y: 0 });
  const lastDragPosition = useRef({ x: 0, y: 0 });

  const allRotations = generateRotations(rotationType);
  const correctPositions = allRotations[`rotation${currentRotation}`];

  const handleDragStart = (id, e) => {
    const player = players.find(p => p.id === id);
    if (!player) return;

    const rect = e.currentTarget.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2,
    };

    setDraggingId(id);

    const onMouseMove = (e) => {
      let newX = e.clientX - dragOffset.current.x;
      let newY = e.clientY - dragOffset.current.y;

      // Store last position for final check
      lastDragPosition.current = { x: newX, y: newY };

      // If court bounds are available and player was already placed, constrain to court
      const player = players.find(p => p.id === id);
      if (courtBounds && player?.placed) {
        newX = Math.max(courtBounds.left, Math.min(newX, courtBounds.left + courtBounds.width - 50));
        newY = Math.max(courtBounds.top, Math.min(newY, courtBounds.top + courtBounds.height - 50));
        lastDragPosition.current = { x: newX, y: newY };
      }

      setPlayers(prev => prev.map(p => 
        p.id === id ? { ...p, position: { x: newX, y: newY } } : p
      ));
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      setDraggingId(null);
      
      // Final check: if player is on court, mark as placed
      if (courtBounds) {
        const { x, y } = lastDragPosition.current;
        const isOnCourt = 
          x >= courtBounds.left &&
          x <= courtBounds.left + courtBounds.width - 50 &&
          y >= courtBounds.top &&
          y <= courtBounds.top + courtBounds.height - 50;
        
        if (isOnCourt) {
          setPlayers(prev => prev.map(p => 
            p.id === id ? { ...p, position: { x, y }, placed: true } : p
          ));
        }
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const checkPositions = async () => {
    let correctCount = 0;
    const feedbackItems = [];

    players.forEach((player) => {
      if (!player.placed || !courtBounds) {
        feedbackItems.push({
          correct: false,
          message: `${player.label} was not placed on the court`,
          playerId: player.id,
          studyTip: `Make sure to place ${player.label} on the court`,
        });
        return;
      }

      const correctPos = correctPositions.find(cp => cp.id === player.id);
      if (!correctPos) return;

      // Convert player position to relative coordinates
      const relativeX = (player.position.x - courtBounds.left) / courtBounds.width;
      const relativeY = (player.position.y - courtBounds.top) / courtBounds.height;

      const distance = Math.sqrt(
        Math.pow(relativeX - correctPos.x, 2) + Math.pow(relativeY - correctPos.y, 2)
      );

      const isCorrect = distance <= POSITION_MARGIN;

      if (isCorrect) {
        correctCount++;
        feedbackItems.push({
          correct: true,
          message: `${player.label} is correctly positioned`,
          playerId: player.id,
        });
      } else {
        const correctPlayer = ROTATION_DATA[rotationType].positions.find(p => p.id === correctPos.id);
        feedbackItems.push({
          correct: false,
          message: `${player.label} is not in the correct position`,
          playerId: player.id,
          studyTip: `${player.label} should be at position ${correctPositions.indexOf(correctPos) + 1}`,
        });
      }
    });

    // Save session to backend if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      try {
        await sessionsAPI.save({
          rotationType,
          rotationNumber: currentRotation,
          score: correctCount,
          total: players.length,
          feedback: feedbackItems
        });
      } catch (error) {
        console.error('Failed to save session:', error);
        // Continue even if save fails
      }
    }

    setScore(correctCount);
    setFeedback(feedbackItems);
    setShowResults(true);
  };

  const nextRotation = () => {
    if (currentRotation < 6) {
      setCurrentRotation(currentRotation + 1);
      setPlayers(ROTATION_DATA[rotationType].positions.map((p, index) => ({
        ...p,
        position: { x: 100 + (index % 3) * 120, y: 150 + Math.floor(index / 3) * 80 },
        placed: false,
      })));
      setShowResults(false);
      setScore(0);
      setFeedback([]);
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="header-center">
          <h2>{rotationType} Rotation Practice - Rotation {currentRotation} of 6</h2>
          <div className="progress-indicator">
            {players.filter(p => p.placed).length} / {players.length} players placed
          </div>
        </div>
        <div className="header-actions">
          <button 
            className="reset-btn" 
            onClick={() => {
              setPlayers(ROTATION_DATA[rotationType].positions.map((p, index) => ({
                ...p,
                position: { x: 100 + (index % 3) * 120, y: 150 + Math.floor(index / 3) * 80 },
                placed: false,
              })));
              setShowResults(false);
              setScore(0);
              setFeedback([]);
            }}
          >
            Reset
          </button>
          <button className="check-btn" onClick={checkPositions} disabled={!players.every(p => p.placed)}>
            Check Positions
          </button>
        </div>
      </div>
      
      {showResults ? (
        <ResultsScreen
          score={score}
          total={players.length}
          feedback={feedback}
          currentRotation={currentRotation}
          isLastRotation={currentRotation === 6}
          onRestart={() => {
            setShowResults(false);
            setPlayers(ROTATION_DATA[rotationType].positions.map((p, index) => ({
              ...p,
              position: { x: 100 + (index % 3) * 120, y: 150 + Math.floor(index / 3) * 80 },
              placed: false,
            })));
            setScore(0);
            setFeedback([]);
          }}
          onNextRotation={nextRotation}
          onNewRotation={onBack}
        />
      ) : (
        <div className="game-content">
          <div className="left-panel">
            <StartingBox
              players={players.filter(p => !p.placed)}
              onDragStart={handleDragStart}
              courtBounds={courtBounds}
            />
            <div className="instructions-box">
              <h3>📋 Instructions</h3>
              <ul>
                <li>Drag players from the box to the court</li>
                <li>Place each player in their correct position</li>
                <li>Numbers on the court show position numbers</li>
                <li>Click "Check Positions" when all players are placed</li>
              </ul>
            </div>
          </div>
          <div className="court-wrapper">
            <VolleyballCourt onCourtBoundsChange={setCourtBounds} />
            {players
              .filter(p => p.placed)
              .map((player) => (
                <Player
                  key={player.id}
                  player={player}
                  position={player.position}
                  isDragging={draggingId === player.id}
                  onDragStart={handleDragStart}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main App Component
const App = () => {
  const [rotationType, setRotationType] = useState(null);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        // Verify token is still valid
        authAPI.getMe().catch(() => {
          // Token invalid, clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        });
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!rotationType) {
    return (
      <>
        <RotationSelection 
          onSelect={setRotationType}
          user={user}
          onLoginClick={() => setShowAuthModal(true)}
          onLogout={handleLogout}
        />
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  return <Game rotationType={rotationType} onBack={() => setRotationType(null)} />;
};

export default App;
