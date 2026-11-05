
import env from "../config/env.js";

const BASE_URL = "https://api.ngnmarket.com/v1";

const getMarketData = async (path) => {
    const apiKey = env.NGN_MARKET_API_KEY;

    if (!apiKey) {
        throw new Error("NGN_MARKET_API_KEY is missing");
    }

    const response = await fetch(`${BASE_URL}${path}`, {
        headers: {
            Authorization: `Bearer ${apiKey}`,
            Accept: "application/json"
        },
        signal: AbortSignal.timeout(15000)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
        const message =
            data?.error?.message || "Market data request failed";

        const error = new Error(message);
        error.statusCode = response.status;
        throw error;
    }

    return data;
};

const findQuote = (records, symbol) => {
    if (!Array.isArray(records)) {
        throw new Error("Unexpected market data response");
    }

    return records.find(
        (record) =>
            record.symbol?.toUpperCase() === symbol.trim().toUpperCase()
    );
};

const normalizeQuote = ({
    record,
    symbol,
    price,
    currency,
    timestamp,
    delayed = false,
    source
}) => {
    if (!record || !Number.isFinite(price) || price <= 0) {
        throw new Error(`No valid price found for ${symbol}`);
    }

    const quoteTime = new Date(timestamp);

    if (!timestamp || Number.isNaN(quoteTime.getTime())) {
        throw new Error(`Invalid quote timestamp for ${symbol}`);
    }

    return {
        symbol: record.symbol,
        price,
        currency,
        quoteTime, 
        delayed,
        source
    };
};

// NGX STOCK QUOTE
export const getNgxStockQuote = async (symbol) => {
    if (typeof symbol !== "string" || !symbol.trim()) {
        throw new Error("Stock symbol is required");
    }

    const normalizedSymbol = symbol.trim().toUpperCase();

    const response = await getMarketData(
        `/companies?search=${encodeURIComponent(normalizedSymbol)}&limit=1`
    );

    const record = response.data?.data?.[0];

    if (!record || record.symbol?.toUpperCase() !== normalizedSymbol) {
        throw new Error(`NGX stock ${normalizedSymbol} was not found`);
    }

    return normalizeQuote({
        record,
        symbol: record.symbol,
        price: record.price,
        currency: "NGN",
        timestamp: record.last_updated,
        source: "NGN Market"
    });
};

// NGX ETF QUOTE
export const getNgxEtfQuote = async (symbol) => {
    if (typeof symbol !== "string" || !symbol.trim()) {
        throw new Error("ETF symbol is required");
    }

    const response = await getMarketData("/etfs");

    const record = findQuote(response.data?.data, symbol);

    if (!record) {
        throw new Error(
            `NGX ETF ${symbol.trim().toUpperCase()} was not found`
        );
    }

    return normalizeQuote({
        record,
        symbol: record.symbol,
        price: record.current_price,
        currency: "NGN",
        timestamp: record.stats_updated_at,
        source: "NGN Market"
    });
};

// US STOCK AND ETF QUOTE
export const getUsQuote = async (symbol) => {
    if (typeof symbol !== "string" || !symbol.trim()) {
        throw new Error("US ticker symbol is required");
    }

    const response = await getMarketData(
        `/us/tickers?search=${encodeURIComponent(symbol.trim())}&limit=10`
    );

    const record = findQuote(response.data?.data, symbol);

    if (!record) {
        throw new Error(
            `US ticker ${symbol.trim().toUpperCase()} was not found`
        );
    }

    return normalizeQuote({
        record,
        symbol: record.symbol,
        price: record.last_price,
        currency: "USD",
        timestamp: record.quote_time,
        delayed: record.is_delayed === 1 || record.is_delayed === true,
        source: "NGN Market"
    });
};
