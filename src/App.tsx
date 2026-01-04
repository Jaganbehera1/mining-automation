import { useEffect } from 'react';
import { WeighbridgePlatform } from './components/WeighbridgePlatform';
import { MiningTruck } from './components/MiningTruck';
import { RFIDReader } from './components/RFIDReader';
import { TrafficLightPair } from './components/TrafficLightPair';
import { BoomBarrier } from './components/BoomBarrier';
import { WeightDisplay } from './components/WeightDisplay';
import { ControlPanel } from './components/ControlPanel';
import { StatusPanel } from './components/StatusPanel';
import { useWeighbridgeSimulation } from './hooks/useWeighbridgeSimulation';
import './App.css';

function App() {
  const { state, start, pause, resume, reset, setSpeed } = useWeighbridgeSimulation();

  useEffect(() => {
    const sensorElements = document.querySelectorAll('.sensor-marker');
    sensorElements.forEach((el, index) => {
      const isActive =
        (index === 0 && state.s1Active) ||
        (index === 1 && state.s2Active) ||
        (index === 2 && state.s3Active);

      if (isActive) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
  }, [state.s1Active, state.s2Active, state.s3Active]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Weighbridge Automation Simulator</h1>
          <p>Interactive demonstration of an automated mining truck weighbridge system</p>
        </div>
      </header>

      <main className="app-main">
        <div className="simulation-container">
          <div className="simulation-area">
            <WeighbridgePlatform>
              <MiningTruck position={state.truckPosition} speed={state.speed} />
              <RFIDReader status={state.rfidStatus} />
              <TrafficLightPair
                entryLight={state.entryLight}
                exitLight={state.exitLight}
              />
              <BoomBarrier
                entryBarrier={state.entryBarrier}
                exitBarrier={state.exitBarrier}
              />
              <WeightDisplay weight={state.weight} isActive={state.isWeighing} />
            </WeighbridgePlatform>
          </div>

          <div className="sidebar">
            <ControlPanel
              simulationState={state.simulationState}
              speed={state.speed}
              onStart={start}
              onPause={pause}
              onResume={resume}
              onReset={reset}
              onSpeedChange={setSpeed}
            />

            <StatusPanel
              currentStep={state.currentStep}
              truckPosition={state.truckPosition}
              rfidStatus={state.rfidStatus}
              s1Active={state.s1Active}
              s2Active={state.s2Active}
              s3Active={state.s3Active}
              entryBarrier={state.entryBarrier}
              exitBarrier={state.exitBarrier}
              entryLight={state.entryLight}
              exitLight={state.exitLight}
            />
          </div>
        </div>

        <div className="info-section">
          <div className="info-card">
            <h3>How It Works</h3>
            <ol>
              <li>Mining truck approaches the entry point</li>
              <li>RFID reader scans the truck identification</li>
              <li>Entry traffic light turns green and barrier opens</li>
              <li>Truck moves through three sensor positions (S1, S2, S3)</li>
              <li>Weight is measured at the center position (S2)</li>
              <li>Exit traffic light turns green and barrier opens</li>
              <li>Truck departs and system resets</li>
            </ol>
          </div>

          <div className="info-card">
            <h3>Key Features</h3>
            <ul>
              <li>Automated RFID vehicle identification</li>
              <li>Three-point sensor detection system</li>
              <li>Precise weight measurement (20,000-40,000 kg)</li>
              <li>Traffic light control for safe operation</li>
              <li>Boom barriers for access control</li>
              <li>Real-time status monitoring</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Weighbridge Automation Simulator - School Hackathon Project</p>
      </footer>
    </div>
  );
}

export default App;
