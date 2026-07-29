import { DigitSectorInfo, TargetSector } from '../types';

export const PLACE_VALUE_NAMES = [
  'Ones',
  'Tens',
  'Hundreds',
  'Thousands',
  'Ten-Thousands',
  'Hundred-Thousands',
  'Millions',
  'Ten-Millions',
];

export const PLACE_VALUE_MULTIPLIERS = [
  1,
  10,
  100,
  1000,
  10000,
  100000,
  1000000,
  10000000,
];

export function getPlaceValueName(positionFromRight: number): string {
  if (positionFromRight < PLACE_VALUE_NAMES.length) {
    return PLACE_VALUE_NAMES[positionFromRight];
  }
  return `10^${positionFromRight}`;
}

export function getPlaceValueMultiplier(positionFromRight: number): number {
  if (positionFromRight < PLACE_VALUE_MULTIPLIERS.length) {
    return PLACE_VALUE_MULTIPLIERS[positionFromRight];
  }
  return Math.pow(10, positionFromRight);
}

export function getNumDigitsForLevel(level: number, customDigits?: number): number {
  if (customDigits && customDigits >= 3 && customDigits <= 8) {
    return customDigits;
  }
  if (level <= 3) return 3; // 100 - 999
  if (level <= 6) return 4; // 1,000 - 9,999
  if (level <= 9) return 5; // 10,000 - 99,999
  if (level <= 12) return 6; // 100,000 - 999,999
  if (level <= 15) return 7; // 1,000,000 - 9,999,999
  return 8; // 10,000,000 - 99,999,999
}

export function generateRandomTarget(level: number, customDigits?: number): {
  targetNumber: number;
  targetSector: TargetSector;
  digitSectors: DigitSectorInfo[];
} {
  const numDigits = getNumDigitsForLevel(level, customDigits);
  const min = Math.pow(10, numDigits - 1);
  const max = Math.pow(10, numDigits) - 1;

  // Generate target number ensuring no all zero digits
  let targetNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  
  // Choose position to target (ensure the digit at target position is non-zero, e.g. 1-9)
  const numStr = targetNumber.toString();
  const nonZeroPositions: number[] = [];
  
  for (let i = 0; i < numStr.length; i++) {
    const digitVal = parseInt(numStr[i], 10);
    const posFromRight = numStr.length - 1 - i;
    if (digitVal > 0) {
      nonZeroPositions.push(posFromRight);
    }
  }

  // Fallback if somehow no non-zero (should be impossible for min > 0)
  let targetPosition = 0;
  if (nonZeroPositions.length > 0) {
    targetPosition = nonZeroPositions[Math.floor(Math.random() * nonZeroPositions.length)];
  } else {
    // If number was e.g. 100, enforce target on 1
    targetNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    targetPosition = numStr.length - 1;
  }

  const targetDigit = getDigitAtPosition(targetNumber, targetPosition);
  const multiplier = getPlaceValueMultiplier(targetPosition);
  const expectedWipeValue = targetDigit * multiplier;

  const targetSector: TargetSector = {
    positionIndexFromRight: targetPosition,
    digitValue: targetDigit,
    expectedWipeValue,
    positionName: getPlaceValueName(targetPosition),
    placeMultiplier: multiplier,
  };

  const digitSectors = buildDigitSectors(targetNumber, targetPosition);

  return { targetNumber, targetSector, digitSectors };
}

export function getDigitAtPosition(number: number, positionFromRight: number): number {
  const numStr = number.toString();
  const index = numStr.length - 1 - positionFromRight;
  if (index < 0 || index >= numStr.length) return 0;
  return parseInt(numStr[index], 10);
}

export function buildDigitSectors(number: number, targetPositionFromRight: number): DigitSectorInfo[] {
  const numStr = number.toString();
  const sectors: DigitSectorInfo[] = [];

  for (let i = 0; i < numStr.length; i++) {
    const digitVal = parseInt(numStr[i], 10);
    const posFromRight = numStr.length - 1 - i;
    const isTarget = posFromRight === targetPositionFromRight;

    sectors.push({
      id: `sector-${i}-${posFromRight}-${digitVal}`,
      digitValue: digitVal,
      positionFromRight: posFromRight,
      positionName: getPlaceValueName(posFromRight),
      placeValue: getPlaceValueMultiplier(posFromRight),
      isTarget,
      isPurged: false,
      displayValue: digitVal.toString(),
    });
  }

  return sectors;
}

export function formatNumberWithCommas(num: number): string {
  return num.toLocaleString();
}

export function getRankTitle(level: number, score: number): string {
  if (level >= 15 || score >= 2500) return 'QUANTUM TACTICIAN';
  if (level >= 12 || score >= 1800) return 'CYBER SENTINEL';
  if (level >= 9 || score >= 1200) return 'MASTER PURGER';
  if (level >= 6 || score >= 700) return 'SECTOR SPECIALIST';
  if (level >= 3 || score >= 300) return 'CADET PURGER';
  return 'NOVICE OPERATOR';
}
