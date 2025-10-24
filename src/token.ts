import axios from "axios";
import { config } from "./config";
import { WETH_BASE_ADDRESS, USDC_BASE_ADDRESS } from "./constants";

const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;

// 404 not found
export async function callTokenCustom() {
    const url = "https://api.1inch.com/token/v1.4/8453/custom";

    const config = {
        headers: {
            Authorization: `Bearer ${DEV_PORTAL_API_TOKEN}`,
        },
        params: {
            addresses: [WETH_BASE_ADDRESS, USDC_BASE_ADDRESS],
        },
        paramsSerializer: {
            indexes: null,
        },
    };

    try {
        const response = await axios.get(url, config);
        console.log(response.data);
    } catch (error) {
        console.error('Error fetching token metadata:', error);
        throw error;
    }
}

callTokenCustom();