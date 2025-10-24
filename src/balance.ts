import axios from "axios";
import { config } from "./config";
import { MY_WALLET_ADDRESS, WETH_BASE_ADDRESS } from "./constants";

const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;

async function callBalance() {
    const url =
        "https://api.1inch.com/balance/v1.2/8453/balances/" + MY_WALLET_ADDRESS;

    const config = {
        headers: {
            Authorization: DEV_PORTAL_API_TOKEN,
        },
        params: {},
        paramsSerializer: {
            indexes: null,
        },
    };

    try {
        const response = await axios.get(url, config);
        //console.log(response.data);

        const nonZeroTokens = Object.entries(response.data).filter(([_, balance]) =>
            balance !== '0' && balance !== '0.0' && parseFloat(balance as string) > 0
        );
        console.log('🪙 Non-zero tokens:', nonZeroTokens);

        const wethBalance = (nonZeroTokens.find(([address]) => address === WETH_BASE_ADDRESS)?.[1] as unknown as number) / 10 ** 18;
        console.log('🪙 WETH Balance:', wethBalance);
    } catch (error) {
        console.error(error);
    }
}

callBalance();