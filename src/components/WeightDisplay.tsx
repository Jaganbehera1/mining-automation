import { Scale } from 'lucide-react';
import { useEffect, useState } from 'react';
import './WeightDisplay.css';

interface WeightDisplayProps {
  weight: number;
  isActive: boolean;
}

export function WeightDisplay({ weight, isActive }: WeightDisplayProps) {
  const [displayWeight, setDisplayWeight] = useState(0);

  useEffect(() => {
    if (isActive && weight > 0) {
      let current = 0;
      const increment = weight / 20;
      const interval = setInterval(() => {
        current += increment;
        if (current >= weight) {
          setDisplayWeight(weight);
          clearInterval(interval);
        } else {
          setDisplayWeight(Math.floor(current));
        }
      }, 50);
      return () => clearInterval(interval);
    } else if (!isActive) {
      setDisplayWeight(0);
    }
  }, [weight, isActive]);

  return (
    <div className={`weight-display ${isActive ? 'active' : ''}`}>
      <div className="display-header">
        <Scale size={20} />
        <span>WEIGHBRIDGE</span>
      </div>
      <div className="lcd-display">
        <div className="weight-value">
          {displayWeight.toLocaleString()}
          <span className="unit">KG</span>
        </div>
      </div>
      <div className="display-status">
        {isActive ? (
          <span className="status-measuring">MEASURING</span>
        ) : (
          <span className="status-ready">READY</span>
        )}
      </div>
    </div>
  );
}
