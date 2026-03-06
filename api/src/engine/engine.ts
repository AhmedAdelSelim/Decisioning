import type { Visitor, Config, Variant, Condition, Conditions, Operator } from '../models/types.js';

export function filterVisitor(visitor: Visitor): Partial<Visitor> {
    if (!visitor.marketingConsent) {
        return {
            country: visitor.country,
            language: visitor.language,
            deviceType: visitor.deviceType,
            referrerDomain: visitor.referrerDomain,
            url: visitor.url,
            marketingConsent: visitor.marketingConsent,
        };
    }
    return visitor;
}

function evaluateCondition(visitorValue: any, condition: Condition | any): boolean {
    if (condition === undefined || visitorValue === undefined) return false;

    if (typeof condition !== 'object' || condition === null || Array.isArray(condition) || !('op' in condition)) {
        return visitorValue === condition;
    }

    const { op, value } = condition as Condition;

    switch (op) {
        case 'eq':
            return visitorValue === value;
        case 'in':
            return Array.isArray(value) && value.includes(visitorValue);
        case 'contains':
            return typeof visitorValue === 'string' && visitorValue.includes(value);
        case 'regex':
            return typeof visitorValue === 'string' && new RegExp(value).test(visitorValue);
        default:
            return false;
    }
}

export function decide(visitor: Visitor, config: Config): Variant & { configVersion: string } {
    const filteredVisitor = filterVisitor(visitor);

    for (const rule of config.rules) {
        let match = true;
        for (const [key, condition] of Object.entries(rule.conditions)) {
            if (!evaluateCondition((filteredVisitor as any)[key], condition)) {
                match = false;
                break;
            }
        }
        if (match) {
            return { ...rule.result, configVersion: config.configVersion };
        }
    }

    return { ...config.fallback, configVersion: config.configVersion };
}
