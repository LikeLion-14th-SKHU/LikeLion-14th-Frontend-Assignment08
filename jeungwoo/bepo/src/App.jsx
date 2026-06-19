import { useEffect } from 'react'
import './App.css'
import useRouletteStore from './store/store'
import GenreSelector from './components/GenreSelector'
import GameResultCard from './components/GameResultCard'

export default function App() {
  const {
    phase, resultGame,fetchGenres, spin, reset,
  } = useRouletteStore()

  useEffect(() => {
    fetchGenres()
  }, [])

  const isLoading = phase === 'loading'

  return (
    <div className="min-h-screen bg-bg">
      <header className="text-center py-12 px-4">
        <h1 className="font-aggro text-gold mb-3">
          랜덤 게임 뽑기
        </h1>
        <p className="font-aggro text-muted">
          어떤 게임이 나올까?
        </p>
      </header>

      {(phase === 'idle' || phase === 'loading') && (
        <>
          <GenreSelector isLoading={isLoading} />

          <div className="text-center py-10 px-4">
            <button
              className="px-14 py-4 bg-gold text-bg font-aggro text-sm rounded-lg cursor-pointer disabled:opacity-50"
              onClick={spin}
              disabled={isLoading}
            >
              {isLoading ? '로딩중...' : '뽑기'}
            </button>
          </div>

          {isLoading && (
            <div className="text-center pb-12">
              <div className="w-12 h-12 rounded-full border-2 border-line border-t-gold animate-spin mx-auto" />
              <p className="mt-4 font-aggro text-xs tracking-widest text-muted">
                게임 검색 중…
              </p>
            </div>
          )}
        </>
      )}

      {phase === 'result' && resultGame && (
        <div className="px-5 pb-16">
          <GameResultCard game={resultGame} />
          <div className="text-center mt-8">
            <button
              className="px-9 py-3 bg-transparent text-gold font-bold border-2 border-gold rounded-lg cursor-pointer"
              onClick={reset}
            >
              다시 뽑기
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
