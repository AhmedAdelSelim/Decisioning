import type { FastifyInstance } from 'fastify';
import { VisitorSchema } from '../models/types.js';
import { DecisionService } from '../services/DecisionService.js';

export async function decideRoutes(fastify: FastifyInstance, decisionService: DecisionService) {
    fastify.get('/config/:siteId', async (request, reply) => {
        const { siteId } = request.params as { siteId: string };
        const config = decisionService.getConfig(siteId);

        if (!config) {
            return reply.status(404).send({ error: 'Config not found' });
        }

        reply.header('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
        return config;
    });

    fastify.post('/decide', async (request, reply) => {
        const visitorResult = VisitorSchema.safeParse(request.body);

        if (!visitorResult.success) {
            return reply.status(400).send({ error: 'Invalid visitor data', details: visitorResult.error.format() });
        }

        const { siteId } = request.body as { siteId: string };
        const decision = decisionService.getDecision(visitorResult.data, siteId);

        return decision;
    });
}
