export default function ProductCard({name, price, tags = []}) {
  return (
      <div className="border border-gray-200 dark:border-gray-700 p-4">
        <div className="text-base font-semibold text-violet-900">{name}</div>
        <div className="mt-1 font-bold text-blue-600 dark:text-gray-300">{price.toLocaleString()}원</div>
        <div className="mt-3 flex gap-2 flex-wrap">
          {/*배열 늘어두려고 map 사용. t(tag) i(idx)*/}
          {tags.map((t, i) => (
              <span key={i} className="px-2 py-0.5 text-xs bg-red-300 hover:bg-red-400 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                #{t}
              </span>
            ))}
        </div>
      </div>
  );
}