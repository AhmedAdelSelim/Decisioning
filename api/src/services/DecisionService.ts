import type { Config, Visitor } from '../models/types.js';
import { decide } from '../engine/engine.js';

export class DecisionService {
    private configs: Record<string, Config> = {
        'site-default': {
            configVersion: 'v2.0.0',
            rules: [
                {
                    id: 'rule-premium-mobile',
                    conditions: {
                        deviceType: 'mobile',
                        country: { op: 'in', value: ['US', 'UK', 'CA'] }
                    },
                    result: {
                        variantId: 'premium-mobile',
                        headline: 'The Full Experience, Anywhere.',
                        flags: { highRes: true, showCompactMenu: true },
                    },
                },
                {
                    id: 'rule-organic-search',
                    conditions: {
                        referrerDomain: { op: 'regex', value: '.*google\\..*' }
                    },
                    result: {
                        variantId: 'search-welcome',
                        headline: 'Found us on Search? Welcome!',
                        flags: { showOffer: true },
                    },
                },
            ],
            fallback: {
                variantId: 'standard-default',
                headline: 'Experience Simple Personalization.',
                flags: {},
            },
        },
    };

    public getDecision(visitor: Visitor, siteId: string) {
        const config = this.configs[siteId] || this.configs['site-default'];
        return decide(visitor, config!);
    }

    public getConfig(siteId: string): Config | null {
        return this.configs[siteId] || null;
    }
}
