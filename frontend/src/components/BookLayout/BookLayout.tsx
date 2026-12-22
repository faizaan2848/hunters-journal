import type { ReactNode } from "react";
import { motion } from "framer-motion";
import styles from "./BookLayout.module.css";

interface BookLayoutProps {
  left: ReactNode;
  right: ReactNode;
  bookmarks?: ReactNode;
  turnKey?: string;
}

function BookLayout({ left, right, bookmarks, turnKey }: BookLayoutProps) {
  return (
    <div className={styles.deskViewport}>
      <div className={styles.bookStage}>
        <div className={styles.bookLayout}>
          <div className={styles.paperStack} aria-hidden="true">
            <div className={`${styles.paper} ${styles.p1}`} />
            <div className={`${styles.paper} ${styles.p2}`} />
            <div className={`${styles.paper} ${styles.p3}`} />
            <div className={`${styles.paper} ${styles.p4}`} />
          </div>

          <div className={styles.spread}>
            <section className={`${styles.page} ${styles.leftPage}`}>
              {left}
            </section>
            <section className={`${styles.page} ${styles.rightPage}`}>
              {right}
            </section>
          </div>

          <motion.div
            key={turnKey ?? "spread-turn"}
            className={styles.turnLeaf}
            initial={{ rotateY: 0, opacity: 1 }}
            animate={{ rotateY: -180, opacity: [1, 1, 1, 0] }}
            transition={{
              duration: 0.72,
              ease: [0.28, 0.82, 0.32, 1],
              opacity: { times: [0, 0.75, 0.92, 1], duration: 0.72 },
            }}
            aria-hidden="true"
          >
            <div className={`${styles.turnFace} ${styles.turnFront}`} />
            <div className={`${styles.turnFace} ${styles.turnBack}`} />
          </motion.div>

          {bookmarks}
        </div>
      </div>
    </div>
  );
}

export default BookLayout;
