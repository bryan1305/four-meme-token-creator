import { createWalletClient, Hex, http, WalletClient } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { BSC_RPC_URL } from "../utils/web3"

export const getWalletClient = (privateKey: Hex) => {
  return createWalletClient({
    account: privateKeyToAccount(privateKey),
    transport: http(BSC_RPC_URL)
  })
}

// You are sign in Meme 455083
export const signMessage = async (wallet: WalletClient, message: string) => {
  if (!wallet.account) {
    throw new Error("Wallet is undefined");
  }
  return await wallet.signMessage({ message, account: wallet.account });
}