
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
        <div className="project-gallery">
            {(hasWeb || images.length > 1) && (
                <div className="gallery-toolbar">
                    {hasWeb && (
                        <div className="gallery-tabs">
                            <button
                                className={`gallery-tab${device === 'mobile' ? ' active' : ''}`}
                                onClick={() => changeDevice('mobile')}
                            >
                                Mobile
                            </button>
                            <button
                                className={`gallery-tab${device === 'web' ? ' active' : ''}`}
                                onClick={() => changeDevice('web')}
                            >
                                Web
                            </button>
                        </div>
                    )}
                    {images.length > 1 && (
                        <div className="gallery-count">
                            {currentIndex + 1} / {images.length}
                        </div>
                    )}
                </div>
            )}

            <div className="gallery-stage">
                <img
                    src={images[currentIndex]}
                    alt={`${projectName} ${device} screenshot ${currentIndex + 1}`}
                    className={`gallery-image ${device}`}
                    loading="lazy"
                />

                {images.length > 1 && (
                    <>
                        <button
                            className="gallery-arrow prev"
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
                    </>
                )}
            </div>
        </div>
    )
}
