// The hosted demo uses browser speech. Keep this response for older clients
// without routing any submitted text to a hosted speech provider.
export function POST() {
  return Response.json({ error: 'browser_voice_only' }, {
    status: 410,
    headers: { 'cache-control': 'no-store' },
  });
}
