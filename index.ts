

function sayHello (message: string|number): void {
    console.log(message);
    return;
}

sayHello("Nina");
sayHello(5);

function add(number1:number, number2:number): number {
    return number1 + number2;
}

add(5,10);

function addRide(location: string, length: number): string {
    return `Finished ride from ${location} and it took ${length} kilometers`;
}

const userInfo: [string, number, boolean] = ["Nina", 33, true]; //tuple

const location: [number, number, string] = [40.7128, -74.0060, "New York City"];
// type LocationType = [number, number, string];
// const location: LocationType[] = [
    //[40.7128, -74.0060, "New York City"]
    //[40.7128, -74.0060, "New York City"]
//];