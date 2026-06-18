const categories = [
  ['general', '종합'],
  ['business', '비즈니스'],
  ['technology', '기술'],
  ['health', '건강'],
  ['sports', '스포츠'],
]

function CategoryBar({ selectedCategory, onSelectCategory }) {
  return (
    <section
      className="sticky top-0 z-10 flex gap-2.5 overflow-x-auto border-y border-slate-200 bg-slate-50/90 px-5 py-4 backdrop-blur md:px-18 dark:border-slate-700 dark:bg-slate-950/90"
      aria-label="오늘 뉴스 카테고리"
    >
      {categories.map(([id, label]) => (
        <button
          type="button"
          key={id}
          className={`min-h-10 rounded-md border px-4 font-bold transition hover:-translate-y-0.5 hover:border-cyan-700 ${
            selectedCategory === id
              ? 'border-cyan-700 bg-cyan-800 text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950'
              : 'border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
          }`}
          onClick={() => onSelectCategory(id)}
        >
          {label}
        </button>
      ))}
    </section>
  )
}

export default CategoryBar
