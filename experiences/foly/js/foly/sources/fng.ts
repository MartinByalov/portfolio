import { source, pickOne, fail } from './util.js';
import { rightsEvidence, validateDiscoveryRights } from '../rights.js';
import type { FolyRawDiscovery, FolySource } from '../types.js';

interface FngItem {
  objectId?: number;
  mediaId?: number;
  metadataLicense?: string;
  mediaLicense?: string;
  provenance?: string;
  metadataEvidence?: string;
  image?: string;
  url?: string;
  mediaSha256?: string;
  title?: string;
}

interface FngDataset {
  metadataEvidence?: string;
  mediaEvidence?: string;
  prefixSha256?: string;
  items?: FngItem[];
}

const ORIGIN = 'https://kokoelma.kansallisgalleria.fi';
const PROVENANCE = `${ORIGIN}/api/v1/objects`;
const METADATA = 'https://www.avoindata.fi/data/api/3/action/package_show?id=4d6bbc3f-792e-458d-818e-7cafd6daa288';

const sources: FolySource[] = [
  source('finnishGallery', 'Finnish National Gallery', 'Art', async ({ json, random }) => {
    const dataset = (await json(new URL('../../../data/foly-fng.json', import.meta.url).href)) as FngDataset | null;
    if (
      dataset?.metadataEvidence !== METADATA ||
      dataset.mediaEvidence !== `${ORIGIN}/docs/swagger.json` ||
      !/^[a-f0-9]{64}$/.test(dataset.prefixSha256 || '')
    ) {
      return fail('Unreviewed FNG dataset');
    }
    const row = pickOne(
      random,
      dataset.items?.filter(
        (item) =>
          Number.isSafeInteger(item.objectId) &&
          (item.objectId ?? 0) > 0 &&
          Number.isSafeInteger(item.mediaId) &&
          (item.mediaId ?? 0) > 0 &&
          item.metadataLicense === 'CC0' &&
          item.mediaLicense === 'CC0' &&
          item.provenance === PROVENANCE &&
          item.metadataEvidence === METADATA &&
          item.image === `${ORIGIN}/media-assets/1/jpg/1000/${item.mediaId}.jpg` &&
          item.url === `${ORIGIN}/en/object/${item.objectId}` &&
          /^[a-f0-9]{64}$/.test(item.mediaSha256 || '') &&
          typeof item.title === 'string' &&
          item.title.trim().length > 0 &&
          item.title.length <= 200
      )
    );
    if (!row || !row.title || !row.image || !row.url) return fail('No individually licensed FNG image');
    const raw: FolyRawDiscovery = {
      title: row.title,
      subject: 'Museum collection',
      image: row.image,
      url: row.url,
      credit: 'Finnish National Gallery. CC0.',
    };
    raw.rights = rightsEvidence({
      ...raw,
      metadataLicense: 'CC0',
      mediaLicense: 'CC0',
      metadataLicenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      mediaLicenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      evidence: PROVENANCE,
      deliveryMode: undefined,
      retention: undefined,
    });
    if (!validateDiscoveryRights(raw).ok) return fail('Incomplete FNG image rights');
    return raw;
  }),
];

export default sources;
