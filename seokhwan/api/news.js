/* global process */

export default async function handler(request, response) {
  const category = request.query.category || 'general'
  const apiKey = process.env.NEWS_API_KEY || process.env.VITE_NEWS_API_KEY

  if (!apiKey) {
    return response.status(500).json({ message: 'NEWS_API_KEY가 설정되어 있지 않습니다.' })
  }

  const params = new URLSearchParams({
    apiKey,
    country: 'us',
    category,
    pageSize: '8',
  })

  const newsResponse = await fetch(
    `https://newsapi.org/v2/top-headlines?${params.toString()}`,
  )
  const data = await newsResponse.json()

  return response.status(newsResponse.status).json(data)
}
