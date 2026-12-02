// Optional password gate for the demo (Vercel Routing Middleware).
// It does nothing until you add an environment variable called DEMO_PASSWORD
// in the Vercel project settings and redeploy. Reviewers then get a browser
// sign-in box: any username, and the password you set.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const password = process.env.DEMO_PASSWORD;
  if (!password) return; // no password set, so the site is open

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme === 'Basic' && encoded) {
    const decoded = atob(encoded);
    const supplied = decoded.slice(decoded.indexOf(':') + 1);
    if (supplied === password) return; // correct password, carry on
  }
  return new Response('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Breach form demo"' },
  });
}
