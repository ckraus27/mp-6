import {cookies} from "next/headers";
import {NextResponse} from "next/server";

export async function GET(){
    const oauthState = crypto.randomUUID();

    const cookieStore = await cookies();

    cookieStore.set("github_state", oauthState, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV ==="production",
        path: "/",
        maxAge: 600,
    });

    const githubParams = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID as string,
        redirect_uri: process.env.GITHUB_REDIRECT_URI as string,
        scope: "read:user user:email",
        state: oauthState,
    });

    return NextResponse.redirect(
        `https://github.com/login/oauth/authorize?${githubParams.toString()}`
    );
}