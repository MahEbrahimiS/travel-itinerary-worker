import { v4 as uuidv4 } from 'uuid';
import { Hono } from 'hono';
import { handleItineraryRequest } from './workerLogic';
import { saveJobToFirestore } from './firestore';

const app = new Hono();

app.post('/api/itinerary', async (c) => {
  const body = await c.req.json();
  const { destination, durationDays } = body;

  if (!destination || !durationDays) {
    return c.json({ error: 'Missing required fields' }, 400);
  }

  const jobId = uuidv4();

  // Immediately save a job with "processing" status
  try{
    await saveJobToFirestore(jobId, {
    status: 'processing',
    destination,
    durationDays,
    createdAt: new Date(),
    completedAt: null,
    itinerary: null,
    error: null,
  });
  }catch(e){
    console.error('Firestore write failed:', e);
  throw e;
  }

  

  // Fire and forget async processing
  handleItineraryRequest(jobId, destination, durationDays).catch(console.error);

  return c.json({ jobId }, 202);
});

export default app;
