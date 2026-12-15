import { source, int, pickOne, fail } from './util.js';
import { rightsEvidence, validateDiscoveryRights } from '../rights.js';
import type { FolyRawDiscovery, FolySource } from '../types.js';

interface NaturalisSpecies {
  genusOrMonomial: string;
  specificEpithet: string;
}

interface NaturalisItem {
  license?: string;
  sourceSystem?: { code?: string };
  sourceInstitutionID?: string;
  owner?: string;
  id?: string;
  sourceSystemId?: string;
  creator?: string;
  identifications?: Array<{
    taxonRank?: string;
    defaultClassification?: { kingdom?: string };
    scientificName?: Partial<NaturalisSpecies>;
  }>;
  serviceAccessPoints?: Array<{ format?: string; accessUri?: string }>;
}

const BASE = 'https://api.biodiversitydata.nl/v2/multimedia/query/';

const sources: FolySource[] = [
  source('naturalis', 'Naturalis Biodiversity Center', 'Nature', async ({ json, random }) => {
    const evidence = `${BASE}?${new URLSearchParams({
      license: 'CC0',
      'sourceSystem.code': 'NSR',
      _size: '20',
      _from: String(int(random, 100)),
    })}`;
    const response = await json(evidence);
    if (!Array.isArray(response?.resultSet)) return fail('Invalid Naturalis response');
    const candidates: Array<{ item: NaturalisItem; species: NaturalisSpecies; image: string }> = [];
    for (const { item } of response.resultSet as Array<{ item?: NaturalisItem }>) {
      if (
        item?.license !== 'CC0' ||
        item.sourceSystem?.code !== 'NSR' ||
        item.sourceInstitutionID !== 'Naturalis Biodiversity Center' ||
        item.owner !== 'Naturalis Biodiversity Center' ||
        !/^[A-Za-z0-9-]{3,80}@NSR$/.test(item.id || '') ||
        item.id !== `${item.sourceSystemId}@NSR`
      ) {
        continue;
      }
      const species = item.identifications?.find(
        (row) =>
          row.taxonRank === 'species' &&
          row.defaultClassification?.kingdom === 'Animalia' &&
          /^[A-Z][a-z]{1,50}$/.test(row.scientificName?.genusOrMonomial || '') &&
          /^[a-z]{2,60}$/.test(row.scientificName?.specificEpithet || '')
      )?.scientificName as NaturalisSpecies | undefined;
      const image = item.serviceAccessPoints?.find(
        (media) =>
          media.format === 'image/jpeg' &&
          typeof media.accessUri === 'string' &&
          /^https:\/\/images\.naturalis\.nl\/original\/[A-Za-z0-9_().%-]+\.jpg$/.test(media.accessUri) &&
          !/%(?:2e|2f|5c|00)/i.test(media.accessUri) &&
          !media.accessUri.includes('..')
      )?.accessUri;
      if (species && image) candidates.push({ item, species, image });
    }
    const selected = pickOne(random, candidates);
    if (!selected) return fail('No individually CC0 Naturalis animal image');
    const { item, species, image } = selected;
    const raw: FolyRawDiscovery = {
      title: `${species.genusOrMonomial} ${species.specificEpithet}`,
      subject: 'Animal observation',
      description: 'An animal recorded in the Dutch Species Register.',
      image,
      url: `${BASE}?${new URLSearchParams({ sourceSystemId: item.sourceSystemId || '', 'sourceSystem.code': 'NSR', _size: '1' })}`,
      sourcePageUrl: 'https://bioportal.naturalis.nl/en/',
      credit: item.creator ? `${item.creator}. Naturalis Biodiversity Center. CC0.` : 'Naturalis Biodiversity Center. CC0.',
    };
    raw.rights = rightsEvidence({
      ...raw,
      metadataLicense: 'CC0',
      mediaLicense: 'CC0',
      mediaLicenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      evidence,
      deliveryMode: undefined,
      retention: undefined,
    });
    if (!validateDiscoveryRights(raw).ok) return fail('Incomplete Naturalis rights');
    return raw;
  }),
];

export default sources;
