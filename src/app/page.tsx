import Header from "@/components/Header";
import ImageSlider from '@/components/ImageSlider'
import PostList from '@/components/PostList'

export default function Home() {
    const images = [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80',
  ]
  return (
<main>
  <Header />

    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Image Slider Section */}
      <section className="w-full">
        <ImageSlider 
          images={images}
          autoPlay={true}
          interval={3000}
          showDots={true}
          showArrows={true}
        />
      </section>

      {/* Posts Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header */}
        <div className="mb-8 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            📰 أحدث المقالات
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            تصفح مجموعة متنوعة من المقالات المميزة
          </p>
          <div className="w-20 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        {/* Posts List */}
        <PostList />
      </section>
    </div>
</main>
  );
}
