import axios from "axios";
import readline from "readline";
import './loadEnv.js';

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

async function currencyConvertor(target, base, amount) {
    try {
        const apiKey = process.env.EXCHANGE_RATE_API_KEY;
        if (!apiKey) {
            throw new Error('EXCHANGE_RATE_API_KEY is missing from Project/.env');
        }
        const baseCode = base.trim().toUpperCase();
        const targetCode = target.trim().toUpperCase();
        const res = await axios.get(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${baseCode}`);
        const rates = res.data.conversion_rates;
        if (!rates || rates[targetCode] === undefined) {
            console.log(`Currency code ${targetCode} not found`);
            return;
        }
        const converted = amount * rates[targetCode];
        console.log(`${amount} ${baseCode} = ${converted} ${targetCode}`);
    } catch (error) {
        console.log("Error fetching exchange rate : ", error);
    }
}

rl.question("Enter target currency : ", (target) => {
    rl.question("Enter Base Currency : ", (base) => {
        rl.question("Enter Amount to be converted : ", (amount) => {
            rl.close();
            currencyConvertor(target, base, parseFloat(amount));
        });
    });
});