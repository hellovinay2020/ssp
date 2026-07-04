import React, { useMemo, useState } from 'react'

const filters = ['All', 'Education', 'Events', 'Activities', 'Community']

const galleryItems = [
    { title: 'Classroom learning', category: 'Education',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80' },
    { title: 'Tree plantation drive', category: 'Activities',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80' },
    { title: 'Students in class', category: 'Education',
        image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80' },
    { title: 'Award ceremony', category: 'Events',
        image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80' },
    { title: 'Health checkup camp', category: 'Community',
        image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80' },
    { title: 'Group celebration', category: 'Events',
        image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80' },
    { title: 'Computer lab session', category: 'Education',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80' },
    { title: 'Art & craft workshop', category: 'Activities',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80' },
    { title: 'Community awareness', category: 'Community',
        image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80' },
    { title: 'Sports day event', category: 'Events',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
    { title: 'Yoga session', category: 'Activities',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80' },
    { title: 'Village outreach', category: 'Community',
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80' },
]

export default function GallerySection() {
    const [activeFilter, setActiveFilter] = useState('All')

    const filteredItems = useMemo(
        () => activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter),
        [activeFilter]
    )

    return (
        <section className="gallery-section" aria-label="Our gallery">
            <div className="gallery-shell">
                <div className="gallery-header">
                    <div className="gallery-title-wrap">
                        <span className="gallery-line" aria-hidden="true" />
                        <h2>MOMENTS THAT MATTER</h2>
                    </div>

                    <div className="gallery-filters" aria-label="Gallery categories">
                        {filters.map((filter) => (
                            <button
                                className={`gallery-filter${activeFilter === filter ? ' is-active' : ''}`}
                                type="button"
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    <a className="gallery-view-all" href="/">
                        <span>View Full Gallery</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M13.5 5 12.1 6.4 16.7 11H4v2h12.7l-4.6 4.6L13.5 19 20 12.5 13.5 5Z" />
                        </svg>
                    </a>
                </div>

                <div className="gallery-grid">
                    {filteredItems.map((item) => (
                        <article className="gallery-card" key={item.title}>
                            <img className="gallery-image" src={item.image} alt={item.title} />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
