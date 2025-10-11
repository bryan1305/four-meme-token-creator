import dotenv from 'dotenv';
import { createPublicClient, http } from "viem";
import { bsc } from "viem/chains";
import { RPC_URL } from './config';

dotenv.config();

export const BSC_RPC_URL = RPC_URL || 'https://bsc-dataseed.binance.org';

export const publicClient = createPublicClient({
  chain: bsc,
  transport: http(BSC_RPC_URL)
});
