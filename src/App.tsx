import React, { useState, useEffect, useCallback } from 'react';
import {
  Shield,
  Volume2,
  VolumeX,
  HelpCircle,
  Zap,
  Award,
  Tv,
  Crosshair,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  GameMode,
  GameState,
  TargetSector,
  DigitSectorInfo,
  MissionStats,
} from './types';
import {
  generateRandomTarget,
  getRankTitle,
} from './utils/mathEngine';
import { soundEngine } from './utils/audio';

import { CRTOverlay } from './components/CRTOverlay';
import { ParticleCanvas } from './components/ParticleCanvas';
import { GlitchIntro } from './components/GlitchIntro';
import { DigitContainerPropsComponent } from './components/DigitContainer';
import { TacticalKeypad } from './components/TacticalKeypad';
import { TimerBar } from './components/TimerBar';
import { PlaceValueGuide } from './components/PlaceValueGuide';
import { MissionStatsModal } from './components/MissionStats';

export default function App() {
  // Game Setup & Settings
  const [gameState, setGameState] = useState<GameState>('intro');
  const [gameMode, setGameMode] = useState<GameMode>('campaign');
  const [customDigits, setCustomDigits] = useState<number | undefined>(undefined);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // Gameplay Progression & Scores
  const [level, setLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [correctAnswers, setCorrectAnswers] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wipeout_highscore');
      return saved ? parseInt(saved, 10) : 0;
    }
    return 0;
  });

  // Target Number & Digit Sectors
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [targetSector, setTargetSector] = useState<TargetSector | null>(null);
  const [digitSectors, setDigitSectors] = useState<DigitSectorInfo[]>([]);

  // Keypad & Feedback States
  const [currentInput, setCurrentInput] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isWrongAttempt, setIsWrongAttempt] = useState<boolean>(false);
  const [isCorrectAttempt, setIsCorrectAttempt] = useState<boolean>(false);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  // Timer States
  const [timeRemaining, setTimeRemaining] = useState<number>(30);
  const [maxTime, setMaxTime] = useState<number>(30);
  const [timeBonusNotice, setTimeBonusNotice] = useState<string | null>(null);

  // Particles
  const [burstTrigger, setBurstTrigger] = useState<{
    type: 'correct' | 'wrong' | 'victory';
    id: number;
  } | null>(null);

  // Sound sync
  useEffect(() => {
    soundEngine.muted = soundMuted;
  }, [soundMuted]);

  // Update High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('wipeout_highscore', score.toString());
    }
  }, [score, highScore]);

  // Generate target round
  const generateRound = useCallback((currentLvl: number, numDigits?: number) => {
    const { targetNumber: num, targetSector: target, digitSectors: sectors } =
      generateRandomTarget(currentLvl, numDigits);

    setTargetNumber(num);
    setTargetSector(target);
    setDigitSectors(sectors);
    setCurrentInput('');
    setIsProcessing(false);
    setIsWrongAttempt(false);
    setIsCorrectAttempt(false);
    setHintMessage(null);
  }, []);

  // Timer Tick Interval
  useEffect(() => {
    if (gameState !== 'playing' || gameMode === 'practice') return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          soundEngine.playGameOver();
          setGameState('gameOver');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, gameMode]);

  // Start New Game
  const handleStartGame = (mode: GameMode, digits?: number) => {
    setGameMode(mode);
    setCustomDigits(digits);
    setLevel(1);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectAnswers(0);
    setTotalAttempts(0);

    const initialTime = mode === 'timeAttack' ? 60 : 30;
    setTimeRemaining(initialTime);
    setMaxTime(initialTime);

    generateRound(1, digits);
    setGameState('playing');
  };

  // Keypad Handlers
  const handleKeyPress = (key: string) => {
    if (isProcessing || gameState !== 'playing') return;
    if (currentInput.length >= 10) return; // limit length
    setCurrentInput((prev) => (prev === '0' ? key : prev + key));
  };

  const handleBackspace = () => {
    if (isProcessing || gameState !== 'playing') return;
    setCurrentInput((prev) => (prev.length > 0 ? prev.slice(0, -1) : ''));
  };

  const handleClear = () => {
    if (isProcessing || gameState !== 'playing') return;
    setCurrentInput('');
  };

  // Execute Wipe Action
  const handleWipe = () => {
    if (isProcessing || gameState !== 'playing' || !currentInput || !targetSector)
      return;

    setIsProcessing(true);
    setTotalAttempts((prev) => prev + 1);

    const enteredValue = parseInt(currentInput, 10);
    const expectedValue = targetSector.expectedWipeValue;

    if (enteredValue === expectedValue) {
      // CORRECT ANSWER!
      soundEngine.playLaserWipe();
      soundEngine.playCorrectChime();

      setIsCorrectAttempt(true);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });

      // Calculate score points (Base + Level Multiplier + Streak Bonus)
      const points = 10 + level * 5 + streak * 2;
      setScore((prev) => prev + points);

      // Trigger Green Burst
      setBurstTrigger({ type: 'correct', id: Date.now() });

      // Mark sector as purged
      setDigitSectors((prev) =>
        prev.map((s) => (s.isTarget ? { ...s, isPurged: true } : s))
      );

      // Time bonus for Time Blitz mode
      if (gameMode === 'timeAttack') {
        setTimeRemaining((prev) => prev + 5);
        setTimeBonusNotice('+5s TIME BONUS!');
        setTimeout(() => setTimeBonusNotice(null), 1500);
      }

      const nextCorrect = correctAnswers + 1;
      setCorrectAnswers(nextCorrect);

      // Level Progression Check
      const requiredClears = gameMode === 'timeAttack' ? 999 : 3;
      if (nextCorrect >= requiredClears) {
        if (level >= 15 && gameMode === 'campaign') {
          setTimeout(() => {
            soundEngine.playLevelUp();
            setBurstTrigger({ type: 'victory', id: Date.now() });
            setGameState('gameWon');
          }, 1000);
        } else {
          setTimeout(() => {
            soundEngine.playLevelUp();
            setGameState('levelClear');
          }, 1000);
        }
      } else {
        // Next Round in same level
        setTimeout(() => {
          generateRound(level, customDigits);
        }, 1200);
      }
    } else {
      // INCORRECT ANSWER!
      soundEngine.playWrongBuzz();
      setIsWrongAttempt(true);
      setStreak(0);

      // Trigger Red Glitch Burst
      setBurstTrigger({ type: 'wrong', id: Date.now() });

      // Build Tactical Explanation Hint
      const explanation = `SYSTEM OVERLOAD! The '${targetSector.digitValue}' is in the ${targetSector.positionName} sector. Required wipe: ${targetSector.digitValue} × ${targetSector.placeMultiplier.toLocaleString()} = ${targetSector.expectedWipeValue.toLocaleString()}!`;
      setHintMessage(explanation);

      // Delay reset for retry
      setTimeout(() => {
        setIsWrongAttempt(false);
        setIsProcessing(false);
        setCurrentInput('');
      }, 2200);
    }
  };

  // Level Clear -> Next Level
  const handleNextLevel = () => {
    const nextLvl = level + 1;
    setLevel(nextLvl);
    setCorrectAnswers(0);

    const newTime = gameMode === 'timeAttack' ? 60 : Math.max(15, 35 - nextLvl);
    setTimeRemaining(newTime);
    setMaxTime(newTime);

    generateRound(nextLvl, customDigits);
    setGameState('playing');
  };

  // Retry Current Level
  const handleRetryLevel = () => {
    setCorrectAnswers(0);
    const newTime = gameMode === 'timeAttack' ? 60 : Math.max(15, 35 - level);
    setTimeRemaining(newTime);
    setMaxTime(newTime);

    generateRound(level, customDigits);
    setGameState('playing');
  };

  const currentRankTitle = getRankTitle(level, score);

  const missionStatsData: MissionStats = {
    score,
    level,
    correctAnswers,
    totalAttempts,
    currentStreak: streak,
    bestStreak,
    totalPurgedSectors: correctAnswers,
    timeRemaining,
    rankTitle: currentRankTitle,
  };

  return (
    <div className="relative min-h-screen w-full bg-[#05070a] text-[#00ff41] font-mono flex flex-col justify-between overflow-x-hidden select-none">
      {/* CRT Scanline Shader */}
      <CRTOverlay enabled={crtEnabled} />

      {/* Particle Effects Canvas */}
      <ParticleCanvas burstTrigger={burstTrigger} />

      {/* Header Bar */}
      <header className="w-full bg-[#05070a] border-b-2 border-[#00ff41] p-3 sm:p-4 sticky top-0 z-30 shadow-[0_0_15px_rgba(0,255,65,0.3)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo & Status */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#0a200f] border border-[#00ff41] text-[#00ff41]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-mono font-black text-xl sm:text-2xl text-white tracking-widest uppercase drop-shadow-[0_0_10px_#00ff41]">
                WIPEOUT
              </h1>
              <span className="text-[10px] font-mono text-[#00ff41]/80 block uppercase">
                {currentRankTitle} // SECTOR {level < 10 ? `0${level}` : level}
              </span>
            </div>
          </div>

          {/* Controls & Quick Info */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Score pill */}
            <div className="bg-[#0a200f]/40 border border-[#00ff41]/40 px-3 py-1.5 flex items-center space-x-2">
              <Award className="w-4 h-4 text-[#00ff41]" />
              <div className="font-mono text-xs">
                <span className="text-[#00ff41]/60 text-[10px] block">SCORE</span>
                <span className="font-bold text-white">{score}</span>
              </div>
            </div>

            {/* Streak pill */}
            <div className="hidden sm:flex bg-[#0a200f]/40 border border-[#00ff41]/40 px-3 py-1.5 items-center space-x-2">
              <Zap className="w-4 h-4 text-[#00ff41]" />
              <div className="font-mono text-xs">
                <span className="text-[#00ff41]/60 text-[10px] block">STREAK</span>
                <span className="font-bold text-[#00ff41]">{streak}x</span>
              </div>
            </div>

            {/* Toggle CRT */}
            <button
              onClick={() => setCrtEnabled(!crtEnabled)}
              className={`p-2 border transition-colors ${
                crtEnabled
                  ? 'bg-[#00ff41] text-[#05070a] border-[#00ff41]'
                  : 'bg-[#05070a] border-[#00ff41]/40 text-[#00ff41]/60'
              }`}
              title="Toggle CRT Shader Effect"
            >
              <Tv className="w-4 h-4" />
            </button>

            {/* Toggle Mute */}
            <button
              onClick={() => setSoundMuted(!soundMuted)}
              className="p-2 bg-[#0a200f]/40 border border-[#00ff41]/40 text-[#00ff41] hover:bg-[#00ff41]/20 transition-colors"
              title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Field Manual */}
            <button
              onClick={() => setIsHelpOpen(true)}
              className="p-2 bg-[#0a200f]/40 border border-[#00ff41]/40 hover:bg-[#00ff41]/20 text-[#00ff41] transition-colors flex items-center space-x-1"
              title="Field Manual"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="text-xs font-mono hidden md:inline">GUIDE</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 flex flex-col justify-center items-center relative z-10">
        {gameState === 'intro' ? (
          <GlitchIntro
            onStartGame={handleStartGame}
            onOpenHelp={() => setIsHelpOpen(true)}
            soundMuted={soundMuted}
            onToggleSound={() => setSoundMuted(!soundMuted)}
            highScore={highScore}
          />
        ) : (
          <div className="w-full flex flex-col items-center space-y-6">
            {/* Top Mission Prompt & Timer Bar */}
            <div className="w-full max-w-2xl space-y-3">
              {gameMode !== 'practice' && (
                <TimerBar
                  timeRemaining={timeRemaining}
                  maxTime={maxTime}
                  isActive={gameState === 'playing'}
                  timeBonusNotice={timeBonusNotice}
                />
              )}

              {/* Immersive Mission Briefing Header Banner */}
              <div
                className={`w-full p-4 border transition-all duration-300 font-mono shadow-[0_0_20px_rgba(0,255,65,0.1)] relative overflow-hidden ${
                  isWrongAttempt
                    ? 'bg-[#411010] border-[#ff4141] text-[#ff4141] shadow-[0_0_30px_#ff4141]'
                    : isCorrectAttempt
                    ? 'bg-[#0a200f] border-[#00ff41] text-[#00ff41] shadow-[0_0_30px_#00ff41]'
                    : 'bg-[#0a200f]/40 border-[#00ff41]/30 text-[#00ff41]'
                }`}
              >
                <div className="flex items-center justify-between mb-2 text-xs font-bold tracking-tighter uppercase">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-[#ff4141] animate-pulse rounded-full" />
                    <span className="text-[#00ff41]">Mission Briefing // Target sector</span>
                  </div>
                  <span className="text-[#00ff41]/60 text-[10px]">
                    SECTOR {level} // PROGRESS: {correctAnswers}/{gameMode === 'timeAttack' ? '∞' : 3}
                  </span>
                </div>

                {/* Directive Text */}
                {targetSector && (
                  <div className="text-center my-1">
                    <p className="text-xl sm:text-3xl font-black uppercase tracking-tight text-[#00ff41]">
                      PURGE THE{' '}
                      <span className="text-white underline decoration-[#00ff41] decoration-2">
                        {targetSector.positionName}
                      </span>{' '}
                      SECTOR
                    </p>
                    <p className="text-xs text-[#00ff41]/70 mt-1">
                      Target Digit Sector: "{targetSector.digitValue}". Isolate place value magnitude and wipe!
                    </p>
                  </div>
                )}

                {/* Hint / Explanation Message */}
                {hintMessage && (
                  <div className="mt-3 p-2.5 bg-[#411010]/80 border border-[#ff4141] text-xs font-mono text-[#ff4141] flex items-start space-x-2 animate-pulse">
                    <AlertCircle className="w-4 h-4 text-[#ff4141] shrink-0 mt-0.5" />
                    <span>{hintMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Digit Sector Containers Row */}
            <div className="w-full flex items-center justify-center py-2 overflow-x-auto">
              <div className="flex items-center space-x-2 sm:space-x-3 px-2">
                {digitSectors.map((sector) => (
                  <DigitContainerPropsComponent
                    key={sector.id}
                    digitInfo={sector}
                    isProcessing={isProcessing}
                    isWrong={isWrongAttempt}
                    isCorrect={isCorrectAttempt}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Keypad Input */}
            <div className="w-full">
              <TacticalKeypad
                currentInput={currentInput}
                onKeyPress={handleKeyPress}
                onBackspace={handleBackspace}
                onClear={handleClear}
                onWipe={handleWipe}
                isProcessing={isProcessing}
                disabled={gameState !== 'playing'}
              />
            </div>

            {/* Practice Helper / Give Up Buttons */}
            <div className="flex items-center justify-center space-x-3 text-xs font-mono">
              <button
                onClick={() => {
                  if (targetSector) {
                    setHintMessage(
                      `TACTICAL HINT: Multiply ${targetSector.digitValue} × ${targetSector.placeMultiplier.toLocaleString()} = ${targetSector.expectedWipeValue.toLocaleString()}`
                    );
                  }
                }}
                className="px-3 py-1.5 bg-[#0a200f]/40 hover:bg-[#00ff41]/20 border border-[#00ff41]/40 text-[#00ff41] transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#00ff41]" />
                <span>REQUEST HINT</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  setGameState('intro');
                }}
                className="px-3 py-1.5 bg-[#05070a] border border-[#00ff41]/30 text-[#00ff41]/60 hover:text-[#00ff41] hover:border-[#00ff41] transition-colors"
              >
                ABORT MISSION
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Field Manual Modal */}
      <PlaceValueGuide isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Mission Stats Overlay (Level Clear, Game Over, Game Won) */}
      {(gameState === 'levelClear' || gameState === 'gameOver' || gameState === 'gameWon') && (
        <MissionStatsModal
          type={gameState}
          stats={missionStatsData}
          onNextLevel={handleNextLevel}
          onRetry={handleRetryLevel}
          onMainMenu={() => setGameState('intro')}
        />
      )}

      {/* Footer */}
      <footer className="w-full bg-[#05070a] border-t border-[#00ff41]/30 p-3 text-center text-[#00ff41]/50 font-mono text-[11px] relative z-20">
        WIPEOUT: TACTICAL MATH PROTOCOL // IMMERSIVE UI OPERATIONAL
      </footer>
    </div>
  );
}

