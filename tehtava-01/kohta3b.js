const deposits = [12.11, 34.22, 31.95, 50.00, 22.50, 200.00];
let sum = 0;

for (let i = 0; i < deposits.length; i++) {
    if (sum < 100) {
        sum += deposits[i];
        console.log(sum);
    }
}  

