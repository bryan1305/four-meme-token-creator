import { WalletClient } from "viem";
import { PRIVATE_KEY } from "../utils/config";
import { getWalletClient } from './wallet';
import { authorize, createTokenData, PrepareTokenDetails, TokenDetails, uploadImage } from "../api/four-meme-api";
import { createToken } from './factory';

export class FourMemeService {
  private wallet: WalletClient;
  private accessToken?: string;

  constructor() {
    const privateKey = PRIVATE_KEY;

    if (!privateKey) {
      throw new Error('Please set PRIVATE_KEY in .env file');
    }
    this.wallet = getWalletClient(privateKey);
  }

  async init() {
    this.accessToken = await authorize(this.wallet);
  }

  async createToken(prepareTokenDetails: PrepareTokenDetails): Promise<string> {
    if (!this.accessToken) {
      throw new Error('Access token is not initialized');
    }
    const imageUrl = await uploadImage(prepareTokenDetails.imagePath, this.accessToken);
    const tokenDetails: TokenDetails = {
      ...prepareTokenDetails,
      imageUrl: imageUrl,
    };

    const data = await createTokenData(tokenDetails, this.accessToken);
    console.log("data:", data);
    return await createToken(this.wallet, data.createArg, data.signature, BigInt(0));
  }

}