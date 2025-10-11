import dotenv from 'dotenv';
import { Hex } from 'viem';

dotenv.config();

export const PRIVATE_KEY = process.env.PRIVATE_KEY as Hex;
export const RPC_URL = process.env.RPC_URL;
