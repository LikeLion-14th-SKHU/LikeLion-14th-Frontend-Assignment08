import { useEffect } from 'react'
import CategoryBar from '../components/CategoryBar'
import NewsList from '../components/NewsList'
import useNewsStore from '../store/store'

function NewsPage() {
  const {
    news,
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
    fetchNews,
  } = useNewsStore()

  useEffect(() => {
    fetchNews()
  }, [fetchNews, selectedCategory])

  return (
    <main className="min-h-screen bg-slate-50 text-slate-600">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 md:px-18">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Today News Desk</h1>
          <p className="mt-2 text-lg">오늘의 주요 뉴스를 확인합니다.</p>
        </div>
      </header>

      <CategoryBar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

      <section className="mx-auto max-w-6xl px-5 py-8 md:px-18">
        <h2 className="mb-4 text-2xl font-bold text-slate-950">오늘의 뉴스</h2>
        {loading && <Status>불러오는 중...</Status>}
        {error && <Status error>{error}</Status>}
        {!loading && !error && <NewsList articles={news} />}
      </section>
    </main>
  )
}

function Status({ children, error = false }) {
  return (
    <p className={`rounded-lg bg-white p-4 ${error ? 'text-red-600' : ''}`}>
      {children}
    </p>
  )
}

export default NewsPage
