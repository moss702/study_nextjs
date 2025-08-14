
const users = [
  {name: "이끼", age: 100, gender: "G", pn: "111-"},
  {name: "IKKIKKI", age: 0, gender: "M", pn: "000-"},
  {name: "moss", age: 11, gender: "G", pn: "3321-"},
];

export async function GET(req) {
  const { searchParams : searchUser } = new URL(req.url);
  const num = searchUser.get("num");

  return new Response(JSON.stringify(users[(num - 1)]),
      {headers: { "content-type": "application/json"}}
  );
}