'use client'

export default function NoiseOverlay() {
    return (
        <>
            <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.02]">
                <svg className="w-full h-full">
                    <filter id="noise">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.8"
                            numOctaves="4"
                            stitchTiles="stitch"
                        />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noise)" />
                </svg>
            </div>

            <div className="fixed inset-0 z-40 pointer-events-none bg-radial-vignette" />
        </>
    )
}
