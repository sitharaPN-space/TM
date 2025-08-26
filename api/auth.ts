import { authClient } from "./client";

export async function loginApi(
  email: string,
  password: string
): Promise<string> {
  // reqres returns { token: string } for successful login
  const res = await authClient.post("/login", { email, password });
  return res.data.token as string;
}

export async function registerApi(
  email: string,
  password: string
): Promise<string | undefined> {
  // reqres returns { id, token } for successful register
  try {
    const res = await authClient.post("/register", { email, password });
    console.log("Response:", res.data);
    return res.data.token as string;
  } catch (err: any) {
    console.error("Register failed:", err.message);
  }
}
