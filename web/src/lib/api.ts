export interface Decision {
    variantId: string;
    headline: string;
    flags: Record<string, boolean>;
    configVersion: string;
}

export interface Visitor {
    visitorId?: string;
    country?: string;
    language?: string;
    deviceType?: 'mobile' | 'desktop' | 'tablet';
    referrerDomain?: string;
    url?: string;
    marketingConsent: boolean;
    siteId: string;
}

export async function getDecision(visitor: Visitor): Promise<Decision> {
    const res = await fetch('http://localhost:3001/decide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visitor),
    });

    if (!res.ok) {
        throw new Error('Failed to fetch decision');
    }

    return res.json();
}

export async function getConfig(siteId: string) {
    const res = await fetch(`http://localhost:3001/config/${siteId}`);
    if (!res.ok) {
        throw new Error('Failed to fetch config');
    }
    return res.json();
}
