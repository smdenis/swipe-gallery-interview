import styles from './TaskDescription.module.css'

export function TaskDescription() {
  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Swipe Gallery</h1>
      <p className={styles.subtitle}>
        Build an iPhone-like photo gallery using the images provided in{' '}
        <code>app.tsx</code>.
      </p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Requirements</h2>
        <ul className={styles.list}>
          <li>Images are displayed as a scrollable grid</li>
          <li>Tapping an image opens a full-screen swipeable gallery starting at that image</li>
          <li>Swipe left / right to navigate between images</li>
          <li>Show one image at a time, full-width</li>
          <li>Smooth slide transition between images</li>
          <li>Image follows the finger live while swiping</li>
          <li>Navigate to next / prev image if swipe exceeds a threshold, otherwise snap back</li>
          <li>Wrap-around: swipe past the last image returns to the first</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Feel free to use any resources — Google, ChatGPT, whatever helps</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Constraints</h2>
        <ul className={styles.list}>
          <li>Use only the existing <code>SwipeGallery</code> component — no new components</li>
          <li>No third-party libraries</li>
          <li>CSS Modules for all styles</li>
          <li>Touch events only — no mouse drag fallback required</li>
        </ul>
      </section>
    </div>
  )
}
