import { expect, it } from 'vitest';
import { getSupportedModels } from '../../lib/pricing-models';

it('maps the gateway RPC catalog to one public pricing row per model name', async () => {
  expect(await getSupportedModels()).toEqual([
    {
      company: 'OpenAI',
      model: 'Example Vision',
      pricing: [{ threshold: 0, pricing: { input: 0.25, output: 1.5 } }],
      inputModalities: ['text', 'image'],
      minimumTier: 'plus',
      quotaLimited: true,
      limitedTimeOffer: false,
      deprecationDate: '',
    },
  ]);
});
