export function GET() {
  return Response.json({
    provider: 'browser',
    configured: false,
    source: 'none',
    fallback: 'browser',
  }, {
    headers: { 'cache-control': 'no-store' },
  });
}
