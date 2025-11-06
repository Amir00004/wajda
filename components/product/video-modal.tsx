"use client"

import { X } from "lucide-react"

export default function VideoModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-black rounded-lg overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-primary hover:bg-accent text-primary-foreground p-2 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="w-full aspect-video bg-muted flex items-center justify-center">
          <div className="text-center">
            <p className="text-foreground mb-4">فيديو المنتج</p>
            <video
              autoPlay
              controls
              className="w-full h-full"
              src="https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
