import axios from "axios";
import { config } from "./config";
import { USDC_BASE_ADDRESS, WETH_BASE_ADDRESS } from "./constants";

const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;

async function callPrices(tokenAddress: string) {
  const url =
    `https://api.1inch.com/price/v1.1/8453/${tokenAddress}`;

  const config = {
    headers: {
      Authorization: DEV_PORTAL_API_TOKEN,
    },
    params: {
      currency: "USD",
    },
    paramsSerializer: {
      indexes: null,
    },
  };

  try {
    const response = await axios.get(url, config);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

//callPrices(WETH_BASE_ADDRESS);
callPrices([WETH_BASE_ADDRESS, USDC_BASE_ADDRESS].join(','));