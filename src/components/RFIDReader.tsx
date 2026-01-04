import { Radio } from 'lucide-react';
import './RFIDReader.css';

export type RFIDStatus = 'idle' | 'scanning' | 'valid' | 'invalid';

interface RFIDReaderProps {
  status: RFIDStatus;
}

export function RFIDReader({ status }: RFIDReaderProps) {
  return (
    <div className={`rfid-reader status-${status}`}>
      <div className="rfid-device">
        <Radio className="rfid-icon" size={32} />
        <div className="rfid-label">RFID</div>
      </div>

      {status === 'scanning' && (
        <div className="scan-waves">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
      )}

      <div className="rfid-status-indicator">
        <div className={`status-light ${status}`}></div>
        <span className="status-text">
          {status === 'idle' && 'Ready'}
          {status === 'scanning' && 'Scanning...'}
          {status === 'valid' && 'Valid'}
          {status === 'invalid' && 'Invalid'}
        </span>
      </div>
    </div>
  );
}
