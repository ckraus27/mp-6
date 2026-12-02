import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import Header from "../../Header";
import Profile from "../../Profile";
import getAccessToken from "@/providers/github/getAccessToken";

export default async function GithubCallback({searchParams}: {
    searchParams: Promise<{ code?: string; state?: string; error?: string }>;
}) {
    const {code, state, error} = await searchParams;
    const cookieStore = await cookies();
    const savedState = cookieStore.get("github_state")?.value;

    if (error || !code || !state || state !== savedState) {
        redirect("/");
    }

    const accessToken = await getAccessToken(code);

    const response = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
    });

    if (!response.ok) {redirect("/");}

    const githubUser = await response.json();

    const user = {
        name: githubUser.name || githubUser.login,
        username: githubUser.login,
        pic: githubUser.avatar_url,
        email: githubUser.email || "No public email",
    };

    return(
        <main>
            <Header />
            <Profile user={user} />
        </main>
    );
}