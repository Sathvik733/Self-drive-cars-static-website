import { categories } from '../data/site'
import { Reveal } from './Reveal'
import { SectionTitle } from './ui'
import { CategoryCard } from './CategoryCard'

export function CategoriesSection() {
  return (
    <section className="categories-section section-pad" id="categories" aria-labelledby="categories-title">
      <Reveal>
        <SectionTitle
          eyebrow="Find your perfect fit"
          description="From agile city cars to premium family SUVs, choose the shape of your next journey."
        >
          <span id="categories-title">A car for every<br /><em>way you travel.</em></span>
        </SectionTitle>
      </Reveal>
      <div className="categories-grid">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={index * .06}>
            <CategoryCard category={category} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
