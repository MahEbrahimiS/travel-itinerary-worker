
export async function callLLMForItinerary(destination: string, durationDays: number) {
  const prompt = `Generate a detailed JSON travel itinerary for ${durationDays} days in ${destination}. 
  Structure it like this:
  {
    "itinerary": [
      {
        "day": 1,
        "theme": "Theme for the day",
        "activities": [
          {
            "time": "Morning",
            "description": "...",
            "location": "..."
          }
        ]
      }
    ]
  }`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    }),
  });
    type OpenAIResponse = {
    choices: {
        message: {
        content: string;
        };
    }[];
    };

  const json = await response.json() as OpenAIResponse;

  const text = json.choices[0].message.content;

  return JSON.parse(text).itinerary;
}
