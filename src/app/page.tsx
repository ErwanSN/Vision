import Hero from '@/components/layout/Hero'
import FeaturedProducts from '@/components/products/FeaturedProducts'
import Collections from '@/components/layout/Collections'
import Newsletter from '@/components/layout/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Collections />
      <Newsletter />
    </>
  )
}
