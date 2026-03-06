import { z } from 'zod';

export const VisitorSchema = z.object({
    visitorId: z.string().optional(),
    country: z.string().optional(),
    language: z.string().optional(),
    deviceType: z.enum(['mobile', 'desktop', 'tablet']).optional(),
    referrerDomain: z.string().optional(),
    url: z.string().optional(),
    marketingConsent: z.boolean().default(false),
});

export type Visitor = z.infer<typeof VisitorSchema>;

export type Operator = 'eq' | 'in' | 'contains' | 'regex';

export interface Condition {
    op: Operator;
    value: any;
}

export type Conditions = Record<string, Condition | any>;

export interface Variant {
    variantId: string;
    headline: string;
    flags: Record<string, boolean>;
}

export interface Rule {
    id: string;
    conditions: Conditions;
    result: Variant;
}

export interface Config {
    configVersion: string;
    rules: Rule[];
    fallback: Variant;
}
