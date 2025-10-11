import axios from 'axios';
import FormData from 'form-data';
import * as fs from 'fs';
import { Address, Hex, WalletClient } from 'viem';
import { signMessage } from '../services/wallet';
import { BNB_LOGO_URL, WBNB_ADDRESS } from '../constants';

const FOUR_MEME_API_URL = 'https://four.meme/meme-api/v1';

export type TokenDetails = {
  name: string;
  symbol: string;
  description: string;
  imageUrl: string;
  twitter: string;
}

export type PrepareTokenDetails = Omit<TokenDetails, 'imageUrl'> & {
  imagePath: string;
}

type ApiResponse<T = string> = {
  code: number;
  msg: string;
  data: T;
}

type CreateTokenData = {
  bamount: string,
  createArg: Hex,
  launchTime: number,
  saleAmount: string,
  serverTime: number,
  signature: Hex,
  tamount: string,
  template: number,
  tokenId: number,
  totalAmount: string
}

export const getNonce = async (address: string): Promise<ApiResponse> => {
  try {
    const payload = {
      accountAddress: address,
      networkCode: "BSC",
      verifyType: "LOGIN"
    }

    const response = await axios.post<ApiResponse>(`${FOUR_MEME_API_URL}/private/user/nonce/generate`, payload);
    return response.data;
  } catch (error) {
    console.error('Error getting nonce:', error);
    throw error;
  }
}

export const verify = async (address: Address, signature: Hex) => {
  const payload = {
    inviteCode: "",
    langType: "EN",
    loginIp: "",
    region: "WEB",
    verifyInfo: {
      address,
      networkCode: "BSC",
      signature,
      verifyType: "LOGIN"
    },
    walletName: "MetaMask"
  };
  try {
    const response = await axios.post<ApiResponse>(`${FOUR_MEME_API_URL}/private/user/login/dex`, payload);
    return response.data.data;
  } catch (error) {
    console.error('Error verifying:', error);
    throw error;
  }
}

export const authorize = async (wallet: WalletClient): Promise<string> => {
  if (!wallet.account) {
    throw new Error("Wallet is undefined");
  }
  try {
    const nonce = await getNonce(wallet.account.address);
    const message = `You are sign in Meme ${nonce.data}`;
    const signature = await signMessage(wallet, message);
    const token = await verify(wallet.account.address, signature);
    return token;
  } catch (error) {
    console.error('Failed to authorize:', error);
    throw error;
  }
}

export const uploadImage = async (imagePath: string, accessToken: string): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', fs.createReadStream(imagePath));

    const response = await axios.post<ApiResponse>(`${FOUR_MEME_API_URL}/private/token/upload`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Meme-Web-Access': `${accessToken}`
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Failed to upload image:', error);
    throw error;
  }
}

export const createTokenData = async (tokenDetails: TokenDetails, accessToken: string): Promise<CreateTokenData> => {
  const launchTime = Date.now();
  const payload = {
    clickFun: false,
    desc: tokenDetails.description,
    funGroup: false,
    imgUrl: tokenDetails.imageUrl,
    label: "Meme",
    launchTime: launchTime,
    lpTradingFee: 0.0025,
    name: tokenDetails.name,
    preSale: 0,
    raisedAmount: 24,
    raisedToken: {
      b0Amount: "8",
      buyFee: "0.01",
      buyTokenLink: "https://pancakeswap.finance/swap",
      deployCost: "0",
      logoUrl: BNB_LOGO_URL,
      minTradeFee: "0",
      nativeSymbol: "BNB",
      networkCode: "BSC",
      platform: "MEME",
      reservedNumber: 10,
      saleRate: "0.8",
      sellFee: "0.01",
      status: "PUBLISH",
      symbol: "BNB",
      symbolAddress: WBNB_ADDRESS,
      totalAmount: "1000000000",
      totalBAmount: "24",
      tradeLevel: ["0.1", "0.5", "1"],
    },
    reserveRate: 0,
    saleRate: 0.8,
    shortName: tokenDetails.symbol,
    symbol: "BNB",
    totalSupply: 1000000000,
    twitterUrl: tokenDetails.twitter,
  }

  try {
    const response = await axios.post<ApiResponse<CreateTokenData>>(`${FOUR_MEME_API_URL}/private/token/create`, payload, {
      headers: {
        'Meme-Web-Access': `${accessToken}`
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error creating token in API:', error);
    throw error;
  }
}

