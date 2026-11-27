import { NextRequest, NextResponse } from "next/server";
import net from "net";

const SOCKET_PATH = "/Users/shodiyor/.nexus/nexus.sock";

function queryDaemonSocket(payload: Record<string, unknown>): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const client = net.createConnection(SOCKET_PATH);
    let rawData = "";

    client.on("connect", () => {
      client.write(JSON.stringify(payload));
    });

    client.on("data", (chunk) => {
      rawData += chunk.toString();
    });

    client.on("end", () => {
      try {
        const parsed = JSON.parse(rawData);
        resolve(parsed);
      } catch (err) {
        resolve({ status: "error", message: "Failed to parse daemon response", raw: rawData });
      }
    });

    client.on("error", (err) => {
      reject(err);
    });

    // 15 second timeout for deep reasoning queries
    client.setTimeout(15000, () => {
      client.destroy();
      reject(new Error("Daemon socket request timed out"));
    });
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "query";

    const response = await queryDaemonSocket(body);
    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json(
      {
        status: "error",
        message: error?.message || "Failed to communicate with J.A.R.V.I.S. Core daemon",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const status = await queryDaemonSocket({ action: "status" });
    return NextResponse.json(status);
  } catch (error: any) {
    return NextResponse.json(
      {
        status: "offline",
        message: "Daemon socket unreachable",
      },
      { status: 503 }
    );
  }
}
