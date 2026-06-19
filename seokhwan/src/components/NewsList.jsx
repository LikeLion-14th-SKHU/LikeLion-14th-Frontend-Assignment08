import NewsCard from './NewsCard'

function NewsList({ articles }) {
  return (
    <div className="grid gap-5 lg:grid-cols-4">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  )
}

export default NewsList
