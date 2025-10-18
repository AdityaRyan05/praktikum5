type Props = {
  title: string
  description: string
  image: string
}

export default function Card({ title, description, image }: Props) {
  return (
    <div className="rounded overflow-hidden shadow-lg bg-white">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{title}</div>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
    </div>
  )
}
