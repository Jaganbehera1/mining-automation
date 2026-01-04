import './TrafficLightPair.css';

export type LightState = 'red' | 'green';

interface TrafficLightPairProps {
  entryLight: LightState;
  exitLight: LightState;
}

export function TrafficLightPair({ entryLight, exitLight }: TrafficLightPairProps) {
  return (
    <>
      <div className="traffic-light entry-light">
        <div className="light-housing">
          <div className={`light red ${entryLight === 'red' ? 'active' : ''}`}></div>
          <div className={`light green ${entryLight === 'green' ? 'active' : ''}`}></div>
        </div>
        <div className="light-label">ENTRY</div>
      </div>

      <div className="traffic-light exit-light">
        <div className="light-housing">
          <div className={`light red ${exitLight === 'red' ? 'active' : ''}`}></div>
          <div className={`light green ${exitLight === 'green' ? 'active' : ''}`}></div>
        </div>
        <div className="light-label">EXIT</div>
      </div>
    </>
  );
}
