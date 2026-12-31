import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { services } from "@/lib/studio";

export const runtime = "nodejs";
const serviceNames = new Set<string>([...services.map((service) => service.name), "Something else"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid inquiry" }, { status: 400 });
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const service = typeof body.service === "string" ? body.service : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !serviceNames.has(service) || !message || message.length > 5000) {
      return NextResponse.json({ error: "Invalid inquiry" }, { status: 400 });
    }
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, "inquiries.jsonl"), JSON.stringify({ name, email, service, message, receivedAt: new Date().toISOString() }) + "\n", "utf8");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save inquiry" }, { status: 500 });
  }
}
