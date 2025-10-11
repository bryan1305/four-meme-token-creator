import dotenv from 'dotenv';
import { PrepareTokenDetails } from './api/four-meme-api';
import * as path from 'path';
import { FourMemeService } from './services/four-meme-service';

dotenv.config();

async function main() {
    const fourMemeService = new FourMemeService();
    await fourMemeService.init();
    const imagePath = path.join(__dirname, 'images', 'image2.png');
    const tokenDetails: PrepareTokenDetails = {
        name: 'Test2',
        symbol: 'TEST2',
        description: 'Test token2',
        imagePath: imagePath,
        twitter: 'https://x.com/test2'
    };
    await fourMemeService.createToken(tokenDetails);
}

if (require.main === module) {
    main().catch(console.error);
} 