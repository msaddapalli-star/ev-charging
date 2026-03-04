// Type definitions for src/lib modules

import type { VehicleInput, Vehicle, VehiclePriority } from '../models/Station';

// Engine types
export interface EngineStatus {
  running: boolean;
}

export interface EngineStartResult {
  message: string;
  running: boolean;
}

export interface EngineStopResult {
  message: string;
  running: boolean;
}

export interface IEngine {
  start(): EngineStartResult;
  stop(): EngineStopResult;
  getStatus(): EngineStatus;
}

// LoadBalancer types
export interface ILoadBalancer {
  processQueue(): void;
  rebalancePower(): void;
  connectVehicle(vehicle: VehicleInput): Vehicle;
  handleVehicleComplete(vehicleId: string): void;
}

// Station lib types (extends the model)
export interface IStationLib {
  totalPowerKw: number;
  plugCount: number;
  plugMaxPowerKw: number;
  activePlugs: Array<{ vehicleId: string; allocatedKw: number }>;
  queue: Array<{ vehicleId: string; requestedKwh: number; priority: VehiclePriority; timestamp: number }>;
  vehicles: Record<string, Vehicle>;
  isInitialized: boolean;
  init(config: { totalPowerKw: number; plugCount: number; plugMaxPowerKw: number }): void;
  getStatus(): {
    totalPowerKw: number;
    plugCount: number;
    plugMaxPowerKw: number;
    availablePlugs: number;
    activePlugs: Array<{ vehicleId: string; allocatedKw: number }>;
    queueLength: number;
    queue: Array<{ vehicleId: string; requestedKwh: number; priority: VehiclePriority; timestamp: number }>;
  };
  addVehicle(vehicle: VehicleInput): void;
  assignPlug(vehicleId: string): boolean;
  releasePlug(vehicleId: string): void;
  getChargingVehicles(): Vehicle[];
  getAllVehicles(): Vehicle[];
  getTimeRemaining(vehicle: Vehicle): number | null;
  getQueueWaitTime(vehicleId: string): number | null;
  getVehiclesWithTimeEstimates(): Array<Vehicle & { timeRemainingSeconds?: number | null; waitTimeSeconds?: number | null }>;
}
