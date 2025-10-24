import axios from "axios";
import { config } from "./config";
import { MY_WALLET_ADDRESS } from "./constants";

const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;

async function callHistoryEvents() {
    const url =
        `https://api.1inch.com/history/v2.0/history/${MY_WALLET_ADDRESS}/events`;

    const config = {
        headers: {
            Authorization: DEV_PORTAL_API_TOKEN,
        },
        params: {
            limit: 4,
            chainId: "8453",
        },
        paramsSerializer: {
            indexes: null,
        },
    };

    try {
        const response = await axios.get(url, config);
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error(error);
    }
}

callHistoryEvents();