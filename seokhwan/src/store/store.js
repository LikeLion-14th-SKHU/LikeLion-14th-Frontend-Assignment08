import { create } from 'zustand'
import axios from 'axios'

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

      const response = await axios.get('https://newsapi.org/v2/top-headlines', {
        params: {
          apiKey: import.meta.env.VITE_NEWS_API_KEY,
          country: 'us', // 미국 뉴스 기준으로
          category: selectedCategory, // 선택한 카테고리
          pageSize: 8, // 뉴스 8개 가져오기
        },
      })

      const news = response.data.articles
        .filter((article) => article.title && article.url) // 제목과 링크가 있는 기사만 가져오기
        .map((article) => ({
          ...article,
          id: `${article.url}-${article.publishedAt}`,
        })) // 기사마다 id 추가하고 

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
