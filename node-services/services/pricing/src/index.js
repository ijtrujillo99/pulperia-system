import express from 'express';
import helmet from 'helmet';
import { serviceMetadata } from '@pulperia/node-shared';

const app = express();
const port = process.env.PORT ?? process.env.PRICING_PORT ?? 4102;

app.use(helmet());
app.use(express.json());

app.get('/health', (_request, response) => {
  response.json({ status: 'healthy', service: 'pricing', system: serviceMetadata.system });
});

app.listen(port, () => {
  console.log('pricing service listening on port', port);
});
