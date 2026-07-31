import { ArrowUpRight } from 'lucide-react'
import type { categories } from '../data/site'

type Category = (typeof categories)[number]

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon

  return (
    <a className={`category-card category-tone-${category.tone}`} href="#fleet" aria-label={`Explore ${category.name}`}>
      <div className="category-card-top">
        <span className="category-icon"><Icon aria-hidden="true" /></span>
        <span className="category-count">{category.count}</span>
      </div>
      <div className="category-image" aria-hidden="true">
        <span className="category-car-shape" />
        <i className="category-wheel category-wheel-left" />
        <i className="category-wheel category-wheel-right" />
        <span className="category-floor" />
      </div>
      <div className="category-content">
        <div><h3>{category.name}</h3><ArrowUpRight aria-hidden="true" /></div>
        <p>{category.description}</p>
      </div>
    </a>
  )
}
