enum VehicleType {
    CAR = 'car',
    MOTORCYCLE = 'motorcycle',
    TRUCK = 'truck'
}

// ─── Vehicles ───────────────────────────────────────
abstract class Vehicle {
    public vehicle_type: VehicleType;
    public vehicle_license: string;
}
class Car extends Vehicle {}
class Truck extends Vehicle {}
class Motorcycle extends Vehicle {}

// ─── Parking Spots ──────────────────────────────────
abstract class ParkingSpot {
    public isOccupied: boolean = false;
    abstract isCompatible(vehicle: Vehicle): boolean;
}
class CompactSpot extends ParkingSpot {
    isCompatible(vehicle: Vehicle): boolean {
        return vehicle.vehicle_type === VehicleType.MOTORCYCLE;
    }
}
class LargeSpot extends ParkingSpot {
    isCompatible(vehicle: Vehicle): boolean {
        return vehicle.vehicle_type === VehicleType.TRUCK;
    }
}
class HandicappedSpot extends ParkingSpot {
    isCompatible(vehicle: Vehicle): boolean {
        return vehicle.vehicle_type === VehicleType.CAR;
    }
}

// ─── Ticket ─────────────────────────────────────────
class Ticket {
    public vehicle: Vehicle;
    public parking_spot: ParkingSpot;
    public ticketNo: string;
    public entryTime: Date;
    public exitTime: Date;
    public totalFee: number;
}

// ─── Pricing ─────────────────────────────────────────
interface PricingStrategy {
    charge(ticket: Ticket): number;
}
class CarPricingStrategy implements PricingStrategy {
    charge(ticket: Ticket): number { return 10; }
}
class TruckPricingStrategy implements PricingStrategy {
    charge(ticket: Ticket): number { return 20; }
}
class MotorcyclePricingStrategy implements PricingStrategy {
    charge(ticket: Ticket): number { return 5; }
}
class PeakHourPricingDecorator implements PricingStrategy {
    constructor(private strategy: PricingStrategy) {}
    charge(ticket: Ticket): number {
        return this.strategy.charge(ticket) * 2;
    }
}

// ─── Factory ─────────────────────────────────────────
class PricingFactory {
    static create(type: VehicleType): PricingStrategy {
        if (type === VehicleType.CAR) return new CarPricingStrategy();
        if (type === VehicleType.TRUCK) return new TruckPricingStrategy();
        if (type === VehicleType.MOTORCYCLE) return new MotorcyclePricingStrategy();
        throw new Error("Unknown vehicle type");
    }
}

// ─── Fee Calculator ───────────────────────────────────
class FeeCalculator {
    constructor(private strategy: PricingStrategy) {}
    calculateFee(ticket: Ticket): number {
        return this.strategy.charge(ticket);
    }
}

// ─── Gates ───────────────────────────────────────────
class Gate {
    public gateId: string;
}
class EntryGate extends Gate {
    generateTicket(vehicle: Vehicle, spot: ParkingSpot): Ticket {
        const ticket = new Ticket();
        ticket.vehicle = vehicle;
        ticket.parking_spot = spot;
        ticket.ticketNo = Math.random().toString(36).substring(2, 15);
        ticket.entryTime = new Date();
        spot.isOccupied = true;
        return ticket;
    }
}
class ExitGate extends Gate {
    vehicleLeave(ticket: Ticket): number {
        const strategy = PricingFactory.create(ticket.vehicle.vehicle_type);
        const calculator = new FeeCalculator(strategy);
        const fee = calculator.calculateFee(ticket);
        ticket.exitTime = new Date();
        ticket.totalFee = fee;
        ticket.parking_spot.isOccupied = false;
        return fee;
    }
}

// ─── Parking Structure ───────────────────────────────
class ParkingFloor {
    constructor(public parking_spot: ParkingSpot[]) {}
}
class ParkingLot {
    constructor(public parking_floor: ParkingFloor[]) {}
    getAvailableSpot(vehicle: Vehicle): ParkingSpot {
        for (const floor of this.parking_floor) {
            for (const spot of floor.parking_spot) {
                if (spot.isCompatible(vehicle) && !spot.isOccupied) return spot;
            }
        }
        throw new Error("No available spot found");
    }
}