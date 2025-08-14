import Card from "@/component/lesson01/Card";
import Badge from "@/component/lesson01/Badge";
import ProductCard from "@/component/lesson01/ProductCard";
import Link from "next/link";

const products = [
  { name: "기계식 키보드", price: 129000, tags: ["핫스왑", "적축"] },
  { name: "인체공학 마우스", price: 79000, tags: ["블루투스", "저소음"] },
  { name: "말랑이", price: 2000, tags: ["말랑이", "말랑말랑", "말랑말랑말랑말랑말랑말랑"] },
  { name: "피카츄 라이츄", price: 5000, tags: ["포켓몬", "돈까스"]}
];

export default function Page() {

  return (
    <main className="min-h-screen p-10 bg-white text-black dark:bg-black dark:text-white">
      <Link href="/">◀main</Link>

      <h1 className="text-3xl font-bold">카드</h1>
      <div className="mt-6 space-y-4">
        <Card title="상태 배지 예시" right={<Badge color="yellow">ACTIVE</Badge>}>
              내용내용
        </Card>
        <Card title="상품목록">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map(p => <ProductCard key ={p.name} {...p} />)}
          </div>
        </Card>
      </div>
    </main>
  );
}

