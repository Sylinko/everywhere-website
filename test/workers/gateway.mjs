import { WorkerEntrypoint } from 'cloudflare:workers';

// GatewayBinding.getModels() returns a record keyed by model ID over RPC.
export class GatewayBinding extends WorkerEntrypoint {
  getModels() {
    const model = {
      provider: 'openai',
      info: {
        name: ' Example Vision ',
        modalities: { input: ['text', 'image'] },
      },
      pricing: [{ threshold: 0, pricing: { input: 0.25, output: 1.5 } }],
      availablePlan: 'plus',
      quotaLimited: true,
      limitedTimeOffer: false,
    };
    return { 'example-vision': model, 'example-vision-alias': model };
  }
}
