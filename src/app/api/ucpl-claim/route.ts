import https from 'https';
import axios from "axios";
import config from "../../../../config";
import { header } from "../header";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from 'next/headers';

export async function GET(req: NextRequest) {
  const { API_URL } = config;
  const { searchParams } = new URL(req.url);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const cookieStore = await cookies();
  const custParam = cookieStore.get('sessionId')?.value;
  const headers = header(custParam);

  try {
    const response = await axios.get(
      `${API_URL}/claim-link?policyId=${searchParams.get(
        "policyId"
      )}&claimId=`,
      {
        headers: headers,
        httpsAgent: agent,
      }
    );

    return NextResponse.json(response.data.data);
  } catch (error: any) {
    console.error("API ERROR :", JSON.stringify(error, null, 2));

    let status = error.status;
    if (status != 404) {
      status = 500
    }

    return NextResponse.json(error.message, { status: status });
  }
}
