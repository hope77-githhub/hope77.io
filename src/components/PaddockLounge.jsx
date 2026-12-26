import React, { useState, useEffect, useRef } from 'react';
import MiniDriver2D from './MiniDriver2D';
import { getVisitorSequence } from '../utils/visitorCounter';
import { useLanguage } from '../context/LanguageContext';

// Lowest y a driver may stand at: keeps the name tag above its head inside the arena
const MIN_Y = 56;
// Simulated drivers keep talking: stand low enough that the bubble fits above the head
const BUBBLE_MIN_Y = 96;

export default function PaddockLounge() {
  const { t, lang } = useLanguage();
  const visitorNum = getVisitorSequence();

  const arenaRef = useRef(null);
  const logContainerRef = useRef(null);
  const channelRef = useRef(null);

  // User character state
  const [myPos, setMyPos] = useState({ x: 230, y: 160 });
  const [direction, setDirection] = useState('right');
  const [isMoving, setIsMoving] = useState(false);
  const [isBoosted, setIsBoosted] = useState(false);
  const [mySpeech, setMySpeech] = useState('');
  const speechTimeoutRef = useRef(null);

  // Smooth Game Loop Refs (60fps continuous movement when holding keys)
  const myPosRef = useRef({ x: 230, y: 160 });
  const keysDownRef = useRef(new Set());
  const isBoostedRef = useRef(false);
  const lastBroadcastTimeRef = useRef(0);
  const lastLogMoveTimeRef = useRef(0);

  useEffect(() => {
    isBoostedRef.current = isBoosted;
  }, [isBoosted]);

  // Arena size (it shrinks on phones): keeps every driver and label inside it
  const [arenaSize, setArenaSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => setArenaSize({ w: arena.clientWidth, h: arena.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(arena);
    return () => ro.disconnect();
  }, []);

  // The game stands still while its field is outside the window
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) {
        keysDownRef.current.clear();
        setIsMoving(false);
      }
    });
    seen.observe(arenaRef.current);
    return () => seen.disconnect();
  }, []);
  const fitX = (x) => (arenaSize.w ? Math.max(30, Math.min(arenaSize.w - 30, x)) : x);
  const fitY = (y) => (arenaSize.h ? Math.max(MIN_Y, Math.min(arenaSize.h - 35, y)) : y);

  // Touch screens have no keyboard: show an on-screen pad instead of WASD / Space hints
  const [isTouch, setIsTouch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(hover: none) and (pointer: coarse)');
    const onChange = () => setIsTouch(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const actionKey = isTouch ? '●' : 'SPACE';
  const zoneKey = isTouch ? '[●]' : '[Space]';

  // On-screen pad: holding a direction works like holding the key
  const padPress = (key) => (e) => {
    e.preventDefault();
    keysDownRef.current.add(key);
  };
  const padRelease = (key) => () => {
    keysDownRef.current.delete(key);
  };

  // Other players (multi-tab sync + simulated paddock drivers)
  const [otherDrivers, setOtherDrivers] = useState({
    1: {
      id: 1,
      x: 440,
      y: 75,
      direction: 'left',
      isMoving: false,
      isBoosted: false,
      speech: '🏆 P1 포디움에서 대기 중!',
      customColor: { helmet: '#00264d', suit: '#001428' },
    },
    2: {
      id: 2,
      x: 80,
      y: 70,
      direction: 'right',
      isMoving: false,
      isBoosted: false,
      speech: '🔴 소프트 타이어 세팅 완료!',
      customColor: { helmet: '#003366', suit: '#001830' },
    },
  });

  // Chat input
  const [chatText, setChatText] = useState('');

  // Default filter is CHAT as requested
  const [logFilter, setLogFilter] = useState('CHAT');

  // Mini Log data (Initial logs)
  const [miniLogs, setMiniLogs] = useState([
    {
      id: 'init-chat-1',
      time: getCurrentTimeStr(),
      type: 'CHAT',
      user: '사용자 #1 (Verstappen)',
      isSelf: false,
      detail: '패독 라운지에 오신 걸 환영합니다!',
    },
    {
      id: 'init-chat-2',
      time: getCurrentTimeStr(),
      type: 'CHAT',
      user: '사용자 #2 (Checo)',
      isSelf: false,
      detail: isTouch ? '각 구역에서 ● 버튼을 누르면 액션이 발동돼요!' : '각 구역에서 스페이스바를 누르면 액션이 발동돼요!',
    },
    {
      id: 'init-join',
      time: getCurrentTimeStr(),
      type: 'JOIN',
      user: `사용자 #${visitorNum} (나)`,
      isSelf: true,
      detail: '패독 라운지에 접속했습니다. (WASD 또는 방향키로 이동)',
    },
  ]);

  function getCurrentTimeStr() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  // Append entry to mini log
  const addMiniLog = (type, user, detail, isSelf = false) => {
    setMiniLogs((prev) => {
      const next = [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          time: getCurrentTimeStr(),
          type,
          user,
          isSelf,
          detail,
        },
      ];
      // Keep max 60 logs
      if (next.length > 60) return next.slice(next.length - 60);
      return next;
    });
  };

  // Determine current active zone based on position
  const getActiveZone = (x, y) => {
    const arena = arenaRef.current;
    const w = arena ? arena.clientWidth : 540;
    const h = arena ? arena.clientHeight : 360;

    // 1. Pit Box (Top-Left)
    if (x <= 155 && y <= 125) {
      return {
        id: 'pitbox',
        name: '🔴 1번 피트 박스',
        prompt: '피트스탑 타이어 교체',
      };
    }
    // 2. P1 Winner Podium (Top-Right)
    if (x >= w - 155 && y <= 125) {
      return {
        id: 'podium',
        name: '🏆 P1 우승 포디움',
        prompt: '포디움 점령하기',
      };
    }
    // 3. Turbo Booster Pad (Bottom-Right)
    if (x >= w - 155 && y >= h - 145) {
      return {
        id: 'booster',
        name: '⚡ 터보 부스터 존',
        prompt: '터보 부스터 발동',
      };
    }
    // 4. Pit Wall Lounge (Bottom-Left)
    if (x <= 155 && y >= h - 145) {
      return {
        id: 'pitwall',
        name: '📡 핏 월 라운지',
        prompt: '피트 크루 하이파이브',
      };
    }

    return null;
  };

  const currentZone = getActiveZone(myPos.x, myPos.y);

  // Auto-scroll mini log to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [miniLogs, logFilter]);

  // Setup BroadcastChannel for real-time multi-tab communication
  useEffect(() => {
    let bc = null;
    try {
      bc = new BroadcastChannel('redbull_paddock_sync');
      channelRef.current = bc;

      // Announce entry
      bc.postMessage({
        type: 'JOIN',
        userNum: visitorNum,
        x: myPos.x,
        y: myPos.y,
      });

      bc.onmessage = (e) => {
        const msg = e.data;
        if (!msg || msg.userNum === visitorNum) return;

        if (msg.type === 'JOIN') {
          addMiniLog('JOIN', `사용자 #${msg.userNum}`, '다른 탭에서 패독에 입장했습니다.', false);
          setOtherDrivers((prev) => ({
            ...prev,
            [msg.userNum]: {
              id: msg.userNum,
              x: msg.x || 200,
              y: msg.y || 160,
              direction: 'left',
              isMoving: false,
              isBoosted: false,
              speech: '👋 안녕하세요!',
            },
          }));
        } else if (msg.type === 'MOVE') {
          // Update avatar position only; do NOT add other users' movements to private MOVE log
          setOtherDrivers((prev) => ({
            ...prev,
            [msg.userNum]: {
              ...prev[msg.userNum],
              id: msg.userNum,
              x: msg.x,
              y: msg.y,
              direction: msg.direction || 'left',
              isMoving: true,
              isBoosted: !!msg.isBoosted,
            },
          }));
        } else if (msg.type === 'CHAT') {
          setOtherDrivers((prev) => ({
            ...prev,
            [msg.userNum]: {
              ...prev[msg.userNum],
              speech: msg.text,
            },
          }));
          addMiniLog('CHAT', `사용자 #${msg.userNum}`, `"${msg.text}"`, false);
        } else if (msg.type === 'BOOST') {
          setOtherDrivers((prev) => ({
            ...prev,
            [msg.userNum]: {
              ...prev[msg.userNum],
              isBoosted: true,
            },
          }));
          addMiniLog('EVENT', `사용자 #${msg.userNum}`, '⚡ 터보 부스터 가동!', false);
        }
      };
    } catch (err) {
      console.warn('BroadcastChannel not supported', err);
    }

    return () => {
      if (bc) {
        try {
          bc.close();
        } catch (_) {}
      }
    };
  }, [visitorNum]);

  // Periodic subtle life for simulated drivers (when alone)
  useEffect(() => {
    const interval = setInterval(() => {
      setOtherDrivers((prev) => {
        const next = { ...prev };
        const targetId = Math.random() > 0.5 ? 1 : 2;
        if (next[targetId]) {
          const dx = (Math.random() - 0.5) * 40;
          const dy = (Math.random() - 0.5) * 30;
          const newX = Math.max(50, Math.min(500, next[targetId].x + dx));
          const newY = Math.max(50, Math.min(300, next[targetId].y + dy));
          next[targetId] = {
            ...next[targetId],
            x: newX,
            y: newY,
            direction: dx < 0 ? 'left' : 'right',
            isMoving: true,
          };
        }
        return next;
      });

      setTimeout(() => {
        setOtherDrivers((prev) => {
          const next = { ...prev };
          Object.keys(next).forEach((k) => {
            next[k] = { ...next[k], isMoving: false };
          });
          return next;
        });
      }, 400);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  // Spacebar Interaction Trigger (Triggered when standing in a zone and pressing Spacebar)
  const handleSpacebarAction = () => {
    const currentPos = myPosRef.current;
    const zone = getActiveZone(currentPos.x, currentPos.y);

    if (zone?.id === 'podium') {
      // 1. P1 Podium Celebration
      const shout = '🏆 P1 우승 포디움 점령! 샴페인 세레머니!';
      setMySpeech(shout);
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = setTimeout(() => setMySpeech(''), 4500);

      addMiniLog('EVENT', `사용자 #${visitorNum} (나)`, '🏆 [P1 우승 포디움]을 점령했습니다! (Space)', true);

      if (channelRef.current) {
        channelRef.current.postMessage({
          type: 'CHAT',
          userNum: visitorNum,
          text: shout,
        });
      }
    } else if (zone?.id === 'booster') {
      // 2. Turbo Boost Activation
      setIsBoosted(true);
      const shout = '⚡ 터보 부스터 최대 출력 가동! (속도 2배)';
      setMySpeech(shout);
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = setTimeout(() => setMySpeech(''), 4500);

      addMiniLog('EVENT', `사용자 #${visitorNum} (나)`, '⚡ [터보 부스터 존]에서 부스터를 발동했습니다! (Space)', true);

      if (channelRef.current) {
        channelRef.current.postMessage({
          type: 'BOOST',
          userNum: visitorNum,
        });
      }

      setTimeout(() => {
        setIsBoosted(false);
      }, 4000);
    } else if (zone?.id === 'pitbox') {
      // 3. Pit Box Tyre Change
      const shout = '🔴 소프트 타이어 체결 완료! 1.82s 박스 아웃!';
      setMySpeech(shout);
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = setTimeout(() => setMySpeech(''), 4500);

      addMiniLog('EVENT', `사용자 #${visitorNum} (나)`, '🔴 [1번 피트 박스]에서 타이어를 교체했습니다! (Space)', true);

      if (channelRef.current) {
        channelRef.current.postMessage({
          type: 'CHAT',
          userNum: visitorNum,
          text: shout,
        });
      }
    } else if (zone?.id === 'pitwall') {
      // 4. Pit Wall High-Five
      const shout = '🤝 피트 크루 & 전략팀과 하이파이브!';
      setMySpeech(shout);
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = setTimeout(() => setMySpeech(''), 4500);

      addMiniLog('EVENT', `사용자 #${visitorNum} (나)`, '🤝 [핏 월 라운지]에서 크루와 하이파이브를 나눴습니다! (Space)', true);

      if (channelRef.current) {
        channelRef.current.postMessage({
          type: 'CHAT',
          userNum: visitorNum,
          text: shout,
        });
      }
    } else {
      // 5. Open Paddock cheer
      const shout = '🏎️ 부르릉! 레이스 질주 준비 완료!';
      setMySpeech(shout);
      if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = setTimeout(() => setMySpeech(''), 4500);

      addMiniLog('EVENT', `사용자 #${visitorNum} (나)`, '🏎️ 패독에서 엔진 레브를 올렸습니다. (Space)', true);

      if (channelRef.current) {
        channelRef.current.postMessage({
          type: 'CHAT',
          userNum: visitorNum,
          text: shout,
        });
      }
    }
  };

  // Keyboard navigation & Spacebar listener (Continuous 60fps Game Loop)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // The keys are the game's only while the focus is in it. Elsewhere they scroll the page,
      // and Ctrl+A, Ctrl+S and the like always stay the browser's
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!e.target.closest?.('#paddock-lounge')) return;
      // Don't intercept if user is typing in chat input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (
        key === 'arrowup' ||
        key === 'w' ||
        key === 'arrowdown' ||
        key === 's' ||
        key === 'arrowleft' ||
        key === 'a' ||
        key === 'arrowright' ||
        key === 'd'
      ) {
        e.preventDefault();
        keysDownRef.current.add(key);
      } else if (e.code === 'Space' || e.key === ' ') {
        // A focused button keeps its own Space key
        if (e.target.closest('button, a, summary, [role="button"]')) return;
        e.preventDefault();
        handleSpacebarAction();
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      keysDownRef.current.delete(key);
    };

    const handleBlur = () => {
      keysDownRef.current.clear();
      setIsMoving(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [visitorNum]);

  // Continuous 60fps Movement Loop via requestAnimationFrame
  useEffect(() => {
    if (!inView) return undefined;
    let animId = null;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05); // cap at 50ms
      lastTime = currentTime;

      const keys = keysDownRef.current;
      let dx = 0;
      let dy = 0;

      if (keys.has('arrowup') || keys.has('w')) dy -= 1;
      if (keys.has('arrowdown') || keys.has('s')) dy += 1;
      if (keys.has('arrowleft') || keys.has('a')) dx -= 1;
      if (keys.has('arrowright') || keys.has('d')) dx += 1;

      if (dx !== 0 || dy !== 0) {
        // Diagonal normalization
        if (dx !== 0 && dy !== 0) {
          dx *= 0.7071;
          dy *= 0.7071;
        }

        const speed = isBoostedRef.current ? 340 : 180;
        const arena = arenaRef.current;
        const w = arena ? arena.clientWidth : 540;
        const h = arena ? arena.clientHeight : 360;

        const currentPos = myPosRef.current;
        const nextX = Math.max(30, Math.min(w - 30, currentPos.x + dx * speed * dt));
        const nextY = Math.max(MIN_Y, Math.min(h - 35, currentPos.y + dy * speed * dt));

        myPosRef.current = { x: nextX, y: nextY };
        setMyPos({ x: nextX, y: nextY });

        if (dx < 0) setDirection('left');
        else if (dx > 0) setDirection('right');

        setIsMoving(true);

        const now = Date.now();
        // Broadcast sync to other tabs (throttled to 75ms)
        if (now - lastBroadcastTimeRef.current > 75) {
          if (channelRef.current) {
            channelRef.current.postMessage({
              type: 'MOVE',
              userNum: visitorNum,
              x: nextX,
              y: nextY,
              direction: dx < 0 ? 'left' : 'right',
              isBoosted: isBoostedRef.current,
            });
          }
          lastBroadcastTimeRef.current = now;
        }

        // Private movement log (throttled to 1400ms while continuously walking)
        if (now - lastLogMoveTimeRef.current > 1400) {
          const zone = getActiveZone(nextX, nextY);
          const zoneLabel = zone ? `[${zone.name}]` : '[패독 그라운드]';
          addMiniLog(
            'MOVE',
            `사용자 #${visitorNum} (나)`,
            `(X: ${Math.round(nextX)}, Y: ${Math.round(nextY)}) ${zoneLabel} 구역으로 이동 중`,
            true
          );
          lastLogMoveTimeRef.current = now;
        }
      } else {
        setIsMoving(false);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [visitorNum, inView]);

  // Submit chat message
  const handleSendChat = (e) => {
    if (e) e.preventDefault();
    const trimmed = chatText.trim();
    if (!trimmed) return;

    setMySpeech(trimmed);
    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setMySpeech('');
    }, 4500);

    addMiniLog('CHAT', `사용자 #${visitorNum} (나)`, `"${trimmed}"`, true);

    if (channelRef.current) {
      channelRef.current.postMessage({
        type: 'CHAT',
        userNum: visitorNum,
        text: trimmed,
      });
    }

    setChatText('');
  };

  // Quick shout button action
  const handleQuickShout = (text) => {
    setMySpeech(text);
    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setMySpeech('');
    }, 4500);

    addMiniLog('CHAT', `사용자 #${visitorNum} (나)`, `"${text}"`, true);

    if (channelRef.current) {
      channelRef.current.postMessage({
        type: 'CHAT',
        userNum: visitorNum,
        text,
      });
    }
  };

  // Clear mini log
  const handleClearLog = () => {
    setMiniLogs([]);
  };

  // Filtered mini logs (Private MOVE: only current player's movements)
  const filteredLogs = miniLogs.filter((log) => {
    if (logFilter === 'CHAT') {
      return log.type === 'CHAT';
    }
    if (logFilter === 'MOVE') {
      // Private: only show the currently controlled player's movements
      return log.type === 'MOVE' && log.isSelf;
    }
    if (logFilter === 'EVENT') {
      return log.type === 'EVENT' || log.type === 'BOOST' || log.type === 'JOIN';
    }
    // ALL: Show events, chats, and private movements
    if (log.type === 'MOVE') return log.isSelf;
    return true;
  });

  return (
    <section className="paddock-section band-light" id="paddock-lounge">
      <div className="band-inner">
        {/* Section Header */}
        <div className="paddock-header-wrap">
          <div className="paddock-title-group">
            <div className="paddock-title-row">
              <h2 className="paddock-title">
                <i className="fas fa-gamepad"></i>
                <span>Red Bull Paddock Lounge</span>
              </h2>
              <span className="chip chip-info">2D MINI PLAYGROUND</span>
              <span className="chip chip-secondary">VISITOR #{visitorNum}</span>
            </div>
            <p className="paddock-desc">
              {isTouch
                ? t(
                    '방향 패드로 2D 미니 드라이버를 움직이고, 구역에서 ● 버튼을 눌러 액션을 실행해 보세요!',
                    'Move your 2D mini driver with the pad. In a zone, tap ● to activate its action!'
                  )
                : t(
                    '경기장을 누르면 키보드로 움직일 수 있습니다. WASD 또는 방향키로 이동하고, 구역에서 스페이스바를 누르면 액션이 실행됩니다.',
                    'Click the field to use the keyboard. Move with WASD or the arrow keys, and press Space in a zone for its action.'
                  )}
            </p>
          </div>

          <div className="paddock-chips">
            <span className="chip chip-success">
              <i className="fas fa-users" style={{ marginRight: '4px' }}></i>
              실시간 접속 드라이버 {1 + Object.keys(otherDrivers).length}명
            </span>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="paddock-grid">
          {/* Column 1: 2D Interactive Paddock Canvas Arena (Keyboard Only) */}
          <div className="paddock-arena-card">
            {/* Arena Top Telemetry Bar */}
            <div className="arena-top-bar">
              <div className="arena-status-indicator">
                <span className="live-pulse-dot"></span>
                <span>PADDOCK LIVE // {isTouch ? 'TOUCH' : 'KEYBOARD'}</span>
              </div>
              {isTouch ? (
                <div className="arena-controls-hint">
                  <span>조작: 아래 방향 패드 &amp;</span>
                  <kbd>●</kbd>
                  <span>액션</span>
                </div>
              ) : (
                <div className="arena-controls-hint">
                  <span>조작:</span>
                  <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
                  <span>/</span>
                  <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd>
                  <span>&amp;</span>
                  <kbd>SPACE</kbd>
                  <span>액션</span>
                </div>
              )}
            </div>

            {/* Walkable Floor (Keyboard Controlled Only — No mouse-click movement) */}
            <div
              className="paddock-arena-canvas"
              ref={arenaRef}
              tabIndex={0}
              role="application"
              aria-label={t(
                '미니게임 경기장. WASD 또는 방향키로 움직이고 스페이스바로 액션을 실행합니다.',
                'Mini game field. Move with WASD or the arrow keys, and press Space for an action.'
              )}
              title={isTouch ? undefined : t('누르면 키보드로 움직일 수 있습니다', 'Click to use the keyboard')}
            >
              {/* Floor Zone 1: Pit Box (Top-Left) */}
              <div className={`paddock-zone zone-pitbox ${currentZone?.id === 'pitbox' ? 'is-active' : ''}`}>
                <span>🔴 1번 피트 박스</span>
                <span className="zone-action-hint">{zoneKey} 타이어 교체</span>
              </div>

              {/* Floor Zone 2: P1 Winner Podium (Top-Right) */}
              <div className={`paddock-zone zone-podium ${currentZone?.id === 'podium' ? 'is-active' : ''}`}>
                <span>🏆 P1 포디움</span>
                <span className="zone-action-hint">{zoneKey} 포디움 점령</span>
              </div>

              {/* Floor Zone 3: Turbo Booster (Bottom-Right) */}
              <div className={`paddock-zone zone-booster ${currentZone?.id === 'booster' ? 'is-active' : ''}`}>
                <span>⚡ 터보 부스터</span>
                <span className="zone-action-hint">{zoneKey} 2배 속도</span>
              </div>

              {/* Floor Zone 4: Pit Wall Lounge (Bottom-Left) */}
              <div className={`paddock-zone zone-pitwall ${currentZone?.id === 'pitwall' ? 'is-active' : ''}`}>
                <span>📡 핏 월 라운지</span>
                <span className="zone-action-hint">{zoneKey} 하이파이브</span>
              </div>

              {/* Center Pit Wall Marker & Chequered Line */}
              <div className="zone-telemetry-center">ORACLE RB20</div>
              <div className="zone-chequered-line"></div>

              {/* Other Drivers (Simulated & Multi-tab Sync) */}
              {Object.values(otherDrivers).map((drv) => (
                <MiniDriver2D
                  key={drv.id}
                  x={fitX(drv.x)}
                  y={fitY(drv.speech ? Math.max(BUBBLE_MIN_Y, drv.y) : drv.y)}
                  arenaWidth={arenaSize.w}
                  direction={drv.direction}
                  isMoving={drv.isMoving}
                  isBoosted={drv.isBoosted}
                  isSelf={false}
                  visitorNum={drv.id}
                  speech={drv.speech}
                  customColor={drv.customColor}
                />
              ))}

              {/* My 2D Character (With Spacebar Interaction Prompt) */}
              <MiniDriver2D
                x={myPos.x}
                y={myPos.y}
                direction={direction}
                isMoving={isMoving}
                isBoosted={isBoosted}
                isSelf={true}
                visitorNum={visitorNum}
                speech={mySpeech}
                interactionPrompt={currentZone ? currentZone.prompt : null}
                arenaWidth={arenaSize.w}
                actionKey={actionKey}
              />
            </div>

            {/* Touch screens: direction pad + action button under the floor */}
            {isTouch && (
              <div className="arena-touchpad">
                <div className="touchpad-dpad" role="group" aria-label="방향 패드">
                  {[
                    ['arrowup', 'up', 'fa-caret-up', '위'],
                    ['arrowleft', 'left', 'fa-caret-left', '왼쪽'],
                    ['arrowdown', 'down', 'fa-caret-down', '아래'],
                    ['arrowright', 'right', 'fa-caret-right', '오른쪽'],
                  ].map(([key, pos, icon, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`touchpad-btn touchpad-${pos}`}
                      aria-label={label}
                      onPointerDown={padPress(key)}
                      onPointerUp={padRelease(key)}
                      onPointerCancel={padRelease(key)}
                      onPointerLeave={padRelease(key)}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <i className={`fas ${icon}`} aria-hidden="true"></i>
                    </button>
                  ))}
                </div>
                <span className="touchpad-zone">{currentZone ? currentZone.name : '패독 그라운드'}</span>
                <button type="button" className="touchpad-action" onClick={handleSpacebarAction}>
                  <span aria-hidden="true">●</span>
                  <span>액션</span>
                </button>
              </div>
            )}
          </div>

          {/* Column 2: Chat & Zone Mission Guide + mini log */}
          <div className="paddock-controls-card">
            {/* 1. Chat Form */}
            <form className="paddock-chat-form" onSubmit={handleSendChat}>
              <input
                type="text"
                className="paddock-chat-input"
                placeholder={isTouch ? `사용자 #${visitorNum} (나)로 메시지 입력` : `사용자 #${visitorNum} (나)로 메시지 입력 후 Enter`}
                value={chatText}
                maxLength={45}
                onChange={(e) => setChatText(e.target.value)}
              />
              <button type="submit" className="btn-paddock-send">
                <i className="fas fa-paper-plane"></i>
                <span>전송</span>
              </button>
            </form>

            {/* 2. Spacebar Zone Mission Guide (Keyboard Interactive instead of mouse clicking) */}
            <div className="paddock-zone-guide">
              <div className="zone-guide-header">
                {isTouch ? (
                  <span>구역 이동 후 <kbd>●</kbd> 버튼을 누르면 액션 실행</span>
                ) : (
                  <span>구역 이동 후 <kbd>SPACE</kbd> 키를 누르면 액션 실행</span>
                )}
                <span className="zone-guide-how">🎮 {isTouch ? 'TOUCH' : 'KEYBOARD'} ACTION</span>
              </div>
              <div className="zone-guide-grid">
                <div className={`zone-guide-item ${currentZone?.id === 'podium' ? 'is-current' : ''}`}>
                  <span className="zone-guide-item-title">🏆 P1 포디움</span>
                  <span className="zone-guide-item-desc">우측 상단 → 포디움 점령</span>
                </div>
                <div className={`zone-guide-item ${currentZone?.id === 'booster' ? 'is-current' : ''}`}>
                  <span className="zone-guide-item-title">⚡ 터보 부스터</span>
                  <span className="zone-guide-item-desc">우측 하단 → 4초간 2배 속도</span>
                </div>
                <div className={`zone-guide-item ${currentZone?.id === 'pitbox' ? 'is-current' : ''}`}>
                  <span className="zone-guide-item-title">🔴 1번 피트 박스</span>
                  <span className="zone-guide-item-desc">좌측 상단 → 타이어 교체</span>
                </div>
                <div className={`zone-guide-item ${currentZone?.id === 'pitwall' ? 'is-current' : ''}`}>
                  <span className="zone-guide-item-title">📡 핏 월 라운지</span>
                  <span className="zone-guide-item-desc">좌측 하단 → 크루 하이파이브</span>
                </div>
              </div>

              {/* Quick Speech Chips */}
              <div className="quick-chips-row" style={{ marginTop: '4px' }}>
                <button
                  type="button"
                  className="btn-quick-chip"
                  onClick={() => handleQuickShout('👋 안녕하세요!')}
                >
                  👋 "안녕하세요!"
                </button>
                <button
                  type="button"
                  className="btn-quick-chip"
                  onClick={() => handleQuickShout('🏎️ 엔진 스타트! 부르릉')}
                >
                  🏎️ "엔진 스타트!"
                </button>
                <button
                  type="button"
                  className="btn-quick-chip"
                  onClick={() => handleQuickShout('🔥 피트스탑 1.82s 완료!')}
                >
                  🔥 "1.82s 피트스탑!"
                </button>
              </div>
            </div>

            {/* 3. mini log (Default screen: CHAT, Private MOVE) */}
            <div className="paddock-minilog-wrap">
              <div className="minilog-header">
                <div className="minilog-title">
                  <i className="fas fa-terminal"></i>
                  <span>mini log</span>
                </div>
                <div className="minilog-filters">
                  {['CHAT', 'MOVE', 'EVENT', 'ALL'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`btn-log-filter ${logFilter === f ? 'active' : ''}`}
                      onClick={() => setLogFilter(f)}
                    >
                      {f === 'MOVE' ? 'MOVE (PRIVATE)' : f}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="minilog-clear-btn"
                    onClick={handleClearLog}
                    title="로그 비우기"
                  >
                    <i className="fas fa-trash-can"></i>
                  </button>
                </div>
              </div>

              {/* Scrolling Log Body */}
              <div className="minilog-body" ref={logContainerRef}>
                {filteredLogs.length === 0 ? (
                  <div style={{ color: '#8e9192', textAlign: 'center', padding: '16px 0' }}>
                    {logFilter === 'MOVE'
                      ? `기록된 내 이동 로그가 없습니다. (${isTouch ? '방향 패드' : 'WASD 또는 방향키'}로 이동해보세요)`
                      : logFilter === 'CHAT'
                      ? '기록된 채팅 메시지가 없습니다. 상단에서 메시지를 입력해보세요!'
                      : '기록된 활동 로그가 없습니다.'}
                  </div>
                ) : (
                  filteredLogs.map((log) => (
                    <div key={log.id} className="minilog-row">
                      <span className="log-time">{log.time}</span>
                      <span
                        className={`log-badge-mini ${
                          log.type === 'MOVE'
                            ? 'badge-move'
                            : log.type === 'CHAT'
                            ? 'badge-chat'
                            : log.type === 'BOOST'
                            ? 'badge-boost'
                            : log.type === 'JOIN'
                            ? 'badge-join'
                            : 'badge-event'
                        }`}
                      >
                        [{log.type}]
                      </span>
                      <span className="log-user-name">{log.user}:</span>
                      <span className={`log-detail ${log.type === 'CHAT' ? 'chat-msg' : ''}`}>
                        {log.detail}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
