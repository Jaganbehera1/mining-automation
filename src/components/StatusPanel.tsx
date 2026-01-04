import { Activity, Truck, Radio, AlertCircle } from 'lucide-react';
import './StatusPanel.css';
import type { TruckPosition } from './MiningTruck';
import type { RFIDStatus } from './RFIDReader';
import type { LightState } from './TrafficLightPair';
import type { BarrierState } from './BoomBarrier';

interface StatusPanelProps {
  currentStep: string;
  truckPosition: TruckPosition;
  rfidStatus: RFIDStatus;
  s1Active: boolean;
  s2Active: boolean;
  s3Active: boolean;
  entryBarrier: BarrierState;
  exitBarrier: BarrierState;
  entryLight: LightState;
  exitLight: LightState;
}

export function StatusPanel({
  currentStep,
  truckPosition,
  rfidStatus,
  s1Active,
  s2Active,
  s3Active,
  entryBarrier,
  exitBarrier,
  entryLight,
  exitLight,
}: StatusPanelProps) {
  const formatPosition = (pos: TruckPosition): string => {
    const positions: Record<TruckPosition, string> = {
      'off-left': 'Off-screen (Left)',
      'entry': 'Entry Point',
      's1': 'Sensor 1',
      's2': 'Sensor 2 (Weighing)',
      's3': 'Sensor 3',
      'exit': 'Exit Point',
      'off-right': 'Off-screen (Right)',
      'vanished': 'Departed',
    };
    return positions[pos];
  };

  return (
    <div className="status-panel">
      <div className="panel-header">
        <Activity size={20} />
        <h3>System Status</h3>
      </div>

      <div className="status-grid">
        <div className="status-item">
          <div className="status-icon">
            <AlertCircle size={18} />
          </div>
          <div className="status-content">
            <span className="status-label">Current Step</span>
            <span className="status-value highlight">{currentStep}</span>
          </div>
        </div>

        <div className="status-item">
          <div className="status-icon">
            <Truck size={18} />
          </div>
          <div className="status-content">
            <span className="status-label">Truck Position</span>
            <span className="status-value">{formatPosition(truckPosition)}</span>
          </div>
        </div>

        <div className="status-item">
          <div className="status-icon">
            <Radio size={18} />
          </div>
          <div className="status-content">
            <span className="status-label">RFID Status</span>
            <span className={`status-value status-${rfidStatus}`}>
              {rfidStatus.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <div className="status-section">
        <h4>Sensors</h4>
        <div className="sensor-indicators">
          <div className={`sensor-indicator ${s1Active ? 'active' : ''}`}>
            <div className="indicator-dot"></div>
            <span>S1</span>
          </div>
          <div className={`sensor-indicator ${s2Active ? 'active' : ''}`}>
            <div className="indicator-dot"></div>
            <span>S2</span>
          </div>
          <div className={`sensor-indicator ${s3Active ? 'active' : ''}`}>
            <div className="indicator-dot"></div>
            <span>S3</span>
          </div>
        </div>
      </div>

      <div className="status-section">
        <h4>Barriers</h4>
        <div className="barrier-indicators">
          <div className="barrier-indicator">
            <span className="barrier-label">Entry</span>
            <span className={`barrier-status ${entryBarrier}`}>
              {entryBarrier.toUpperCase()}
            </span>
          </div>
          <div className="barrier-indicator">
            <span className="barrier-label">Exit</span>
            <span className={`barrier-status ${exitBarrier}`}>
              {exitBarrier.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <div className="status-section">
        <h4>Traffic Lights</h4>
        <div className="light-indicators">
          <div className="light-indicator">
            <span className="light-label">Entry</span>
            <div className={`light-status ${entryLight}`}></div>
          </div>
          <div className="light-indicator">
            <span className="light-label">Exit</span>
            <div className={`light-status ${exitLight}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
