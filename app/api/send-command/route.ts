import { NextRequest, NextResponse } from "next/server";
import { client } from "@/lib/grpcClient";

export async function POST(req: NextRequest) {
  const body = await req.json();

  return new Promise((resolve) => {
    client.SendCommand(
      { command: body.command },
      (err: any, response: any) => {
        if (err) {
          resolve(
            NextResponse.json({ success: false, error: err.message })
          );
        } else {
          resolve(NextResponse.json(response));
        }
      }
    );
  });
}