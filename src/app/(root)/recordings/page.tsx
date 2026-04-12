import {
  RecordingsPageHeader,
  RecordingsView,
} from "@/components/RecordingsView"

export default function RecordingsPage() {
  return (
    <div
      className={
        "home-ambient relative -mx-4 min-h-[min(100dvh,1200px)] overflow-x-hidden py-10 sm:-mx-6 sm:py-12 lg:-mx-8 lg:py-14"
      }
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <RecordingsPageHeader />
        <RecordingsView />
      </div>
    </div>
  )
}
