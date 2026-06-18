import { create } from 'zustand'
import axios from 'axios'

const NEWS_API_URL = import.meta.env.DEV
  ? 'https://newsapi.org/v2/top-headlines'
  : '/api/news'

const useNewsStore = create((set, get) => ({
  news: [],
  loading: false,
  error: '',
  selectedCategory: 'general',

  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),

  fetchNews: async () => {
    const { selectedCategory } = get()

    try {
      set({ loading: true, error: '' })

      const response = await axios.get(NEWS_API_URL, {
        params: {
          apiKey: import.meta.env.DEV ? import.meta.env.VITE_NEWS_API_KEY : undefined,
          country: import.meta.env.DEV ? 'us' : undefined,
          category: selectedCategory,
          pageSize: import.meta.env.DEV ? 8 : undefined,
        },
      })

      const news = response.data.articles
        .filter((article) => article.title && article.url)
        .map((article) => ({
          ...article,
          id: `${article.url}-${article.publishedAt}`,
        }))

      set({ news })
    } catch (error) {
      console.error(error)
      set({ error: '뉴스를 불러오지 못했습니다.' })
    } finally {
      set({ loading: false })
    }
  },
}))

export default useNewsStore
