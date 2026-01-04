import { Play, Pause, RotateCcw } from 'lucide-react';
import './ControlPanel.css';

export type SimulationState = 'idle' | 'running' | 'paused';

interface ControlPanelProps {
  simulationState: SimulationState;
  speed: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function ControlPanel({
  simulationState,
  speed,
  onStart,
  onPause,
  onResume,
  onReset,
  onSpeedChange,
}: ControlPanelProps) {
  return (
    <div className="control-panel">
      <div className="panel-header">
        <h3>Simulation Controls</h3>
      </div>

      <div className="control-buttons">
        {simulationState === 'idle' && (
          <button className="control-btn primary" onClick={onStart}>
            <Play size={20} />
            Start Simulation
          </button>
        )}

        {simulationState === 'running' && (
          <button className="control-btn warning" onClick={onPause}>
            <Pause size={20} />
            Pause
          </button>
        )}

        {simulationState === 'paused' && (
          <button className="control-btn success" onClick={onResume}>
            <Play size={20} />
            Resume
          </button>
        )}

        <button
          className="control-btn secondary"
          onClick={onReset}
          disabled={simulationState === 'idle'}
        >
          <RotateCcw size={20} />
          Reset
        </button>
      </div>

      <div className="speed-control">
        <label>Simulation Speed</label>
        <div className="speed-slider-container">
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="speed-slider"
          />
          <div className="speed-labels">
            <span className={speed === 1 ? 'active' : ''}>1x</span>
            <span className={speed === 2 ? 'active' : ''}>2x</span>
            <span className={speed === 3 ? 'active' : ''}>3x</span>
            <span className={speed === 4 ? 'active' : ''}>4x</span>
            <span className={speed === 5 ? 'active' : ''}>5x</span>
          </div>
        </div>
      </div>
    </div>
  );
}
