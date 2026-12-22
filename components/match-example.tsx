'use client';

import { useState } from 'react';
import { rally } from '@/data/portfolio';

// Example of the basketball format-only branch in src/services/matcher.py.
// Both players are available on the same day. A time overlap is required.
const scenarios = [
  { name: 'Same court', minutes: 60, skill: 28, venue: 25, format: 20, detail: 'One skill tier apart, same court, same format.' },
  { name: 'Nearby court', minutes: 90, skill: 35, venue: 18, format: 20, detail: 'Same skill tier and format, courts 1 km apart.' },
  { name: 'No overlap', minutes: 0, skill: 35, venue: 25, format: 20, detail: 'Both players prefer the same court and format, but their schedules do not overlap.' },
] as const;

export function MatchExample() {
  const [index, setIndex] = useState(0);
  const item = scenarios[index];
  const factors = [
    ['Skill', item.skill, 35], ['Venue', item.venue, 25],
    ['Time', item.minutes / 6, 20], ['Format', item.format, 20],
  ] as const;
  const score = factors.reduce((sum, [, value]) => sum + value, 0);
  return (
    <div className="match-example">
      <div className="match-heading">
        <h4>How a match is scored</h4>
        <span>Sample players</span>
      </div>
      <div className="scenarios" role="group" aria-label="Compare example basketball matches">
        {scenarios.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{s.name}</button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="match-output">
        {item.minutes > 0 ? (
          <>
            <div className="match-factors">
              <div className="match-score"><strong>{score}</strong><span>out of 100</span></div>
              <ul>
                {factors.map(([name, value, maximum]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <div aria-hidden="true"><div style={{width: (value / maximum) * 100 + '%'}} /></div>
                    <span>{value} / {maximum}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p>{item.minutes} minutes in common. {item.detail}</p>
          </>
        ) : (
          <div className="no-match">
            <strong>No eligible match</strong>
            <p>{item.detail} The app checks availability before assigning points.</p>
          </div>
        )}
      </div>
      <a href={rally.repo + '/blob/main/src/services/matcher.py'} target="_blank" rel="noreferrer">Read the Python scoring rules</a>
    </div>
  );
}
