'use client';

import { useState } from 'react';

export interface Claim {
    id: string;
    text: string;
}

export interface AssistantResponse {
    headline1: string;
    headline2: string;
    usedClaimIds: string[];
}

const ALLOWED_CLAIMS: Claim[] = [
    { id: 'c1', text: '100% Privacy Safe' },
    { id: 'c2', text: 'Zero Latency Decisioning' },
    { id: 'c3', text: '5-minute Integration' },
    { id: 'c4', text: 'GDPR/CCPA Compliant' },
];

export function useCopyAssistant() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generateCopy = async (prompt: string): Promise<AssistantResponse> => {
        setLoading(true);
        setError(null);

        const simulateCall = async (retry = false): Promise<AssistantResponse> => {
            await new Promise((resolve) => setTimeout(resolve, 1000));

            const mockLLMOutput: AssistantResponse = {
                headline1: 'Personalize without compromising privacy.',
                headline2: 'Edge-native decisioning slice.',
                usedClaimIds: retry ? ['c1', 'c2'] : (Math.random() > 0.5 ? ['c1', 'c2', 'invalid-id'] : ['c1', 'c2']),
            };

            const allowedIds = ALLOWED_CLAIMS.map((c) => c.id);
            const isValid = mockLLMOutput.usedClaimIds.every((id) => allowedIds.includes(id));

            if (!isValid) {
                if (!retry) {
                    console.warn('Invalid claims detected, retrying...');
                    return simulateCall(true);
                } else {
                    console.error('Invalid claims on retry, falling back.');
                    return {
                        headline1: 'Fastify-powered personalization.',
                        headline2: 'Secure, fast, and private.',
                        usedClaimIds: [],
                    };
                }
            }

            return mockLLMOutput;
        };

        try {
            return await simulateCall();
        } catch (err) {
            setError('Generation failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { generateCopy, loading, error, allowedClaims: ALLOWED_CLAIMS };
}
