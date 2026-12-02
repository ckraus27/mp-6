export default async function getAccessToken(code: string){
    const response = await fetch(
        "https://github.com/login/oauth/access_token",
        {
            method: 'POST',
            headers: {
                Accept: 'application/json',
            },
            body: new URLSearchParams({
                client_id: process.env.GITHUB_CLIENT_ID!,
                client_secret: process.env.GITHUB_CLIENT_SECRET!,
                code: code,
                redirect_uri: process.env.GITHUB_REDIRECT_URI!,
            }),
            cache: 'no-store',
        }
    );
    const data = await response.json();

    if (!response.ok || data.error || !data.access_token) {
        throw new Error("Could not get access token");
    }

    return data.access_token as string;
}