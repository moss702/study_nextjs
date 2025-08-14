// 요청 백엔드 담당 restController

export async function GET() {
  return new Response(JSON.stringify({ok: true, ts: new Date(), name: "이끼끼"})
    , {headers: { "content-type": "application/json"}}
  );
}