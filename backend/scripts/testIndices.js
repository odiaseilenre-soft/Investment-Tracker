import 'dotenv/config';
import env from '../config/env.js';
import { application } from 'express';

const apikey = env.NGN_MARKET_API_KEY;
if (!apikey) {
    throw new Error("API KEY is missing");
}

try {
    const response = await fetch(
        "https://api.ngnmarket.com/v1/indices",
        {
            headers: {
                Authorization: `Bearer ${apikey}`,
                Accept: "application/json"
            },
            signal: AbortSignal.timeout(15000)
        }

    );
    console.log("HTTP Status", response.status);
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
} catch (error) {
    console.error("error details". error.message)
}