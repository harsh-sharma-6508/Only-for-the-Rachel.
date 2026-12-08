import React from 'react';

interface BrandLogoProps {
  size?: number;
}

export const BrandLogoMark: React.FC<BrandLogoProps> = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="20" cy="20" r="18.5" stroke="#1E1B18" strokeWidth="1.2" />
    <circle
      cx="20"
      cy="20"
      r="15"
      stroke="#C6A87C"
      strokeWidth="0.8"
      strokeDasharray="2 2"
    />
    <path
      d="M14 13H24M14 20H22M14 27H24M14 13V27"
      stroke="#1E1B18"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M21 15L24.5 25L28 15"
      stroke="#C6A87C"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
