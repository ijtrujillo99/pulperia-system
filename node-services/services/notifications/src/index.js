import express from 'express';
import helmet from 'helmet';
import { serviceMetadata } from '@pulperia/node-shared';

const app = express();
const port = process.env.PORT ?? process.env.NOTIFICATIONS_PORT ?? 4101;

app.use(helmet());
app.use(express.json());

app.get('/health', (_request, response) => {
  response.json({ status: 'healthy', service: 'notifications', system: serviceMetadata.system });
});

app.listen(port, () => {
  console.log('notifications service listening on port', port);
});
