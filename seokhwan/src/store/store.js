import { create } from 'zustand'
import axios from 'axios'

const NEWS_API_URL = import.meta.env.DEV
  ? 'https://newsapi.org/v2/top-headlines' // 개발 환경에서는 NewsAPI 직접 호출
  : '/api/news' // 배포는 Next.js API 라우트 사용

const useNewsStore = create((set, get) => ({
  news: [], // 화면에 나오는 뉴스 목록
  loading: false, // 로딩중인지
  error: '', // 에러 메세지
  selectedCategory: 'general', // 선택한 뉴스 카테고리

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
        .filter((article) => article.title && article.url) // 제목이랑 url이 있는 기사만
        .map((article) => ({
          ...article,
          id: `${article.url}-${article.publishedAt}`, // unique id 생성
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
