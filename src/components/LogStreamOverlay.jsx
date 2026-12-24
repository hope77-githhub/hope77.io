import React, { useState, useEffect, useRef } from 'react';
import { getVisitorSequence } from '../utils/visitorCounter';
import rb20CarImage from '../assets/rb20_cropped.png';

export default function LogStreamOverlay({ isOpen, onClose }) {
  // Mode: 'pitstop' | 'login'
  const [mode, setMode] = useState('pitstop');

  // Target Pit Stop Duration (randomized between 2.00s and 4.00s on each entry)
  const [targetPitTime, setTargetPitTime] = useState('2.40');

  // Pit Stop Simulation States
  // phases: 'approaching' -> 'jacking' -> 'swapping' -> 'released' -> 'ready'
  const [phase, setPhase] = useState('approaching');
  const [stopwatchTime, setStopwatchTime] = useState('0.00');
  const [speedVal, setSpeedVal] = useState('80 km/h (LIMITER)');
  const [jacksActive, setJacksActive] = useState(false);
  const [gantryState, setGantryState] = useState('red'); // 'red' | 'green'

  const timeoutsRef = useRef([]);
  const timerIntervalRef = useRef(null);

  // Persistent Visitor Counter (Increments strictly on page load/reload)
  const [visitorNumber] = useState(getVisitorSequence);

  // Login Simulation States
  const [typedId, setTypedId] = useState('');
  const [typedPw, setTypedPw] = useState('');
  const [focusedField, setFocusedField] = useState('id'); // 'id' | 'pw' | 'none'
  const [loginBtnState, setLoginBtnState] = useState('idle'); // 'idle' | 'pressed' | 'verifying' | 'success'

  const clearAllTimers = () => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  // Run the Pit Stop Sequence with randomized duration between 2.0s and 4.0s
  const startPitStopSequence = () => {
    clearAllTimers();

    // Generate random pit stop duration between 2.00s and 4.00s (e.g. 2.14, 2.78, 3.45)
    const randomSec = +(2.0 + Math.random() * 2.0).toFixed(2);
    const randomSecStr = randomSec.toFixed(2);
    setTargetPitTime(randomSecStr);

    setMode('pitstop');
    setPhase('approaching');
    setStopwatchTime('0.00');
    setSpeedVal('80 km/h (LIMITER)');
    setJacksActive(false);
    setGantryState('red');

    const totalStationaryMs = randomSec * 1000;
    const boxEntryDelayMs = 600;

    // 1. Phase 1: Car stops in the pit box, jacks lift car
    const t1 = setTimeout(() => {
      setPhase('jacking');
      setJacksActive(true);
      setSpeedVal('0 km/h (BOXED)');

      // Start rapid stopwatch ticking
      const startTime = Date.now();
      timerIntervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed >= randomSec) {
          setStopwatchTime(randomSecStr);
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
          }
        } else {
          setStopwatchTime(elapsed.toFixed(2));
        }
      }, 30);
    }, boxEntryDelayMs);
    timeoutsRef.current.push(t1);

    // 2. Phase 2: Wheel guns engage and swap tires ("빙글빙글" high speed spin)
    const swappingDelayMs = boxEntryDelayMs + Math.min(500, Math.round(totalStationaryMs * 0.25));
    const t2 = setTimeout(() => {
      setPhase('swapping');
    }, swappingDelayMs);
    timeoutsRef.current.push(t2);

    // 3. Phase 3: Wheels secured, Jacks down, Gantry lights GREEN!
    const releaseTimeMs = boxEntryDelayMs + totalStationaryMs;
    const t3 = setTimeout(() => {
      setPhase('released');
      setJacksActive(false);
      setGantryState('green');
      setStopwatchTime(randomSecStr);
      setSpeedVal('LAUNCH (295 km/h)');
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }, releaseTimeMs);
    timeoutsRef.current.push(t3);

    // 4. Phase 4: Pit stop complete, show Big Enter Call To Action
    const readyTimeMs = releaseTimeMs + 500;
    const t4 = setTimeout(() => {
      setPhase('ready');
    }, readyTimeMs);
    timeoutsRef.current.push(t4);
  };

  useEffect(() => {
    if (isOpen) {
      startPitStopSequence();
    } else {
      clearAllTimers();
    }
    return () => clearAllTimers();
  }, [isOpen]);

  // Transition to the Interactive Login Simulation Flow
  const handleProceedToLogin = () => {
    clearAllTimers();
    setMode('login');
    setTypedId('');
    setTypedPw('');
    setFocusedField('id');
    setLoginBtnState('idle');

    const fullId = `당신은 ${visitorNumber}번째 사용자입니다`;
    const fullPw = '••••••••••••••••'; // 16 masked dots

    let currentIdIndex = 0;
    const typeIdInterval = () => {
      if (currentIdIndex < fullId.length) {
        currentIdIndex++;
        setTypedId(fullId.substring(0, currentIdIndex));
        const idTimer = setTimeout(typeIdInterval, 30);
        timeoutsRef.current.push(idTimer);
      } else {
        // Switch focus to password
        const pwSwitchTimer = setTimeout(() => {
          setFocusedField('pw');
          let currentPwIndex = 0;
          const typePwInterval = () => {
            if (currentPwIndex < fullPw.length) {
              currentPwIndex++;
              setTypedPw(fullPw.substring(0, currentPwIndex));
              const pwTimer = setTimeout(typePwInterval, 35);
              timeoutsRef.current.push(pwTimer);
            } else {
              // Auto click login
              triggerAutoLogin();
            }
          };
          typePwInterval();
        }, 200);
        timeoutsRef.current.push(pwSwitchTimer);
      }
    };

    const initTimer = setTimeout(typeIdInterval, 150);
    timeoutsRef.current.push(initTimer);
  };

  const triggerAutoLogin = () => {
    setFocusedField('none');

    const pressTimer = setTimeout(() => {
      setLoginBtnState('pressed');

      const verifyTimer = setTimeout(() => {
        setLoginBtnState('verifying');

        const successTimer = setTimeout(() => {
          setLoginBtnState('success');

          const enterTimer = setTimeout(() => {
            onClose();
          }, 450);
          timeoutsRef.current.push(enterTimer);
        }, 550);
        timeoutsRef.current.push(successTimer);
      }, 150);
      timeoutsRef.current.push(verifyTimer);
    }, 200);
    timeoutsRef.current.push(pressTimer);
  };

  // Keyboard Navigation: Enter & Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Enter') {
        if (mode === 'pitstop') {
          handleProceedToLogin();
        } else if (mode === 'login') {
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, mode, phase]);

  if (!isOpen) return null;

  return (
    <div
      className="log-stream-overlay"
      id="log-stream-overlay"
      onClick={onClose}
    >
      <div
        className="terminal-window"
        style={{ height: '640px', maxHeight: '94vh', maxWidth: '960px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header Bar */}
        <div className="terminal-header">
          <div className="terminal-controls">
            <span
              className="term-dot term-dot-red"
              onClick={onClose}
              style={{ cursor: 'pointer' }}
              title="Close"
            ></span>
            <span
              className="term-dot term-dot-yellow"
              style={{ cursor: 'pointer' }}
              title="Minimize"
            ></span>
            <span
              className="term-dot term-dot-green"
              onClick={() => startPitStopSequence()}
              style={{ cursor: 'pointer' }}
              title="Replay Pit Stop"
            ></span>
          </div>

          <div className="terminal-title">
            <i className="fas fa-flag-checkered"></i>
            <span>
              {mode === 'login'
                ? 'RED BULL RACING // DRIVER SESSION AUTH'
                : 'ORACLE RED BULL RACING // PIT STOP'}
            </span>
            <span className="terminal-title-tag">
              {mode === 'login' ? `VISITOR #${visitorNumber}` : 'PIT WALL LIVE'}
            </span>
          </div>

          <div className="terminal-actions">
            {mode === 'pitstop' && (
              <button
                type="button"
                className="btn-term-race-start"
                aria-label="Race Start"
                onClick={handleProceedToLogin}
                title="Race Start (Enter)"
              >
                <i className="fas fa-flag-checkered"></i>
                <span>Race Start (Enter)</span>
              </button>
            )}
            <button
              type="button"
              className="btn-term-action"
              onClick={() => startPitStopSequence()}
              title="Replay"
            >
              <i className="fas fa-rotate-right"></i>
            </button>
            <button
              type="button"
              className="btn-term-action"
              onClick={onClose}
              title="Close"
            >
              <i className="fas fa-xmark"></i>
            </button>
          </div>
        </div>

        {/* MODE 1: Oracle Red Bull Racing F1 Pit Stop Experience */}
        {mode === 'pitstop' && (
          <div className="pitstop-arena">
            {/* Top Race & Telemetry Strip */}
            <div className="pitstop-hud-top">
              <div className="pitstop-race-status">
                <span className="race-pos-tag">🏆 P1 LEADER</span>
                <span className="race-lap-info">LAP 48/57 // GAP TO P2: +1.428s</span>
              </div>

              {/* 5-Bulb Gantry Pit Lights */}
              <div className="gantry-box" title="Pit Gantry Lights">
                <span className={`gantry-bulb ${gantryState === 'red' ? 'red' : ''}`}></span>
                <span className={`gantry-bulb ${gantryState === 'red' ? 'red' : ''}`}></span>
                <span className={`gantry-bulb ${gantryState === 'red' ? 'red' : ''}`}></span>
                <span className={`gantry-bulb ${gantryState === 'green' ? 'green' : ''}`}></span>
                <span className={`gantry-bulb ${gantryState === 'green' ? 'green' : ''}`}></span>
              </div>

              <div style={{ fontSize: '12px', color: '#82b1ff', fontFamily: 'var(--font-mono)' }}>
                <span>ORACLE RED BULL RACING RB20</span>
              </div>
            </div>

            {/* Main 3-Column Arena */}
            <div className="pitstop-grid">
              {/* 1. Left: Team Radio Card */}
              <div className="radio-hud-card">
                <div className="radio-header">
                  <div className="radio-channel-name">
                    <i className="fas fa-radio"></i>
                    <span>TEAM RADIO (CH-01)</span>
                  </div>
                  <div className="radio-equalizer">
                    <span className="radio-bar"></span>
                    <span className="radio-bar"></span>
                    <span className="radio-bar"></span>
                    <span className="radio-bar"></span>
                  </div>
                </div>

                <div className="radio-quote-box">
                  <div className="radio-speaker">
                    {phase === 'released' || phase === 'ready'
                      ? '🎙️ CHRISTIAN HORNER (PRINCIPAL)'
                      : '🎙️ GP (CHIEF RACE ENGINEER)'}
                  </div>
                  <div className="radio-message">
                    {phase === 'approaching' && '"Box now, Max! Soft compound ready. Hit your marks!"'}
                    {phase === 'jacking' && '"Car lifted! Old wheels off, slotting new tyres onto the hub!"'}
                    {phase === 'swapping' && '"Wheel guns spinning — torque fastening on all four corners!"'}
                    {(phase === 'released' || phase === 'ready') && `"${targetPitTime} SECONDS! Clean stop! Pit limiter off, hammer time, Max!"`}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2px 12px', fontSize: '11px', color: '#8e9192', fontFamily: 'var(--font-mono)' }}>
                  <span>TARGET: 2.0s ~ 4.0s</span>
                  <span style={{ color: '#00c853', fontWeight: 800 }}>AUDIO ACTIVE</span>
                </div>
              </div>

              {/* 2. Center: Authentic Red Bull Racing RB20 Livery & Direct Wheel Mounting HUD */}
              <div className={`car-chassis-stage ${jacksActive ? 'is-jacking' : ''} ${phase === 'released' || phase === 'ready' ? 'is-released' : ''}`}>
                <div className="chassis-wrapper">
                  {/* Authentic Red Bull Racing RB20 Car Livery from 레드불리버리.png */}
                  <img
                    src={rb20CarImage}
                    alt="Oracle Red Bull Racing RB20 Livery"
                    className="f1-car-real-image"
                  />

                  {/* 4 Realistic Wheels with Direct Mounting & "빙글빙글" Spin Animation */}
                  {/* Front-Left Wheel */}
                  <div className={`f1-wheel-wrapper fl ${phase === 'jacking' ? 'is-unmounting' : ''} ${phase === 'swapping' ? 'is-mounting is-spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'is-locked' : ''}`}>
                    <div className="f1-realistic-tyre">
                      <div className="f1-wheel-rim">
                        <div className="f1-wheel-spokes"></div>
                        <div className="f1-center-nut"></div>
                      </div>
                    </div>
                    <span className={`wheel-torque-badge ${phase === 'swapping' ? 'spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'locked' : ''}`}>
                      {phase === 'swapping' ? '⚡ FASTENING' : phase === 'released' || phase === 'ready' ? '✓ LOCKED' : 'ON HUB'}
                    </span>
                  </div>

                  {/* Front-Right Wheel */}
                  <div className={`f1-wheel-wrapper fr ${phase === 'jacking' ? 'is-unmounting' : ''} ${phase === 'swapping' ? 'is-mounting is-spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'is-locked' : ''}`}>
                    <div className="f1-realistic-tyre">
                      <div className="f1-wheel-rim">
                        <div className="f1-wheel-spokes"></div>
                        <div className="f1-center-nut"></div>
                      </div>
                    </div>
                    <span className={`wheel-torque-badge ${phase === 'swapping' ? 'spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'locked' : ''}`}>
                      {phase === 'swapping' ? '⚡ FASTENING' : phase === 'released' || phase === 'ready' ? '✓ LOCKED' : 'ON HUB'}
                    </span>
                  </div>

                  {/* Rear-Left Wheel */}
                  <div className={`f1-wheel-wrapper rl ${phase === 'jacking' ? 'is-unmounting' : ''} ${phase === 'swapping' ? 'is-mounting is-spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'is-locked' : ''}`}>
                    <div className="f1-realistic-tyre">
                      <div className="f1-wheel-rim">
                        <div className="f1-wheel-spokes"></div>
                        <div className="f1-center-nut"></div>
                      </div>
                    </div>
                    <span className={`wheel-torque-badge ${phase === 'swapping' ? 'spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'locked' : ''}`}>
                      {phase === 'swapping' ? '⚡ FASTENING' : phase === 'released' || phase === 'ready' ? '✓ LOCKED' : 'ON HUB'}
                    </span>
                  </div>

                  {/* Rear-Right Wheel */}
                  <div className={`f1-wheel-wrapper rr ${phase === 'jacking' ? 'is-unmounting' : ''} ${phase === 'swapping' ? 'is-mounting is-spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'is-locked' : ''}`}>
                    <div className="f1-realistic-tyre">
                      <div className="f1-wheel-rim">
                        <div className="f1-wheel-spokes"></div>
                        <div className="f1-center-nut"></div>
                      </div>
                    </div>
                    <span className={`wheel-torque-badge ${phase === 'swapping' ? 'spinning' : ''} ${phase === 'released' || phase === 'ready' ? 'locked' : ''}`}>
                      {phase === 'swapping' ? '⚡ FASTENING' : phase === 'released' || phase === 'ready' ? '✓ LOCKED' : 'ON HUB'}
                    </span>
                  </div>
                </div>

                {/* Jack Telemetry Status */}
                <div className="jack-status-hud">
                  <span>JACKS:</span>
                  <span className={`jack-badge ${jacksActive ? 'active' : ''}`}>
                    {jacksActive ? '⬆️ LIFTED' : phase === 'released' || phase === 'ready' ? '⬇️ RELEASED' : 'STANDBY'}
                  </span>
                  <span>WHEEL GUN:</span>
                  <span style={{ color: phase === 'swapping' ? '#ffd600' : phase === 'released' || phase === 'ready' ? '#00c853' : '#b0c4de', fontWeight: 800 }}>
                    {phase === 'swapping' ? '⚡ SPARK FASTENING...' : phase === 'released' || phase === 'ready' ? '✓ 100% TORQUE LOCKED' : 'STANDBY'}
                  </span>
                </div>
              </div>

              {/* 3. Right: Pit Stopwatch & Telemetry Card */}
              <div className="stopwatch-hud-card">
                <div className="stopwatch-label">
                  <i className="fas fa-stopwatch" style={{ color: '#db0a40', marginRight: '6px' }}></i>
                  <span>PIT STOP TIME</span>
                </div>

                <div className={`stopwatch-time-digits ${phase === 'released' || phase === 'ready' ? 'record-done' : ''}`}>
                  {stopwatchTime}s
                </div>

                {(phase === 'released' || phase === 'ready') ? (
                  <span className="stopwatch-record-badge">
                    ⚡ {targetPitTime}s FAST PIT STOP
                  </span>
                ) : (
                  <span style={{ fontSize: '11px', color: '#b0c4de', fontFamily: 'var(--font-mono)' }}>
                    TARGET: 2.0s ~ 4.0s
                  </span>
                )}

                <div className="pit-speed-strip">
                  <span>PIT SPEED:</span>
                  <span className="speed-number">{speedVal}</span>
                </div>
              </div>
            </div>

            {/* Bottom Action Area: Enter CTA or Race Start */}
            <div className="pitstop-bottom-bar">
              {phase === 'ready' ? (
                <div className="pitstop-enter-wrap">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffd600', fontSize: '13px', fontWeight: 800 }}>
                    <i className="fas fa-flag-checkered"></i>
                    <span>피트스탑 완료! {targetPitTime}초 달성</span>
                  </div>
                  <button
                    type="button"
                    className="btn-pitstop-enter"
                    id="btn-pitstop-enter-cta"
                    onClick={handleProceedToLogin}
                  >
                    <i className="fas fa-flag-checkered"></i>
                    <span>Race Start (Enter)</span>
                  </button>
                  <div className="enter-key-hint">
                    <kbd>Enter</kbd> 키를 누르거나 버튼을 누르면 사용자 인증 후 메인 화면으로 진입합니다.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#b0c4de' }}>
                    <span className="toss-loader-dot" style={{ background: '#db0a40' }}></span>
                    <span>피트스탑 진행 중... 타이어 교체 및 텔레메트리 동기화</span>
                  </div>
                  <button
                    type="button"
                    className="btn-pitstop-race-start"
                    onClick={handleProceedToLogin}
                    title="Race Start (Enter)"
                  >
                    <i className="fas fa-flag-checkered"></i>
                    <span>Race Start (Enter)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODE 2: Interactive TDS / Red Bull Login Simulation */}
        {mode === 'login' && (
          <div className="toss-login-panel">
            <div className="toss-login-card">
              <div className="toss-login-header">
                <div className="toss-login-icon-wrap">
                  <i className="fas fa-shield-halved"></i>
                </div>
                <h3 className="toss-login-title">보안 세션 인증 (Session Auth)</h3>
                <p className="toss-login-desc">
                  장자훈's Log 고성능 파이프라인 접속을 위한 인증을 진행합니다.
                </p>
              </div>

              {/* ID Field */}
              <div className="toss-form-group">
                <div className="toss-field-label">
                  <span>사용자 식별자 (USER ID)</span>
                  <span className="toss-field-tag">VISITOR #{visitorNumber}</span>
                </div>
                <div className={`toss-input-box ${focusedField === 'id' ? 'is-focused' : ''}`}>
                  <i className="fas fa-user toss-input-icon"></i>
                  <span className="toss-input-value">
                    {typedId}
                    {focusedField === 'id' && <span className="toss-typing-cursor"></span>}
                  </span>
                </div>
              </div>

              {/* Password Field */}
              <div className="toss-form-group">
                <div className="toss-field-label">
                  <span>보안 인증 토큰 (PASSWORD)</span>
                  <span className="toss-field-tag">AES-256 ENCRYPTED</span>
                </div>
                <div className={`toss-input-box ${focusedField === 'pw' ? 'is-focused' : ''}`}>
                  <i className="fas fa-lock toss-input-icon"></i>
                  <span className="toss-input-value" style={{ letterSpacing: '2px' }}>
                    {typedPw}
                    {focusedField === 'pw' && <span className="toss-typing-cursor"></span>}
                  </span>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="button"
                className={`btn-toss-login ${loginBtnState === 'pressed' ? 'is-pressed' : ''} ${
                  loginBtnState === 'success' ? 'is-success' : ''
                }`}
                onClick={triggerAutoLogin}
              >
                {loginBtnState === 'idle' && (
                  <>
                    <i className="fas fa-right-to-bracket"></i>
                    <span>로그인하기</span>
                  </>
                )}
                {loginBtnState === 'pressed' && (
                  <>
                    <i className="fas fa-right-to-bracket"></i>
                    <span>로그인하기</span>
                  </>
                )}
                {loginBtnState === 'verifying' && (
                  <div className="toss-loader-dots">
                    <span className="toss-loader-dot"></span>
                    <span className="toss-loader-dot"></span>
                    <span className="toss-loader-dot"></span>
                  </div>
                )}
                {loginBtnState === 'success' && (
                  <>
                    <i className="fas fa-check"></i>
                    <span>인증 성공! 입장합니다</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
