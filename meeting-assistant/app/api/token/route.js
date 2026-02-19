import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecret = process.env.STREAM_SECRET_KEY;

export async function POST(request) {
  try {
    const { userId } = await request.json();

    const serverClient = new StreamClient(apiKey, apiSecret);

    const token = serverClient.createToken(userId);

    return Response.json({ token });

  } catch (error) {
    console.error("Token generation error:", error);
    return Response.json(
      { error: "Failed to generate the token" },
      { status: 500 }
    );
  }
}
