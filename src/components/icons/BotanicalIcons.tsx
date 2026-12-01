import React from 'react';
import type { CropType } from '@/types/seed';

interface IconProps {
  className?: string;
}

export function YieldSproutIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 28V14" />
      <path d="M18 17C18 11.5 23 8 29 8.5C28.5 14.5 24 18 18 17Z" />
      <path d="M18 20C18 15 13 11.5 7 12C7.5 17.5 12 21 18 20Z" />
      <path d="M9 28.5C11.8 26.8 14.8 26 18 26C21.2 26 24.2 26.8 27 28.5" />
      <path d="M6 30.5H30" />
    </svg>
  );
}

export function DiseaseShieldIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 5L29 9.5V17.5C29 24.6 24.2 29.8 18 31.8C11.8 29.8 7 24.6 7 17.5V9.5L18 5Z" />
      <path d="M13.5 18.2L16.6 21.3L22.8 14.8" />
    </svg>
  );
}

export function AdaptabilityGlobeIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* 3-leaf plant rising from layered field hills matching reference */}
      <path d="M18 25V12" />
      <path d="M18 13C15.8 9.2 18 5.5 18 5.5C18 5.5 20.2 9.2 18 13Z" />
      <path d="M18 18C18 13.5 22.8 10.5 27.5 11.2C26.8 16 22.8 19 18 18Z" />
      <path d="M18 18C18 13.5 13.2 10.5 8.5 11.2C9.2 16 13.2 19 18 18Z" />
      <path d="M6.5 26.5C10.5 23.8 15 23.2 19.5 24.8" />
      <path d="M14.5 28.5C19 25.5 24.5 25 29.5 27.5" />
      <path d="M5.5 30.5H30.5" />
    </svg>
  );
}

export function ShelfLifeCalendarIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="6.5" y="9" width="23" height="20" rx="2.5" />
      <path d="M12.5 6V11" />
      <path d="M23.5 6V11" />
      <path d="M6.5 15H29.5" />
      <path d="M14 21.5L16.8 24.2L22.2 18.8" />
    </svg>
  );
}

export function RdSeedlingIcon({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M28 43V21" />
      <path d="M28 24C28 15 36.5 10.5 44.5 11.5C43.5 20.5 36.5 26 28 24Z" />
      <path d="M28 27C28 18.5 20 14 11.5 15C12.5 23.5 19.5 28.5 28 27Z" />
      <path d="M11 45.5C16.2 41.8 22 40.5 28 40.5C34 40.5 39.8 41.8 45 45.5" />
      <path d="M8 48H48" />
    </svg>
  );
}

export function SeasonIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4.5" y="6" width="19" height="17" rx="2" />
      <path d="M9.5 3.8V7.8" />
      <path d="M18.5 3.8V7.8" />
      <path d="M4.5 11H23.5" />
      <path d="M14 14.5C15.8 14.5 17 15.8 17 17.5C17 19.2 15.5 20.5 14 20.5C12.5 20.5 11 19.2 11 17.5C11 15.8 12.2 14.5 14 14.5Z" />
    </svg>
  );
}

export function GrowingMethodIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12.5L14 5L24 12.5" />
      <path d="M6.5 10.8V23H21.5V10.8" />
      <path d="M14 23V15" />
      <path d="M14 17C14 14.5 16.5 13 18.5 13.5C18.2 16 16.3 17.5 14 17Z" />
      <path d="M14 18.5C14 16 11.5 14.5 9.5 15C9.8 17.5 11.7 19 14 18.5Z" />
    </svg>
  );
}

export function YieldTrendIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 22.5H23.5" />
      <path d="M7.5 19V15.5" />
      <path d="M12.5 19V13" />
      <path d="M17.5 19V11" />
      <path d="M6.5 13.5L12 9L15.8 11.5L22.5 6" />
      <path d="M18.5 6H22.5V10" />
    </svg>
  );
}

export function HourglassShelfIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 5H20.5" />
      <path d="M7.5 23H20.5" />
      <path d="M9 5C9 9.5 14 11.5 14 14C14 16.5 9 18.5 9 23" />
      <path d="M19 5C19 9.5 14 11.5 14 14C14 16.5 19 18.5 19 23" />
    </svg>
  );
}

export function CropOutlineIcon({
  crop,
  className = 'w-9 h-9',
}: {
  crop: CropType;
  className?: string;
}) {
  switch (crop) {
    case 'cucumber':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M27.5 8.5C29.5 10.5 29.8 14 27 18.5L18.5 30.5C16.2 33.5 12.8 34 10.8 32C8.8 30 9.2 26.5 11.8 23L20.5 11.5C23 8.2 25.5 6.5 27.5 8.5Z" />
          <path d="M27.5 8.5L30.5 5.8" />
          <path d="M18 20.5L19 21.5" />
          <path d="M15 24.8L16 25.8" />
          <path d="M21 16.5L22 17.5" />
        </svg>
      );
    case 'zucchini':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M27 11.5C29.2 13.5 28.5 17 25.2 21.5L19.5 29.2C16.8 32.8 12.5 33.8 10.2 31.5C7.9 29.2 8.9 25 12.2 21.5L18.8 14C21.8 10.6 24.8 9.5 27 11.5Z" />
          <path d="M27 11.5C28.8 9.8 30.5 8.5 32 7.5" />
          <path d="M24.2 10.2L28.5 14" />
        </svg>
      );
    case 'pepper':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M17.5 13C14 13 12 16 12.2 21.5C12.4 27.2 14.8 32.5 17.5 32.5C20.2 32.5 22.6 27.2 22.8 21.5C23 16 21 13 17.5 13Z" />
          <path d="M17.5 13V9.5C17.5 8 18.8 7 20.5 7" />
          <path d="M22.5 16.5C25.2 16.2 28 18.2 28.2 22.5C28.4 26.8 26.2 31 24.2 31.5" />
          <path d="M24.5 16.5L26.5 13.2" />
        </svg>
      );
    case 'tomato':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="17" cy="23.5" r="7.5" />
          <path d="M14.5 16L17 13L19.5 16" />
          <path d="M17 13V9.5" />
          <path d="M24.5 24.5C24.5 28.2 27 31 30 31C33 31 35 28.2 35 24.5C35 20.8 32.5 18 29.8 18C27.5 18 25.5 19.6 24.8 21.8" />
          <path d="M28 18L30 15.5L32 18" />
        </svg>
      );
    case 'melon':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="17.5" cy="21" r="8.5" />
          <path d="M17.5 12.5C14.8 16 14.8 26 17.5 29.5" />
          <path d="M17.5 12.5C20.2 16 20.2 26 17.5 29.5" />
          <path d="M23.5 27.5C27.2 28.5 31.5 26.5 33.5 22.5L26 20" />
        </svg>
      );
  }
}

export function UkFlagIcon({ className = 'w-5 h-3.5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.8" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  );
}

export function EgyptFlagIcon({ className = 'w-5 h-3.5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] shrink-0`} aria-hidden="true">
      <rect width="24" height="5.33" y="0" fill="#CE1126" />
      <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
      <rect width="24" height="5.33" y="10.67" fill="#111111" />
      <circle cx="12" cy="8" r="1.4" fill="#C09300" />
    </svg>
  );
}
