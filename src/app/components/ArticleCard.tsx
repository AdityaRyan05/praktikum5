type Article = {
  title: string
  description: string
  urlImage?: string
  author?: string
  date?: string
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col border rounded-lg overflow-hidden shadow-md bg-white">
      {article.urlImage && <img src={article.urlImage} alt={article.title} className="w-full h-44 object-cover" />}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{article.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{article.description}</p>
        <div className="text-xs text-gray-500 mt-3">{article.author} • {article.date}</div>
      </div>
    </article>
  )
}
