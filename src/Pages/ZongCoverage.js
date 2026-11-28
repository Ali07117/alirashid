import React, { useState, useRef, useEffect } from 'react';

// ---- DUMMY DATA (replace later with your real data / API) ----
// ---- DAY DATA: add a new day by copying one block ----
const DAY_DATA = {
    1: {
      totalUsers: 47,
      ontOnline: 45,
      sbLink: 21,
      cybernet: 10,
      zong: 10,
      ptcl: 5,
      transworld: 2,
      testsCollected: 18,
      locations: 4,
    },
    2: {
      totalUsers: 115,
      ontOnline: 102,
      sbLink: 18,
      cybernet: 36,
      zong: 25,
      ptcl: 16,
      transworld: 4,
      testsCollected: 12,
      locations: 3,
    },
    3: {
      totalUsers: 95,
      ontOnline: 2,
      sbLink: 85,
      cybernet: 10,
      zong: 10,
      ptcl: 5,
      transworld: 2,
      testsCollected: 12,
      locations: 3,
    },
  };
  const YEAR = 2026;
  const MONTH = 11; // December
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // ---- DUMMY SPEED METER (fake numbers, no real test) ----
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MAX_SPEED = 100;

function SpeedMeter() {
  const [speed, setSpeed] = useState(0);
  const [phase, setPhase] = useState('Ready');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const animateTo = (target, ms) =>
    new Promise((resolve) => {
      const steps = ms / 50;
      let i = 0;
      const t = setInterval(() => {
        i++;
        const base = target * (i / steps);
        const wobble = (Math.random() - 0.5) * target * 0.12;
        if (alive.current) setSpeed(Math.max(0, Math.min(MAX_SPEED, base + wobble)));
        if (i >= steps) {
          clearInterval(t);
          resolve();
        }
      }, 50);
    });

  const runTest = async () => {
    if (running) return;
    setRunning(true);
    setResult(null);
    setSpeed(0);

    // dummy results
    const ping = Math.round(15 + Math.random() * 25);
    const down = Math.round(30 + Math.random() * 50);
    const up = Math.round(10 + Math.random() * 30);
    const nearby = [
        ['SB Link', Math.round(15 + Math.random() * 10)],
        ['Cybernet', Math.round(6 + Math.random() * 8)],
        ['Zong', Math.round(6 + Math.random() * 8)],
        ['PTCL', Math.round(3 + Math.random() * 5)],
        ['Transworld', Math.round(1 + Math.random() * 3)],
      ];

    setPhase('Checking ping...');
    await sleep(1200);
    setPhase('Download');
    await animateTo(down, 3000);
    setSpeed(0);
    await sleep(400);
    setPhase('Upload');
    await animateTo(up, 3000);

    if (!alive.current) return;
    setSpeed(0);
    setPhase('Complete');
    setResult({ ping, down, up, nearby });
    setRunning(false);
  };

  const angle = -90 + (speed / MAX_SPEED) * 180;
  const ARC = Math.PI * 80; // arc length

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm mt-8">
      <h2 className="text-xl font-semibold mb-1 text-center">Speed Test</h2>
      <p className="text-xs text-gray-400 text-center mb-2">Demo meter (dummy values)</p>

      <div style={{ maxWidth: 360, margin: '0 auto' }}>
        <svg viewBox="0 0 200 125" width="100%">
          <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e5e7eb" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="#6CB33F"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={ARC}
            strokeDashoffset={ARC - (speed / MAX_SPEED) * ARC}
          />
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="38"
            stroke="#E6007E"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${angle} 100 100)`}
          />
          <circle cx="100" cy="100" r="6" fill="#111827" />
          <text x="20" y="118" fontSize="8" textAnchor="middle" fill="#9ca3af">0</text>
          <text x="180" y="118" fontSize="8" textAnchor="middle" fill="#9ca3af">{MAX_SPEED}</text>
        </svg>

        <div className="text-center -mt-2">
          <div className="text-4xl font-bold">{speed.toFixed(1)}</div>
          <div className="text-sm text-gray-500">Mbps · {phase}</div>
        </div>
      </div>

      <div className="text-center mt-4">
        <button
          onClick={runTest}
          disabled={running}
          style={{
            background: running ? '#9ca3af' : '#6CB33F',
            color: '#fff',
            fontWeight: 700,
            padding: '10px 36px',
            borderRadius: 999,
            border: 'none',
            cursor: running ? 'not-allowed' : 'pointer',
          }}
        >
          {running ? 'Testing...' : result ? 'Test again' : 'Start Test'}
        </button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-3 gap-3 text-center mt-5">
            <div>
              <div className="text-xs text-gray-500">Ping</div>
              <div className="font-bold">{result.ping} ms</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Download</div>
              <div className="font-bold">{result.down} Mbps</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Upload</div>
              <div className="font-bold">{result.up} Mbps</div>
            </div>
          </div>

          <h3 className="text-sm font-semibold mt-5 mb-1">Nearby networks</h3>
          <div className="divide-y divide-gray-100">
          {result.nearby.map(([name, count]) => (
              <div key={name} className="flex justify-between py-1 text-sm">
                <span className="text-gray-600">{name}</span>
                <span className="font-semibold">{count} devices</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
function ZongCoverage() {
  const [selected, setSelected] = useState(null);

  const firstDay = new Date(YEAR, MONTH, 1).getDay();
  const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate();

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const data = selected ? DAY_DATA[selected] || null : null;

  const rows = data && [
    ['Total users', data.totalUsers],
    ['ONT Registration Status', `${data.ontOnline} ONLINE`],
    ['SB Link', `${data.sbLink} devices`],
    ['Cybernet', `${data.cybernet} devices`],
    ['Zong', `${data.zong} devices`],
    ['PTCL', `${data.ptcl} devices`],
    ['Transworld', `${data.transworld} devices`],
  ];

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', color: '#111827' }}>
      {/* Banner image only at the top */}
      {/* Zong 5G style banner */}
<div
  style={{
    background: 'linear-gradient(120deg, #5FA82E 0%, #8DC63F 55%, #C4D92E 100%)',
    position: 'relative',
    overflow: 'hidden',
  }}
>
  {/* decorative circles */}
  <div style={{ position: 'absolute', right: -60, top: -60, width: 260, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />
  <div style={{ position: 'absolute', right: 120, bottom: -90, width: 200, height: 200, borderRadius: '50%', background: 'rgba(230,0,126,0.25)' }} />

  <div
    className="max-w-5xl mx-auto px-4"
    style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '32px 16px', position: 'relative' }}
  >
    {/* signal icon */}
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
      <path d="M8 26 C 22 12, 42 12, 56 26" />
      <path d="M16 36 C 26 27, 38 27, 48 36" />
      <path d="M25 46 C 29 42, 35 42, 39 46" />
      <circle cx="32" cy="54" r="3" fill="#ffffff" stroke="none" />
    </svg>

    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 44, fontWeight: 800, color: '#ffffff', letterSpacing: 1 }}>
          ZONG
        </span>
        <span
          style={{
            background: '#E6007E',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: 26,
            padding: '2px 14px',
            borderRadius: 999,
          }}
        >
          5G
        </span>
      </div>
      <p style={{ color: '#ffffff', fontWeight: 600, fontSize: 18, margin: '4px 0 0' }}>
        Pakistan's Fastest Wireless Internet
      </p>
      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, margin: '2px 0 0' }}>
        Coverage and device data by Mian Fiber Network
      </p>
    </div>
  </div>

  {/* magenta accent line */}
  <div style={{ height: 6, background: '#E6007E' }} />
</div>

      <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-1">
  <span style={{ color: '#6CB33F' }}>Zong 5G</span> Information
</h1>
        <p className="text-gray-500 mb-8">Daily device and test data for December {YEAR}</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Calendar */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-center">December {YEAR}</h2>

            <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-500 mb-2">
              {DAY_NAMES.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {cells.map((day, i) =>
                day === null ? (
                  <div key={`empty-${i}`} />
                ) : (
                  <button
                    key={day}
                    onClick={() => setSelected(day)}
                    className="h-12 rounded-lg border text-sm font-medium transition"
                    style={{
                      background: selected === day ? '#6CB33F' : '#ffffff',
                      color: selected === day ? '#ffffff' : '#111827',
                      borderColor: selected === day ? '#6CB33F' : '#e5e7eb',
                    }}
                  >
                    {day}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Data panel */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          {!selected ? (
  <p className="text-gray-400 text-center mt-16">Click a date to see its data</p>
) : !data ? (
  <h2 className="text-xl font-semibold mb-1">
    {selected} December {YEAR}
  </h2>
) : (
              <>
                <h2 className="text-xl font-semibold mb-1">
                  {selected} December {YEAR}
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  {data.testsCollected} tests collected across {data.locations} locations
                </p>

                <div className="divide-y divide-gray-100">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between py-2">
                      <span className="text-gray-600">{label}</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <SpeedMeter />
      </div>
    </div>
  );
}

export default ZongCoverage;