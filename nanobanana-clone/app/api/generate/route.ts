import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "Nano Banana",
  },
});

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json();

    if (!image || !prompt) {
      return NextResponse.json(
        { error: 'Image and prompt are required' },
        { status: 400 }
      );
    }

    // Call OpenRouter API with Gemini 2.5 Flash Image
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: image, // base64 data URL
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    });

    // Extract the generated content from the response
    const message = completion.choices[0]?.message;

    // Gemini returns images in message.images array
    const images = (message as any)?.images || [];
    const imageUrl = images.length > 0 ? images[0]?.image_url?.url : null;

    console.log('Generated image URL:', imageUrl ? 'Image generated successfully' : 'No image generated');

    return NextResponse.json({
      success: true,
      description: message?.content,
      imageUrl: imageUrl,
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}
