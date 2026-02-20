import styles from './SwipeGallery.module.css'

interface SwipeGalleryProps {
  images: string[]
}

export function SwipeGallery({ images }: SwipeGalleryProps) {
  return (
    <div className={styles.container}>
      <ul className={styles.track}>
        {images.map((src, index) => (
          <li key={index} className={styles.item}>
            <img src={src} alt={`Gallery image ${index + 1}`} />
          </li>
        ))}
      </ul>
    </div>
  )
}
