import { ReactNode } from 'react';
import './WeighbridgePlatform.css';

interface WeighbridgePlatformProps {
  children?: ReactNode;
}

export function WeighbridgePlatform({ children }: WeighbridgePlatformProps) {
  return (
    <div className="weighbridge-container">
      <div className="platform-area">
        <div className="entry-zone">
          <div className="zone-label">ENTRY</div>
        </div>

        <div className="platform-main">
          <div className="platform-surface">
            <div className="platform-grid"></div>
            <div className="sensor-positions">
              <div className="sensor-marker s1-marker" data-tooltip="Sensor 1: Entry Detection">
                <span className="sensor-label">S1</span>
              </div>
              <div className="sensor-marker s2-marker" data-tooltip="Sensor 2: Weight Measurement">
                <span className="sensor-label">S2</span>
              </div>
              <div className="sensor-marker s3-marker" data-tooltip="Sensor 3: Exit Detection">
                <span className="sensor-label">S3</span>
              </div>
            </div>
          </div>
        </div>

        <div className="exit-zone">
          <div className="zone-label">EXIT</div>
        </div>
      </div>
      {children}
    </div>
  );
}
