Requirements
1. Vehicle Types : Cars, Motorcycles, Trucks
2. Floors : Multiple Floors
3. Lot : Just one parking lot as of now
4. Pricing : Charging per hour, different rates for different vehicle types
5. Special Spots: Handicapped Spots, Compact Spots, Large Spots

First We need to Identidy the entities (the physical things that exists)
1. Vehicle
2. ParkingSpot
3. ParkingFloor
4. ParkingLot
5. Ticket
6. Gate -> EntryGate, ExitGate
7. FeeCalculator
8. PricingStrategy (CarPricing, BikePricing, TruckPricing)

# Entry and Exitgate are different entities cause they does different things, yet they share something like gate_id in common, that is why they extends Gate
# FeeCalculator is responsible for calling different PricingStrategies

# ParkingSpot should be an abstract class, because there are three different Spots: so they share the logic of sharing space tovehicles but differ in pricing. Shared Data + Some Shared behaviour but differ on specifics