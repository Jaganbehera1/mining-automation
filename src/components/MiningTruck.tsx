import { Truck } from 'lucide-react';
import './MiningTruck.css';

export type TruckPosition = 'off-left' | 'entry' | 's1' | 's2' | 's3' | 'exit' | 'off-right' | 'vanished';

interface MiningTruckProps {
  position: TruckPosition;
  speed: number;
}

export function MiningTruck({ position, speed }: MiningTruckProps) {
  const getTransitionDuration = () => {
    return `${2 / speed}s`;
  };

  return (
    <div
      className={`mining-truck position-${position}`}
      style={{
        transitionDuration: getTransitionDuration(),
      }}
    >
      <div className="truck-body">
        <div className="truck-cabin">
          <div className="cabin-window"></div>
        </div>
        <div className="truck-container">
          <div className="container-top"></div>
        </div>
        <div className="truck-wheels">
          <div className="wheel"></div>
          <div className="wheel"></div>
          <div className="wheel"></div>
        </div>
        <Truck className="truck-icon" size={48} />
      </div>
      <div className="truck-shadow"></div>
    </div>
  );
}
