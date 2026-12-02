import { NextResponse } from "next/server";
import { client } from "@/lib/grpcClient";

export async function GET() {
  const stream = client.TelemetryStream({});

  const encoder = new TextEncoder();

  const readableStream = new ReadableStream({
    start(controller) {
      stream.on("data", (data: any) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
        );
      });

      stream.on("end", () => {
        controller.close();
      });

      stream.on("error", (err: any) => {
        controller.error(err);
      });
    },
  });

  return new NextResponse(readableStream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}