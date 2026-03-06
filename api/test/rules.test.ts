import { describe, test, expect } from '@jest/globals';
import { decide, filterVisitor } from '../src/engine/engine.js';
import type { Config, Visitor } from '../src/models/types.js';

const mockConfig: Config = {
    configVersion: 'v2',
    rules: [
        {
            id: 'rule-in-operator',
            conditions: {
                country: { op: 'in', value: ['US', 'CA'] }
            },
            result: {
                variantId: 'north-america',
                headline: 'Welcome NA!',
                flags: {},
            },
        },
        {
            id: 'rule-regex-operator',
            conditions: {
                referrerDomain: { op: 'regex', value: 'google\\..*' }
            },
            result: {
                variantId: 'google-organic',
                headline: 'Hello Google!',
                flags: {},
            },
        },
    ],
    fallback: {
        variantId: 'default',
        headline: 'Default',
        flags: {},
    },
};

describe('Advanced Rule Engine', () => {
    test('should match using "in" operator', () => {
        const visitor: Visitor = {
            country: 'US',
            marketingConsent: true,
        };
        const decision = decide(visitor, mockConfig);
        expect(decision.variantId).toBe('north-america');
    });

    test('should match using "regex" operator', () => {
        const visitor: Visitor = {
            referrerDomain: 'google.com',
            marketingConsent: true,
        };
        const decision = decide(visitor, mockConfig);
        expect(decision.variantId).toBe('google-organic');
    });

    test('should match using shorthand equality', () => {
        const configShorthand: Config = {
            ...mockConfig,
            rules: [
                {
                    id: 'shorthand',
                    conditions: { deviceType: 'mobile' },
                    result: { variantId: 'm-shorthand', headline: 'M', flags: {} }
                }
            ]
        };
        const decision = decide({ deviceType: 'mobile', marketingConsent: true }, configShorthand);
        expect(decision.variantId).toBe('m-shorthand');
    });

    test('consent boundary still applies', () => {
        const visitor: Visitor = {
            visitorId: 'user-123',
            marketingConsent: false,
        };
        const configWithVisitor: Config = {
            ...mockConfig,
            rules: [
                {
                    id: 'v-rule',
                    conditions: { visitorId: 'user-123' },
                    result: { variantId: 'v-matched', headline: 'V', flags: {} }
                }
            ]
        };
        const decision = decide(visitor, configWithVisitor);
        expect(decision.variantId).toBe('default');
    });
});
