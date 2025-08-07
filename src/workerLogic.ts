import { callLLMForItinerary } from './llm';
import { updateJobStatus } from './firestore';

export async function handleItineraryRequest(jobId: string, destination: string, durationDays: number) {
  try {
    const itinerary = await callLLMForItinerary(destination, durationDays);
    await updateJobStatus(jobId, {
      status: 'completed',
      completedAt: new Date(),
      itinerary,
      error: null,
    });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : 'Unknown error';
    await updateJobStatus(jobId, {
      status: 'failed',
      completedAt: new Date(),
      itinerary: null,
      error: errorMessage,
    });
  }
}
