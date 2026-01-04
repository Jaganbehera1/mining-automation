import { useState, useEffect, useCallback, useRef } from 'react';
import type { TruckPosition } from '../components/MiningTruck';
import type { RFIDStatus } from '../components/RFIDReader';
import type { LightState } from '../components/TrafficLightPair';
import type { BarrierState } from '../components/BoomBarrier';
import type { SimulationState } from '../components/ControlPanel';

export type SimulationStep =
  | 'INITIAL'
  | 'APPROACH'
  | 'RFID_SCAN'
  | 'ENTRY_GRANTED'
  | 'TO_S1'
  | 'TO_S2'
  | 'TO_S3'
  | 'EXIT_GRANTED'
  | 'DEPART'
  | 'VANISHED';

interface SimulationStateData {
  simulationState: SimulationState;
  currentStep: SimulationStep;
  truckPosition: TruckPosition;
  rfidStatus: RFIDStatus;
  entryLight: LightState;
  exitLight: LightState;
  entryBarrier: BarrierState;
  exitBarrier: BarrierState;
  s1Active: boolean;
  s2Active: boolean;
  s3Active: boolean;
  weight: number;
  isWeighing: boolean;
  speed: number;
}

export function useWeighbridgeSimulation() {
  const [state, setState] = useState<SimulationStateData>({
    simulationState: 'idle',
    currentStep: 'INITIAL',
    truckPosition: 'off-left',
    rfidStatus: 'idle',
    entryLight: 'red',
    exitLight: 'red',
    entryBarrier: 'closed',
    exitBarrier: 'closed',
    s1Active: false,
    s2Active: false,
    s3Active: false,
    weight: 0,
    isWeighing: false,
    speed: 1,
  });

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isPausedRef = useRef(false);

  const clearSimulationTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const scheduleNextStep = useCallback((nextStep: SimulationStep, delay: number, speed: number) => {
    clearSimulationTimeout();
    timeoutRef.current = setTimeout(() => {
      if (!isPausedRef.current) {
        executeStep(nextStep);
      }
    }, delay / speed);
  }, []);

  const executeStep = useCallback((step: SimulationStep) => {
    setState((prev) => {
      const newState = { ...prev, currentStep: step };

      switch (step) {
        case 'INITIAL':
          return {
            ...newState,
            truckPosition: 'off-left',
            rfidStatus: 'idle',
            entryLight: 'red',
            exitLight: 'red',
            entryBarrier: 'closed',
            exitBarrier: 'closed',
            s1Active: false,
            s2Active: false,
            s3Active: false,
            weight: 0,
            isWeighing: false,
          };

        case 'APPROACH':
          newState.truckPosition = 'entry';
          scheduleNextStep('RFID_SCAN', 2000, prev.speed);
          return newState;

        case 'RFID_SCAN':
          newState.rfidStatus = 'scanning';
          scheduleNextStep('ENTRY_GRANTED', 2000, prev.speed);
          setTimeout(() => {
            setState((s) => ({ ...s, rfidStatus: 'valid' }));
          }, 1500 / prev.speed);
          return newState;

        case 'ENTRY_GRANTED':
          newState.entryLight = 'green';
          newState.entryBarrier = 'open';
          scheduleNextStep('TO_S1', 1500, prev.speed);
          return newState;

        case 'TO_S1':
          newState.truckPosition = 's1';
          newState.s1Active = true;
          newState.entryBarrier = 'closed';
          newState.entryLight = 'red';
          scheduleNextStep('TO_S2', 2000, prev.speed);
          return newState;

        case 'TO_S2':
          newState.truckPosition = 's2';
          newState.s1Active = false;
          newState.s2Active = true;
          newState.isWeighing = true;
          newState.weight = Math.floor(Math.random() * 20000) + 20000;
          scheduleNextStep('TO_S3', 3000, prev.speed);
          return newState;

        case 'TO_S3':
          newState.truckPosition = 's3';
          newState.s2Active = false;
          newState.s3Active = true;
          newState.isWeighing = false;
          scheduleNextStep('EXIT_GRANTED', 2000, prev.speed);
          return newState;

        case 'EXIT_GRANTED':
          newState.exitLight = 'green';
          newState.exitBarrier = 'open';
          scheduleNextStep('DEPART', 1500, prev.speed);
          return newState;

        case 'DEPART':
          newState.truckPosition = 'off-right';
          newState.s3Active = false;
          newState.exitBarrier = 'closed';
          newState.exitLight = 'red';
          scheduleNextStep('VANISHED', 2000, prev.speed);
          return newState;

        case 'VANISHED':
          newState.truckPosition = 'vanished';
          newState.rfidStatus = 'idle';
          setTimeout(() => {
            setState((s) => ({ ...s, simulationState: 'idle', currentStep: 'INITIAL', truckPosition: 'off-left' }));
          }, 1000 / prev.speed);
          return newState;

        default:
          return newState;
      }
    });
  }, [scheduleNextStep]);

  const start = useCallback(() => {
    setState((prev) => ({ ...prev, simulationState: 'running' }));
    isPausedRef.current = false;
    executeStep('APPROACH');
  }, [executeStep]);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, simulationState: 'paused' }));
    isPausedRef.current = true;
    clearSimulationTimeout();
  }, [clearSimulationTimeout]);

  const resume = useCallback(() => {
    setState((prev) => ({ ...prev, simulationState: 'running' }));
    isPausedRef.current = false;
    scheduleNextStep(state.currentStep, 100, state.speed);
  }, [state.currentStep, state.speed, scheduleNextStep]);

  const reset = useCallback(() => {
    clearSimulationTimeout();
    isPausedRef.current = false;
    setState((prev) => ({
      ...prev,
      simulationState: 'idle',
      currentStep: 'INITIAL',
      truckPosition: 'off-left',
      rfidStatus: 'idle',
      entryLight: 'red',
      exitLight: 'red',
      entryBarrier: 'closed',
      exitBarrier: 'closed',
      s1Active: false,
      s2Active: false,
      s3Active: false,
      weight: 0,
      isWeighing: false,
    }));
  }, [clearSimulationTimeout]);

  const setSpeed = useCallback((newSpeed: number) => {
    setState((prev) => ({ ...prev, speed: newSpeed }));
  }, []);

  useEffect(() => {
    return () => {
      clearSimulationTimeout();
    };
  }, [clearSimulationTimeout]);

  return {
    state,
    start,
    pause,
    resume,
    reset,
    setSpeed,
  };
}
