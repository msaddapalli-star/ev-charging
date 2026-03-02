// Type definitions for the Station model

export type VehiclePriority = 'emergency' | 'vip' | 'normal';

export type VehicleStatus = 'pending' | 'charging' | 'completed';

export interface StationConfig {
  totalPowerKw: number;
  plugCount: number;
  plugMaxPowerKw: number;
}

export interface Vehicle {
  id: string;
  requestedKwh: number;
  priority: VehiclePriority;
  status: VehicleStatus;
  allocatedKw: number;
  chargedKwh: number;
  connectedAt: Date;
}

export interface ActivePlug {
  vehicleId: string;
  allocatedKw: number;
}

export interface QueueItem {
  vehicleId: string;
  requestedKwh: number;
  priority: VehiclePriority;
  timestamp: number;
}

export interface StationStatus {
  totalPowerKw: number;
  plugCount: number;
  plugMaxPowerKw: number;
  availablePlugs: number;
  activePlugs: ActivePlug[];
  queueLength: number;
  queue: QueueItem[];
}

export interface VehicleInput {
  id: string;
  requestedKwh: number;
  priority: VehiclePriority;
}

class Station {
  private totalPowerKw: number = 0;
  private plugCount: number = 0;
  private plugMaxPowerKw: number = 0;
  private activePlugs: ActivePlug[] = [];
  private queue: QueueItem[] = [];
  private vehicles: Record<string, Vehicle> = {};
  private isInitialized: boolean = false;

  init(config: StationConfig): void {
    this.totalPowerKw = config.totalPowerKw;
    this.plugCount = config.plugCount;
    this.plugMaxPowerKw = config.plugMaxPowerKw;
    this.activePlugs = [];
    this.queue = [];
    this.vehicles = {};
    this.isInitialized = true;
  }

  getStatus(): StationStatus {
    return {
      totalPowerKw: this.totalPowerKw,
      plugCount: this.plugCount,
      plugMaxPowerKw: this.plugMaxPowerKw,
      availablePlugs: this.plugCount - this.activePlugs.length,
      activePlugs: this.activePlugs,
      queueLength: this.queue.length,
      queue: this.queue
    };
  }

  addVehicle(vehicle: VehicleInput): void {
    this.vehicles[vehicle.id] = {
      id: vehicle.id,
      requestedKwh: vehicle.requestedKwh,
      priority: vehicle.priority,
      status: 'pending',
      allocatedKw: 0,
      chargedKwh: 0,
      connectedAt: new Date()
    };
    this.queue.push({
      vehicleId: vehicle.id,
      requestedKwh: vehicle.requestedKwh,
      priority: vehicle.priority,
      timestamp: Date.now()
    });
    this.sortQueue();
  }

  private sortQueue(): void {
    const priorityMap: Record<VehiclePriority, number> = {
      emergency: 0,
      vip: 1,
      normal: 2
    };
    this.queue.sort((a, b) => {
      if (priorityMap[a.priority] !== priorityMap[b.priority]) {
        return priorityMap[a.priority] - priorityMap[b.priority];
      }
      return a.timestamp - b.timestamp;
    });
  }

  assignPlug(vehicleId: string): boolean {
    if (this.activePlugs.length < this.plugCount) {
      this.activePlugs.push({ vehicleId, allocatedKw: 0 });
      if (this.vehicles[vehicleId]) {
        this.vehicles[vehicleId].status = 'charging';
      }
      // Remove from queue
      this.queue = this.queue.filter(q => q.vehicleId !== vehicleId);
      return true;
    }
    return false;
  }

  releasePlug(vehicleId: string): void {
    this.activePlugs = this.activePlugs.filter(p => p.vehicleId !== vehicleId);
    if (this.vehicles[vehicleId]) {
      this.vehicles[vehicleId].status = 'completed';
      this.vehicles[vehicleId].allocatedKw = 0;
    }
  }

  getChargingVehicles(): Vehicle[] {
    return Object.values(this.vehicles).filter(v => v.status === 'charging');
  }

  getAllVehicles(): Vehicle[] {
    return Object.values(this.vehicles);
  }
}

// Export singleton instance
const stationInstance = new Station();
export default stationInstance;
