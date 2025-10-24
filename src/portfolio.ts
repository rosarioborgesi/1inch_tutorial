import axios, { AxiosRequestConfig } from "axios";
import { config } from "./config";
import { computeAddress } from "ethers";

const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;
const walletAddress = computeAddress(config.privateKey);

export async function callPortfolioTokensSnapshot() {
    const url = "https://api.1inch.com/portfolio/portfolio/v5.0/tokens/snapshot";
  
    const config = {
      headers: {
        Authorization: `Bearer ${DEV_PORTAL_API_TOKEN}`,
      },
      params: {
        addresses: [walletAddress],
        chain_id: "8453",
      },
      paramsSerializer: {
        indexes: null,
      },
    };
  
    try {
      const response = await axios.get(url, config);
      console.log(response.data);
    } catch (error) {
      console.error('Error fetching portfolio tokens:', error);
      throw error;
    }
  }
  
  callPortfolioTokensSnapshot();