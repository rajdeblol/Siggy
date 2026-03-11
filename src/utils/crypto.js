import axios from 'axios';

// A helper to extract potential crypto symbols from a message
export function extractCryptoSymbol(message) {
    const upperMsg = message.toUpperCase();
    // Common symbols (add more as needed)
    const symbols = ['BTC', 'ETH', 'SOL', 'XRP', 'ADA', 'DOGE', 'DOT', 'AVAX', 'LINK', 'MATIC'];

    for (const symbol of symbols) {
        // Check if the symbol exists as a distinct word
        const regex = new RegExp(`\\b${symbol}\\b`);
        if (regex.test(upperMsg)) {
            return symbol;
        }
    }

    // Specific word mapping
    if (upperMsg.includes('BITCOIN')) return 'BTC';
    if (upperMsg.includes('ETHEREUM')) return 'ETH';
    if (upperMsg.includes('SOLANA')) return 'SOL';
    if (upperMsg.includes('RIPPLE')) return 'XRP';
    if (upperMsg.includes('CARDANO')) return 'ADA';
    if (upperMsg.includes('DOGECOIN')) return 'DOGE';

    return null;
}

export async function fetchCryptoPrice(symbol) {
    const apiKey = import.meta.env.VITE_CMC_API_KEY;
    if (!apiKey) {
        console.warn("CoinMarketCap API key is missing.");
        return null;
    }

    try {
        // We use the Vite proxy /api/cmc to bypass CORS
        const response = await axios.get('/api/cmc/v1/cryptocurrency/quotes/latest', {
            params: {
                symbol: symbol
            },
            headers: {
                'X-CMC_PRO_API_KEY': apiKey
            }
        });

        const data = response.data.data[symbol];
        if (data && data.quote && data.quote.USD) {
            return {
                price: data.quote.USD.price,
                percent_change_24h: data.quote.USD.percent_change_24h
            };
        }
        return null;
    } catch (error) {
        console.error("Error fetching crypto price:", error);
        return null;
    }
}
