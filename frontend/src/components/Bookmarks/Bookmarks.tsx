import { useNavigate } from "react-router-dom";
import type { BookmarkItem } from "../../types/journal";
import styles from "./Bookmarks.module.css";

const JOURNAL_BOOKMARKS: BookmarkItem[] = [
  { id: "cases", label: "CASES", path: "/cases", variant: "b1" },
  { id: "community", label: "COMMUNITY", path: "/community", variant: "b2" },
  { id: "archives", label: "ARCHIVES", path: "/archives", variant: "b3" },
  { id: "profile", label: "PROFILE", path: "/profile", variant: "b4" },
];

interface BookmarksProps {
  activePath?: string;
}

function Bookmarks({ activePath }: BookmarksProps) {
  const navigate = useNavigate();

  return (
    <nav className={styles.bookmarks} aria-label="Journal sections">
      {JOURNAL_BOOKMARKS.map((item) => {
        const isActive = activePath === item.path;
        return (
          <button
            key={item.id}
            type="button"
            className={`${styles.bookmark} ${styles[item.variant]} ${
              isActive ? styles.active : ""
            }`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export default Bookmarks;
