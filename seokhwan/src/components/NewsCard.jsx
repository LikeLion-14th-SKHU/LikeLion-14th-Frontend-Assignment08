function NewsCard({ article }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow dark:border-slate-700 dark:bg-slate-900">
      {article.urlToImage ? (
        <img className="aspect-video w-full object-cover" src={article.urlToImage} alt="" />
      ) : (
        <div className="grid aspect-video place-items-center bg-slate-100 font-bold text-cyan-800 dark:bg-slate-800 dark:text-sky-400">
          NEWS
        </div>
      )}

      <div className="grid gap-3 p-4">
        <p className="text-sm font-bold text-cyan-800 dark:text-sky-400">
          {article.source?.name || 'Unknown'}
        </p>
        <h2 className="text-xl font-bold text-slate-950 dark:text-slate-50">
          {article.title}
        </h2>
        <p className="line-clamp-3 text-slate-600 dark:text-slate-300">
          {article.description || '기사 설명이 없습니다.'}
        </p>

        <div>
          <a
            className="font-bold text-cyan-800 hover:underline dark:text-sky-400"
            href={article.url}
            target="_blank"
            rel="noreferrer"
          >
            원문
          </a>
        </div>
      </div>
    </article>
  )
}

export default NewsCard
