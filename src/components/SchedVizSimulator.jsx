import { useMemo, useState } from 'react';
import { Cpu, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';

const DEFAULT_PROCESSES = [
  { id: 'P1', arrival: 0, burst: 5, priority: 2, color: '#22D3EE' },
  { id: 'P2', arrival: 1, burst: 3, priority: 1, color: '#10B981' },
  { id: 'P3', arrival: 2, burst: 6, priority: 4, color: '#A855F7' },
  { id: 'P4', arrival: 3, burst: 4, priority: 3, color: '#F59E0B' },
];

const COLORS = ['#22D3EE', '#10B981', '#A855F7', '#F59E0B', '#3B82F6', '#EC4899'];

function simulateScheduling(processes, algorithm, quantum, enableAging) {
  const list = processes.map((p) => ({
    ...p,
    remaining: p.burst,
    effectivePriority: p.priority,
    waitTicks: 0,
    completion: 0,
  }));

  const timeline = [];
  let time = 0;
  let completed = 0;
  const n = list.length;
  const rrQueue = [];
  const inQueue = new Set();

  if (n === 0) return { timeline: [], stats: [], awt: 0, tat: 0 };

  // Safety cap prevents infinite loop on invalid inputs
  let guard = 0;
  while (completed < n && guard < 400) {
    guard += 1;

    if (algorithm === 'RR') {
      list.forEach((p) => {
        if (p.arrival <= time && p.remaining > 0 && !inQueue.has(p.id)) {
          rrQueue.push(p);
          inQueue.add(p.id);
        }
      });

      if (rrQueue.length === 0) {
        const nextArrival = Math.min(
          ...list.filter((p) => p.remaining > 0).map((p) => p.arrival)
        );
        timeline.push({ id: 'IDLE', start: time, end: nextArrival, color: '#52525B' });
        time = nextArrival;
        continue;
      }

      const current = rrQueue.shift();
      const slice = Math.min(quantum, current.remaining);
      const start = time;
      const end = time + slice;
      timeline.push({ id: current.id, start, end, color: current.color });
      current.remaining -= slice;
      time = end;

      list.forEach((p) => {
        if (p.arrival <= time && p.remaining > 0 && !inQueue.has(p.id) && p.id !== current.id) {
          rrQueue.push(p);
          inQueue.add(p.id);
        }
      });

      if (current.remaining > 0) {
        rrQueue.push(current);
      } else {
        current.completion = time;
        completed += 1;
      }
      continue;
    }

    const ready = list.filter((p) => p.arrival <= time && p.remaining > 0);
    if (ready.length === 0) {
      const nextArrival = Math.min(...list.filter((p) => p.remaining > 0).map((p) => p.arrival));
      timeline.push({ id: 'IDLE', start: time, end: nextArrival, color: '#52525B' });
      time = nextArrival;
      continue;
    }

    let chosen;
    if (algorithm === 'FCFS') {
      chosen = ready.sort((a, b) => a.arrival - b.arrival)[0];
    } else if (algorithm === 'SJF') {
      chosen = ready.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival)[0];
    } else {
      // Priority (lower number = higher priority) + Aging
      chosen = ready.sort(
        (a, b) => a.effectivePriority - b.effectivePriority || a.arrival - b.arrival
      )[0];
    }

    // Run 1 tick at a time for Priority+Aging or full burst for FCFS/SJF
    const step = algorithm === 'PRIORITY' ? 1 : chosen.remaining;
    const lastSeg = timeline[timeline.length - 1];
    if (lastSeg && lastSeg.id === chosen.id && lastSeg.end === time) {
      lastSeg.end += step;
    } else {
      timeline.push({ id: chosen.id, start: time, end: time + step, color: chosen.color });
    }

    chosen.remaining -= step;
    time += step;

    if (algorithm === 'PRIORITY' && enableAging) {
      list.forEach((p) => {
        if (p.id !== chosen.id && p.arrival <= time && p.remaining > 0) {
          p.waitTicks += 1;
          if (p.waitTicks % 2 === 0 && p.effectivePriority > 1) {
            p.effectivePriority -= 1;
          }
        }
      });
    }

    if (chosen.remaining === 0) {
      chosen.completion = time;
      completed += 1;
    }
  }

  const stats = list.map((p) => {
    const tat = p.completion - p.arrival;
    const wt = tat - p.burst;
    return { ...p, tat, wt };
  });

  const awt = stats.reduce((acc, s) => acc + s.wt, 0) / stats.length;
  const tat = stats.reduce((acc, s) => acc + s.tat, 0) / stats.length;

  return { timeline, stats, awt, tat };
}

export default function SchedVizSimulator() {
  const [processes, setProcesses] = useState(DEFAULT_PROCESSES);
  const [algorithm, setAlgorithm] = useState('RR');
  const [quantum, setQuantum] = useState(2);
  const [enableAging, setEnableAging] = useState(true);

  const result = useMemo(
    () => simulateScheduling(processes, algorithm, Math.max(1, quantum), enableAging),
    [processes, algorithm, quantum, enableAging]
  );

  const totalDuration = result.timeline.length
    ? result.timeline[result.timeline.length - 1].end
    : 1;

  const addProcess = () => {
    const idx = processes.length + 1;
    setProcesses((prev) => [
      ...prev,
      {
        id: `P${idx}`,
        arrival: Math.min(idx - 1, 6),
        burst: ((idx * 2) % 6) + 2,
        priority: ((idx + 1) % 4) + 1,
        color: COLORS[(idx - 1) % COLORS.length],
      },
    ]);
  };

  const updateField = (id, field, val) => {
    const parsed = Math.max(field === 'arrival' ? 0 : 1, Math.min(20, Number(val) || 0));
    setProcesses((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: parsed } : p)));
  };

  const removeProcess = (id) => {
    if (processes.length <= 1) return;
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div id="simulator" className="rounded-2xl border border-cyan-500/30 bg-surface p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-cyan-500/15 p-2 text-accent">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-ink">
              Interactive SchedViz Web Simulator
            </h3>
            <p className="font-mono text-xs text-muted">
              Test FCFS, SJF, Round Robin &amp; Priority Aging directly in your browser
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setProcesses(DEFAULT_PROCESSES);
            setAlgorithm('RR');
            setQuantum(2);
          }}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-line bg-elevated px-3 py-1.5 font-mono text-xs text-muted hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {['FCFS', 'SJF', 'RR', 'PRIORITY'].map((algo) => (
          <button
            key={algo}
            type="button"
            onClick={() => setAlgorithm(algo)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
              algorithm === algo
                ? 'bg-cyan-500 text-zinc-950'
                : 'border border-line bg-elevated text-muted hover:text-ink'
            }`}
          >
            {algo === 'RR' ? 'Round Robin' : algo === 'PRIORITY' ? 'Priority + Aging' : algo}
          </button>
        ))}

        {algorithm === 'RR' && (
          <label className="ml-auto flex items-center gap-2 font-mono text-xs text-muted">
            <span>Quantum:</span>
            <input
              type="number"
              min="1"
              max="10"
              value={quantum}
              onChange={(e) => setQuantum(Math.max(1, Number(e.target.value) || 1))}
              className="w-14 rounded-lg border border-line bg-elevated px-2 py-1 text-center text-ink"
            />
          </label>
        )}

        {algorithm === 'PRIORITY' && (
          <label className="ml-auto flex items-center gap-2 font-mono text-xs text-muted">
            <input
              type="checkbox"
              checked={enableAging}
              onChange={(e) => setEnableAging(e.target.checked)}
              className="accent-cyan-500"
            />
            <span>Prevent Starvation (Priority Aging)</span>
          </label>
        )}
      </div>

      {/* Process Inputs */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-line text-subtle">
              <th className="py-2 pr-3">PID</th>
              <th className="py-2 pr-3">Arrival</th>
              <th className="py-2 pr-3">Burst</th>
              <th className="py-2 pr-3">Priority (1=High)</th>
              <th className="py-2 pr-3">WT</th>
              <th className="py-2 pr-3">TAT</th>
              <th className="py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {result.stats.map((p) => (
              <tr key={p.id} className="border-b border-line/60">
                <td className="py-2 pr-3 font-semibold" style={{ color: p.color }}>
                  {p.id}
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={p.arrival}
                    onChange={(e) => updateField(p.id, 'arrival', e.target.value)}
                    className="w-14 rounded border border-line bg-elevated px-2 py-1 text-ink"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={p.burst}
                    onChange={(e) => updateField(p.id, 'burst', e.target.value)}
                    className="w-14 rounded border border-line bg-elevated px-2 py-1 text-ink"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={p.priority}
                    onChange={(e) => updateField(p.id, 'priority', e.target.value)}
                    className="w-14 rounded border border-line bg-elevated px-2 py-1 text-ink"
                  />
                </td>
                <td className="py-2 pr-3 text-cyan-400">{p.wt}ms</td>
                <td className="py-2 pr-3 text-emerald-400">{p.tat}ms</td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() => removeProcess(p.id)}
                    aria-label={`Remove ${p.id}`}
                    className="rounded p-1 text-subtle hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={addProcess}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-1.5 font-mono text-xs text-ink hover:border-strong"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Process</span>
        </button>

        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="text-muted">
            Avg Waiting Time (AWT):{' '}
            <strong className="text-cyan-400">{result.awt.toFixed(2)} ms</strong>
          </span>
          <span className="text-muted">
            Avg Turnaround (TAT):{' '}
            <strong className="text-emerald-400">{result.tat.toFixed(2)} ms</strong>
          </span>
        </div>
      </div>

      {/* Live Gantt Chart */}
      <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
        <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-muted">
          <Play className="h-3 w-3 text-emerald-400" />
          <span>GANTT TIMELINE (0ms → {totalDuration}ms)</span>
        </div>
        <div className="flex h-11 w-full overflow-hidden rounded-lg border border-line">
          {result.timeline.map((seg, i) => {
            const widthPct = ((seg.end - seg.start) / totalDuration) * 100;
            return (
              <div
                key={`${seg.id}-${i}`}
                title={`${seg.id}: ${seg.start}ms – ${seg.end}ms`}
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: `${seg.color}28`,
                  borderRight: '1px solid rgba(255,255,255,0.1)',
                }}
                className="flex flex-col items-center justify-center overflow-hidden px-1 font-mono text-[10px]"
              >
                <span className="font-bold text-ink">{seg.id}</span>
                <span className="text-[9px] text-muted">
                  {seg.start}-{seg.end}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
