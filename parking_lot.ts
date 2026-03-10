enum VehicleType {
    CAR = 'car',
    MOTORCYCLE = 'motorcycle',
    TRUCK = 'truck'
}

abstract class Vehicle {
    public vehicle_type: VehicleType;
    public vehicle_license: string;
}

abstract class ParkingSpot {
    public isOccupied: boolean;
}

class Ticket {
    public vehicle: Vehicle;
    public parking_spot: ParkingSpot;
    public ticketNo: string;
    public entryTime: Date;
    public exitTime: Date;
    public totalFee: number;
}

class ParkingLot {
}

class Gate {
    public gateId: string;
}

class EntryGate extends Gate {}

class ExitGate extends Gate {}