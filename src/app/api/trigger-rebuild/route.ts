// app/api/trigger-rebuild/route.ts
import { NextResponse } from "next/server";

const DEPLOY_HOOK_URL = process.env.VERCEL_DEPLOY_HOOK_URL!;

export async function POST() {
  try {
    console.log("received api call");
    // const res = await fetch(DEPLOY_HOOK_URL, {
    //   method: 'POST',
    // });

    // if (!res.ok) {
    //   throw new Error(`Vercel webhook failed: ${res.statusText}`);
    // }

    return NextResponse.json({ message: "Rebuild triggered successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error triggering rebuild" },
      { status: 500 }
    );
  }
}
