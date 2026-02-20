import { useState } from 'react'
import { SwipeGallery } from './components/SwipeGallery'
import { TaskDescription } from './components/TaskDescription'
import styles from './app.module.css'

const images: string[] = [
  '/images/02fd15c6c34b891fcf42d0eeb2890ce5.jpg',
  '/images/0f002160fc766900023eb8ccd6480717.jpg',
  '/images/3106913831e1ff790242e0cdec360f02.jpg',
  '/images/3b8321e38a9daadd4cf33863f0c3ca4b.jpg',
  '/images/722509a668402f69f6df8abef355dc1e.jpg',
  '/images/7cde645ffa16fa4f932f120f3e6f1086.jpg',
  '/images/806244d3d562ead21f2a730c12d7918b.jpg',
  '/images/8ea99253ae2c7f6e408598c5454ec3ac.jpg',
  '/images/a2a0a5b7296313ecc3e7b814c66383df.jpg',
  '/images/American-Gothic-by-Grant-Wood.jpeg.webp',
  '/images/c5a3a0b5d2f9a84544d3667958b95dad.jpg',
  '/images/e2402a9ff2e7eb7dc3014281c1b34430.jpg',
  '/images/fa24bc46081487549b133bb5072b14d6.jpg',
  '/images/fafa866b89055fdd7275b0b4014f17de.jpg',
  '/images/Morning-in-a-Pine-Forest-by-Ivan-Shishkin-and-Konstantin-Savitsky.jpeg.webp',
  '/images/Sunflowers-by-Vincent-van-Gogh.jpeg.webp',
  '/images/The-Persistence-of-Memory-by-Salvador-Dali.jpg',
  '/images/Woman-with-a-Parasol-Madame-Monet-and-Her-Son-by-Claude-Monet.jpeg.webp',
]

function App() {
  const [showInstructions, setShowInstructions] = useState(false)

  return (
    <div className={styles.app}>
      <SwipeGallery images={images} />

      <button
        className={styles.fab}
        onClick={() => setShowInstructions(true)}
        aria-label="Show instructions"
      >
        ?
      </button>

      {showInstructions && (
        <div className={styles.overlay}>
          <button
            className={styles.closeButton}
            onClick={() => setShowInstructions(false)}
            aria-label="Close instructions"
          >
            ✕
          </button>
          <div className={styles.overlayScroll}>
            <TaskDescription />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
