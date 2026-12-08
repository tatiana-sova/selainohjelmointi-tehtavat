const distances = [165, 626, 148, 12, 81, 181];

console.log(distances.length);

distances.push(8);
distances.push(533);
distances.push(76);
console.log(distances);

const i = distances.indexOf(148);
distances.splice(i, 1);
console.log(distances);