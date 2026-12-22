import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import BookLayout from "../../components/BookLayout/BookLayout";
import Bookmarks from "../../components/Bookmarks/Bookmarks";
import { DEMO_CASES } from "../../data/demoCases";
import type { CaseStatus } from "../../types/journal";
import styles from "./Cases.module.css";

type StatusFilter = "ALL" | CaseStatus;

const STATUS_FILTERS: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "ALL" },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Solved", value: "SOLVED" },
];

function formatDifficulty(level: number): string {
  const clamped = Math.max(1, Math.min(5, level));
  return "★".repeat(clamped) + "☆".repeat(5 - clamped);
}

function Cases() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [selectedCaseId, setSelectedCaseId] = useState(DEMO_CASES[0].id);
  const [notesExpanded, setNotesExpanded] = useState(false);

  const filteredCases = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DEMO_CASES.filter((item) => {
      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;
      const matchesQuery =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, statusFilter]);

  const activeCase =
    filteredCases.find((item) => item.id === selectedCaseId) ??
    filteredCases[0] ??
    null;

  const handleSelectCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setNotesExpanded(false);
  };

  const leftPage = (
    <div className={styles.leftColumn}>
      <div className={styles.headerRow}>
        <h1 className={styles.heading}>CASE FILES</h1>
        <button
          type="button"
          className={styles.backLink}
          onClick={() => navigate("/")}
        >
          ← Cover
        </button>
      </div>

      <input
        type="search"
        className={styles.searchBox}
        placeholder="Search cases, locations, categories..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        aria-label="Search cases"
      />

      <div
        className={styles.filterRow}
        role="group"
        aria-label="Filter by status"
      >
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`${styles.filterBtn} ${
              statusFilter === filter.value ? styles.filterActive : ""
            }`}
            onClick={() => setStatusFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className={styles.caseList}>
        {filteredCases.length > 0 ? (
          filteredCases.map((item) => {
            const isSelected = activeCase?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.caseCard} ${
                  isSelected ? styles.caseActive : ""
                }`}
                onClick={() => handleSelectCase(item.id)}
              >
                <span className={styles.caseTitle}>{item.title}</span>
                <span className={styles.caseMeta}>
                  <span>{item.location}</span>
                  <span>{item.status.replace("_", " ")}</span>
                </span>
              </button>
            );
          })
        ) : (
          <p className={styles.emptyNote}>
            No matching entries found in this section of the journal.
          </p>
        )}
      </div>

      <p className={styles.demoFooter}>
        Showing local demo records ({filteredCases.length} of{" "}
        {DEMO_CASES.length})
      </p>
    </div>
  );

  const rightPage = (
    <AnimatePresence mode="wait">
      {activeCase ? (
        <motion.div
          key={activeCase.id}
          className={styles.rightColumn}
          initial={{ rotateY: -22, opacity: 0.65 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: 16, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={styles.detailTitle}>{activeCase.title}</h2>
          <hr className={styles.rule} />

          <div className={styles.metaGrid}>
            <div>
              <h3 className={styles.metaHeading}>Status</h3>
              <p className={styles.metaValue}>
                {activeCase.status.replace("_", " ")}
              </p>
            </div>

            <div>
              <h3 className={styles.metaHeading}>Location</h3>
              <p className={styles.metaValue}>{activeCase.location}</p>
            </div>

            <div>
              <h3 className={styles.metaHeading}>Category</h3>
              <p className={styles.metaValue}>{activeCase.category}</p>
            </div>

            <div>
              <h3 className={styles.metaHeading}>Difficulty</h3>
              <p className={styles.metaValue}>
                {formatDifficulty(activeCase.difficulty)}
              </p>
            </div>
          </div>

          <h3 className={styles.sectionHeading}>Summary</h3>
          <p className={styles.summaryText}>{activeCase.summary}</p>

          {notesExpanded && (
            <div className={styles.notesPanel}>
              <h3 className={styles.sectionHeading}>
                Field Notes · Lead: {activeCase.leadHunter}
              </h3>
              <ul className={styles.notesList}>
                {activeCase.fieldNotes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.actionRow}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => setNotesExpanded((prev) => !prev)}
            >
              {notesExpanded ? "Hide Field Notes" : "Open Investigation"}
            </button>
            <span className={styles.evidenceBadge}>
              Evidence items: {activeCase.evidenceCount}
            </span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          className={styles.rightColumn}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <h2 className={styles.detailTitle}>No Case Selected</h2>
          <hr className={styles.rule} />
          <p className={styles.summaryText}>
            Adjust your search query or status filter on the left page to
            inspect a case dossier.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <BookLayout
      left={leftPage}
      right={rightPage}
      bookmarks={<Bookmarks activePath="/cases" />}
      turnKey="cases"
    />
  );
}

export default Cases;
