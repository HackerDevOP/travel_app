export interface IJWTResponse {
  nameid: string
  unique_name: string
  role: string
  IsActive: string
  nbf: number
  exp: number
  iat: number
  iss: string
  aud: string
}

export function JwtDecoder<T = IJWTResponse>(token: string): T | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );

    return JSON.parse(jsonPayload) as T;
  } catch (err) {
    console.error('Failed to decode JWT token:', err);
    return null;
  }
}
