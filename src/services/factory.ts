import { Hex, parseAbiItem, WalletClient } from "viem";
import { FACTORY_ADDRESS } from "../constants";
import { publicClient } from "../utils/web3";

const FACTORY_ABI = [parseAbiItem("function createToken(bytes memory args, bytes memory signature) payable")];

export const createToken = async (wallet: WalletClient, data: Hex, signature: Hex, value: bigint): Promise<string> => {
  if (!wallet.account) {
    throw new Error("Wallet is undefined");
  }

  try {
    const gas = await publicClient.estimateContractGas({
      address: FACTORY_ADDRESS,
      abi: FACTORY_ABI,
      functionName: 'createToken',
      args: [data, `${signature}`],
      account: wallet.account.address,
      value,
    });
    console.log(`gas: ${gas}`);

    const tx = await wallet.writeContract({
      address: FACTORY_ADDRESS,
      abi: FACTORY_ABI,
      functionName: 'createToken',
      args: [data, signature],
      chain: wallet.chain,
      account: wallet.account,
      value,
      gas,
    });


    console.log(`transaction ${tx} sending...`);
    const receipt = await publicClient.waitForTransactionReceipt({
      hash: tx,
    });
    const tokenAddress = receipt.logs[0].address;
    console.log(`TOKEN CREATED: ${tokenAddress}`);
    return tokenAddress;
  } catch (error) {
    console.error('Failed to create token:', error);
    throw error;
  }
}