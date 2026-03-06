import Fastify from 'fastify';
import type { FastifyInstance } from 'fastify';
import fastifyEtag from '@fastify/etag';
import fastifyCors from '@fastify/cors';
import { DecisionService } from './services/DecisionService.js';
import { decideRoutes } from './routes/decide.js';

const fastify: FastifyInstance = Fastify({
    logger: true,
});

fastify.register(fastifyEtag);
fastify.register(fastifyCors, {
    origin: true,
});


fastify.register(async (instance) => {
    await decideRoutes(instance, new DecisionService());
});

const start = async () => {
    try {
        await fastify.listen({ port: 3001, host: '0.0.0.0' });
        console.log('Premium Decisioning API is running on http://localhost:3001');
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
