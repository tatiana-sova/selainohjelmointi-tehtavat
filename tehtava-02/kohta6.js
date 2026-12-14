const arrayMeasurements = [
    { batchid: 434, unit: "ounce", weight: 12.21 }, 
    { batchid: 414, unit: "gram", weight: 199.54 }, 
    { batchid: 522, unit: "ounce", weight: 18.88 }
];

const convertOuncesToGrams = (measurements) => {
    return measurements.map((measurement) => ({...measurement, unit: "gram", weight:
        measurement.unit === "gram"
        ? measurement.weight
        : Math.round(measurement.weight * 28.349523125 * 100) / 100
    }));
};

console.log(convertOuncesToGrams(arrayMeasurements));