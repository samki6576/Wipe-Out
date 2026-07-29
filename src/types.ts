export type GameMode = 'campaign' | 'timeAttack' | 'practice' | 'survival';

export type GameState = 'intro' | 'playing' | 'paused' | 'levelClear' | 'gameOver' | 'gameWon';

export interface TargetSector {
  positionIndexFromRight: number; // 0 for Ones, 1 for Tens, 2 for Hundreds, etc.
  digitValue: number; // e.g. 7
  expectedWipeValue: number; // e.g. 70
  positionName: string; // "Tens"
  placeMultiplier: number; // 10
}

export interface DigitSectorInfo {
  id: string;
  digitValue: number;
  positionFromRight: number; // 0 = Ones, 1 = Tens, 2 = Hundreds...
  positionName: string;
  placeValue: number;
  isTarget: boolean;
  isPurged: boolean;
  displayValue: string;
}

export interface ScoreLog {
  id: string;
  timestamp: number;
  targetNumber: number;
  targetPosition: string;
  targetDigit: number;
  enteredValue: number;
  expectedValue: number;
  isCorrect: boolean;
  timeSpent: number;
  mode: GameMode;
}

export interface MissionStats {
  score: number;
  level: number;
  correctAnswers: number;
  totalAttempts: number;
  currentStreak: number;
  bestStreak: number;
  totalPurgedSectors: number;
  timeRemaining: number;
  rankTitle: string;
}

export interface SoundSettings {
  muted: boolean;
  sfxVolume: number;
  crtEffect: boolean;
}
