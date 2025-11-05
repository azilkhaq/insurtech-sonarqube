import https from "https";
import axios from "axios";
import config from "../../../../config";
import { NextRequest, NextResponse } from "next/server";
import { header } from "../header";
import { cookies } from "next/headers";

export async function GET(req: NextRequest) {
  const { API_URL } = config;
  const { searchParams } = new URL(req.url);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const custParam = searchParams.get("sessionId") || "";
  const cookieStore = await cookies();

  if (custParam) {
    var headers = header(custParam);
  } else {
    var cookieCustParam = cookieStore.get("sessionId")?.value;
    var headers = header(cookieCustParam);
  }

  let res;

  // console.log(`GET API : ${API_URL}/policy-summary`)
  // console.log(headers);

  try {
    const response = await axios.get(`${API_URL}/policy-summary`, {
      params: {
        size: searchParams.get("size"),
        page: searchParams.get("page"),
        filterPolicy: searchParams.get("filterPolicy"),
        sort: searchParams.get("sort"),
      },
      headers: headers,
      httpsAgent: agent,
    });

    console.error("SUCCESS :", JSON.stringify(response.data.data, null, 2));

    if (response.data.data.total == 0) {
      res = NextResponse.json(
        { error: "Request failed with status code 404" },
        { status: 404 }
      );
    } else {
      res = NextResponse.json(response.data.data);
    }
  } catch (error: any) {
    console.error("API ERROR :", JSON.stringify(error, null, 2));

    let status = error?.response?.status;
    if (status !== 404) {
      status = 500;
    }
    res = NextResponse.json({ error: error.message }, { status });
  }

  if (custParam) {
    res.cookies.set("sessionId", custParam, {
      httpOnly: true,
      secure: true,
      path: "/",
      sameSite: "lax",
    });
  }

  return res;
}
