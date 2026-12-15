// Protected professional experience renderer (decrypted only after server key release)
import { EXPERIENCE_BLOB } from './protected-blobs.js';
import { decryptProtectedHtml } from '../utils/protected-content.js';
import { clearPortfolioUnlock, getPortfolioContentKey } from './about.js';

export async function renderExperiencePage(): Promise<string | null> {
  const key = getPortfolioContentKey();
  if (!key) return null;
  try {
    return await decryptProtectedHtml(EXPERIENCE_BLOB, key);
  } catch {
    clearPortfolioUnlock();
    return null;
  }
}
