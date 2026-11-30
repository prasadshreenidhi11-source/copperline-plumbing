
import React from 'react';
import australiaMapUrl from './AustraliaMap.svg';

export default function AustraliaMap() {
  return (
    <img
      src={australiaMapUrl}
      className="cl-branches-map-img"
      alt="Map of Australia"
      draggable="false"
    />
  );
}
