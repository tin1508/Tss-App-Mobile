import { DEMO_ACCOUNT } from "../data/demoAccount";
import { UserProfile } from "../type";

export async function authenticate(username: string, password: string): Promise<UserProfile | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const valid = username === DEMO_ACCOUNT.username &&
                    password === DEMO_ACCOUNT.password
    return valid ? DEMO_ACCOUNT.profile : null;
}