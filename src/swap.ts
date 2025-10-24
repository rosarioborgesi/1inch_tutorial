import { FusionSDK, NetworkEnum, OrderStatus, PrivateKeyProviderConnector, Web3Like, } from "@1inch/fusion-sdk";
import { computeAddress, formatUnits, JsonRpcProvider } from "ethers";
import { config } from "./config";
import { USDC_BASE_ADDRESS, WETH_BASE_ADDRESS } from "./constants";

const PRIVATE_KEY = config.privateKey;
const NODE_URL = config.nodeUrl;
const DEV_PORTAL_API_TOKEN = config.devPortalApiToken;

const AMOUNT = 60000000000000;


const ethersRpcProvider = new JsonRpcProvider(NODE_URL)

const ethersProviderConnector: Web3Like = {
    eth: {
        call(transactionConfig): Promise<string> {
            return ethersRpcProvider.call(transactionConfig)
        }
    },
    extend(): void { }
}

const connector = new PrivateKeyProviderConnector(
    PRIVATE_KEY,
    ethersProviderConnector
)

const sdk = new FusionSDK({
    url: 'https://api.1inch.com/fusion',
    network: NetworkEnum.COINBASE,
    blockchainProvider: connector,
    authKey: DEV_PORTAL_API_TOKEN
})

async function main() {
    // WETH - USDC
    const params = {  
        fromTokenAddress: WETH_BASE_ADDRESS,
        toTokenAddress: USDC_BASE_ADDRESS,
        amount: AMOUNT.toString(),
        walletAddress: computeAddress(PRIVATE_KEY),
        source: 'sdk-test'
    }

    console.log('Params', params)

    const quote = await sdk.getQuote(params);

    console.log('Quote', quote);

    if (!quote || !quote.presets || !quote.recommendedPreset) {
        throw new Error("No quote found");
    }

    const dstTokenDecimals = 6;
    console.log('Auction start amount', formatUnits(quote.presets[quote.recommendedPreset].auctionStartAmount, dstTokenDecimals));
    console.log('Auction end amount', formatUnits(quote.presets[quote.recommendedPreset].auctionEndAmount), dstTokenDecimals);

    const preparedOrder = await sdk.createOrder(params);

    console.log('PreparedOrder', preparedOrder);

    const info = await sdk.submitOrder(preparedOrder.order, preparedOrder.quoteId);

    console.log('OrderHash', info.orderHash);

    const start = Date.now();

    while (true) {
        try {
            const data = await sdk.getOrderStatus(info.orderHash);

            if (data.status === OrderStatus.Filled) {
                console.log('fills', data.fills);
                break;
            }

            if (data.status === OrderStatus.Expired) {
                console.log('Order Expired');
                break;
            }

            if (data.status === OrderStatus.Cancelled) {
                console.log('Order Cancelled');
                break;
            }
        } catch (e) {
            console.log(e);
        }

    }

    console.log('Order executed for', (Date.now() - start) / 1000, 'sec');
}

main()