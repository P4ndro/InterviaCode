import { HomeWelcome } from "@/components/HomeWelcome"

export default function Home() {
  return (
    <div className="home-ambient min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 md:py-16 lg:px-8">
        <HomeWelcome />
      </div>
    </div>
  )
}

