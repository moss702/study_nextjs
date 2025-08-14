import axios from "axios";

export default async function Page({params}) {
  // const mno = await params.mno; //params 안에서 mno를 찾아서, 변수에 넣겠다.
  const {mno} = await params; //params 안에서 변수명과 동명의 녀석을 찾아서, 동명 변수명에 넣겠다.
  const res = await axios.get("http://localhost:3000/api/ping");
  const user = await axios.get(`http://localhost:3000/api/user?num=${mno}`
      // , { params: {num : mno,} }
  );

  return (
    <main>
      <h1>Day {mno} 페이지 </h1>
      <h2>{res.data.ts}</h2>
      <h2>{res.data.name}님 좋은하루되세영</h2>
      <p>이름 : {user.data.name}</p>
      <p>나이 : {user.data.age}</p>
      <p>성별 : {user.data.gender}</p>
      <p>전화번호 : {user.data.pn}</p>
      <p> 이 페이지는 동적 라우팅으로 생성됨! </p>
    </main>
  )
}