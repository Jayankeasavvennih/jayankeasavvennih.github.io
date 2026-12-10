
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
    mobile: string[]
    web?: string[]
    projectName: string
}

export default function ProjectGallery({
    mobile,
    web = [],
    projectName,
}: Props) {
    const hasWeb = web.length > 0
    const [device, setDevice] = useState<'mobile' | 'web'>('mobile')
    const [index, setIndex] = useState(0)

    const images = device === 'mobile' ? mobile : web
    const currentIndex = Math.min(index, images.length - 1)

    if (!mobile.length) return null

    const changeDevice = (next: 'mobile' | 'web') => {
        setDevice(next)
        setIndex(0)
    }

    const move = (direction: number) => {
        setIndex((current) =>
            (current + direction + images.length) % images.length
        )
    }

    return (
        <div className={`project-art ${device}-gallery`}>
            {hasWeb && (
                <div className="gallery-tabs">
                    <button
                        className={device === 'mobile' ? 'active' : ''}
                        onClick={() => changeDevice('mobile')}
                    >
                        Mobile
                    </button>
                    <button
                        className={device === 'web' ? 'active' : ''}
                        onClick={() => changeDevice('web')}
                    >
                        Web
                    </button>
                </div>
            )}

            <img
                src={images[currentIndex]}
                alt={`${projectName} ${device} screenshot ${currentIndex + 1}`}
                className="project-image"
                loading="lazy"
            />

            {images.length > 1 && (
                <>
                    <button
                        className="gallery-arrow previous"
                        onClick={() => move(-1)}
                        aria-label="Previous screenshot"
                    >
                        <ChevronLeft />
                    </button>
                    <button
                        className="gallery-arrow next"
                        onClick={() => move(1)}
                        aria-label="Next screenshot"
                    >
                        <ChevronRight />
                    </button>
                    <div className="gallery-count">
                        {currentIndex + 1} / {images.length}
                    </div>
                </>
            )}
        </div>
    )
}
