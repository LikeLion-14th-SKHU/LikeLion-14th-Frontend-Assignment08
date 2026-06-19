import { create } from 'zustand'
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: { key: import.meta.env.VITE_RAWG_API_KEY },
})

const useRouletteStore = create((set, get) => ({
  genres: [],
  selectedGenre: null,
  selectedPlatform: null,
  phase: 'idle',
  resultGame: null,
  error: null,

  selectGenre: (genre) => set({ selectedGenre: genre }),
  selectPlatform: (platform) => set({ selectedPlatform: platform }),
  setPhase: (phase) => set({ phase }),
  reset: () => set({ phase: 'idle', resultGame: null, error: null }),

  fetchGenres: async () => {
    try {
      const response = await api.get('/genres')
      set({ genres: response.data.results ?? [] })
    } catch (error) {
      console.error(error)
    }
  },

  spin: async () => {
    const { selectedGenre, selectedPlatform } = get()
    set({ phase: 'loading', error: null })

    try {
      const params = {}
      if (selectedGenre) params.genres = selectedGenre
      if (selectedPlatform) params.platforms = selectedPlatform

      const countRes = await api.get('/games', { params: { ...params, page_size: 1, page: 1 } })
      const total = Math.min(countRes.data.count ?? 0, 500)

      if (total === 0) {
        set({ error: '조건에 맞는 게임을 찾지 못했어요. 다른 조건을 선택해보세요!', phase: 'idle' })
        return
      }

      const winnerPage = Math.floor(Math.random() * total) + 1

      const winnerRes = await api.get('/games', { params: { ...params, page_size: 1, page: winnerPage } })

      const winner = winnerRes.data.results?.[0]
      if (!winner) {
        set({ error: '게임 데이터를 가져오지 못했어요. 잠시 후 다시 시도해주세요.', phase: 'idle' })
        return
      }

      const detailRes = await api.get(`/games/${winner.id}`)
      const fullWinner = { ...winner, ...detailRes.data }

      set({ resultGame: fullWinner, phase: 'result' })
    } catch (error) {
      set({ error: error.message ?? '알 수 없는 오류가 발생했어요.', phase: 'idle' })
    }
  },
}))

export default useRouletteStore
