import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import Bookmarks from "../../components/Bookmarks/Bookmarks";
import { DEMO_CASES, DEMO_DOSSIER } from "../../data/demoCases";
import styles from "./Landing.module.css";

function Landing() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  const [cornerPeek, setCornerPeek] = useState(false);

  const featuredCase = DEMO_CASES[0];

  // Live rotation angles for physical 3D turning
  const coverAngle = useMotionValue(0);
  const leafAngle = useMotionValue(0);

  // Live z-index swaps cleanly at exact -90deg midpoint
  const coverZIndex = useTransform(coverAngle, (angle) =>
    angle < -90 ? 3 : 5
  );

  // Dynamic lighting & cast shadows synchronized to page angles
  const coverCastShadowOpacity = useTransform(
    coverAngle,
    [-180, -110, -45, 0],
    [0, 0.35, 0.72, 0.9]
  );
  const coverShadeOpacity = useTransform(
    coverAngle,
    [-180, -90, 0],
    [0, 0.65, 0]
  );

  const leafShadeOpacity = useTransform(
    leafAngle,
    [-180, -90, 0],
    [0, 0.85, 0]
  );
  const rightUnderShadowOpacity = useTransform(
    leafAngle,
    [-180, -120, -45, 0],
    [0, 0.12, 0.65, 0.12]
  );
  const leftCoverShadowOpacity = useTransform(
    leafAngle,
    [-180, -135, -75, 0],
    [0, 0.52, 0.18, 0]
  );

  useEffect(() => {
    const controls = animate(coverAngle, open ? -180 : 0, {
      duration: 1.15,
      ease: [0.26, 0.84, 0.34, 1],
    });
    return () => controls.stop();
  }, [open, coverAngle]);

  useEffect(() => {
    const targetAngle = introOpen ? -180 : cornerPeek && open ? -7 : 0;
    const controls = animate(leafAngle, targetAngle, {
      duration: introOpen || !cornerPeek ? 1.0 : 0.28,
      ease: [0.28, 0.82, 0.32, 1],
    });
    return () => controls.stop();
  }, [introOpen, cornerPeek, open, leafAngle]);

  const handleCloseJournal = () => {
    setCornerPeek(false);
    if (introOpen) {
      setIntroOpen(false);
      window.setTimeout(() => setOpen(false), 320);
    } else {
      setOpen(false);
    }
  };

  return (
    <div className={styles.landingPage}>
      <div className={styles.desk}>
        <div className={`${styles.journal} ${open ? styles.open : ""}`}>
          <div className={styles.paperStack} aria-hidden="true">
            <div className={`${styles.paper} ${styles.p1}`} />
            <div className={`${styles.paper} ${styles.p2}`} />
            <div className={`${styles.paper} ${styles.p3}`} />
            <div className={`${styles.paper} ${styles.p4}`} />
          </div>

          <Bookmarks />

          {/* STATIONARY RIGHT PAGE UNDERNEATH TITLE LEAF (CURRENT CASE) */}
          <div className={styles.rightSpreadPage}>
            <motion.div
              className={styles.castShadowOverlay}
              style={{ opacity: rightUnderShadowOpacity }}
              aria-hidden="true"
            />

            <div className={styles.pageHeader}>
              <h2 className={styles.pageHeading}>Current Case</h2>
              <span className={styles.demoStamp}>
                {featuredCase.status.replace("_", " ")}
              </span>
            </div>
            <hr className={styles.rule} />

            <h3 className={styles.caseTitle}>{featuredCase.title}</h3>

            <div className={styles.dossierField}>
              <p className={styles.fieldLabel}>Location</p>
              <p className={styles.fieldValue}>{featuredCase.location}</p>
            </div>

            <div className={styles.dossierField}>
              <p className={styles.fieldLabel}>Category</p>
              <p className={styles.fieldValue}>{featuredCase.category}</p>
            </div>

            <p className={styles.caseSummary}>{featuredCase.summary}</p>

            <div className={styles.rightActions}>
              <button
                type="button"
                className={styles.openCaseBtn}
                onClick={() => navigate("/cases")}
              >
                Open Investigation
              </button>
              <button
                type="button"
                className={styles.textBtn}
                onClick={handleCloseJournal}
              >
                Close Cover
              </button>
            </div>
          </div>

          {/* TWO-SIDED TITLE LEAF: FRONT = TITLE PAGE, BACK = HUNTER DOSSIER */}
          <motion.div
            className={styles.titleLeaf}
            style={{ rotateY: leafAngle }}
          >
            {/* FRONT FACE: TITLE PAGE */}
            <div className={`${styles.leafFace} ${styles.leafFront}`}>
              <motion.div
                className={styles.castShadowOverlay}
                style={{ opacity: coverCastShadowOpacity }}
                aria-hidden="true"
              />
              <motion.div
                className={styles.leafCurvatureShade}
                style={{ opacity: leafShadeOpacity }}
                aria-hidden="true"
              />

              <div className={styles.titleContent}>
                <span className={styles.titleKicker}>Volume IV · Est. 2005</span>
                <h1 className={styles.titleHeading}>HUNTERS JOURNAL</h1>
                <p className={styles.titleQuote}>
                  &ldquo;Saving people. Hunting things. The family
                  business.&rdquo;
                </p>

                <div className={styles.titleDivider} />

                <p className={styles.titleOwner}>
                  Property of
                  <br />
                  Hunters Network
                </p>

                <div className={styles.titleActions}>
                  <button
                    type="button"
                    className={styles.continueBtn}
                    onMouseEnter={() => setCornerPeek(true)}
                    onMouseLeave={() => setCornerPeek(false)}
                    onClick={() => {
                      setCornerPeek(false);
                      setIntroOpen(true);
                    }}
                  >
                    Continue →
                  </button>
                  <button
                    type="button"
                    className={styles.textBtn}
                    onClick={handleCloseJournal}
                  >
                    Close Cover
                  </button>
                </div>
              </div>
            </div>

            {/* BACK FACE: LEFT SPREAD (HUNTER DOSSIER) */}
            <div className={`${styles.leafFace} ${styles.leafBack}`}>
              <motion.div
                className={styles.leafCurvatureShade}
                style={{ opacity: leafShadeOpacity }}
                aria-hidden="true"
              />

              <div className={styles.pageHeader}>
                <h2 className={styles.pageHeading}>Hunter Dossier</h2>
                <span className={styles.demoStamp}>Demo Dossier</span>
              </div>
              <hr className={styles.rule} />

              <div className={styles.dossierField}>
                <p className={styles.fieldLabel}>Name</p>
                <p className={styles.fieldValue}>{DEMO_DOSSIER.name}</p>
              </div>

              <div className={styles.dossierField}>
                <p className={styles.fieldLabel}>Role</p>
                <p className={styles.fieldValue}>{DEMO_DOSSIER.role}</p>
              </div>

              <div className={styles.dossierField}>
                <p className={styles.fieldLabel}>Rank</p>
                <p className={styles.fieldValue}>{DEMO_DOSSIER.rank}</p>
              </div>

              <div className={styles.dossierStats}>
                <span>Active: {DEMO_DOSSIER.activeCasesCount}</span>
                <span>Solved: {DEMO_DOSSIER.solvedCasesCount}</span>
                <button
                  type="button"
                  className={styles.textBtn}
                  onClick={() => setIntroOpen(false)}
                >
                  ← Title Page
                </button>
              </div>
            </div>
          </motion.div>

          {/* LEATHER COVER (FRONT + INNER ENDPAPER) */}
          <motion.div
            className={styles.cover}
            style={{
              rotateY: coverAngle,
              zIndex: coverZIndex,
              pointerEvents: open ? "none" : "auto",
            }}
          >
            <div className={styles.coverFront}>
              <motion.div
                className={styles.leafCurvatureShade}
                style={{ opacity: coverShadeOpacity }}
                aria-hidden="true"
              />
              <div className={styles.journalContent}>
                <span className={styles.journalEmblem}>Field Compendium</span>
                <h1 className={styles.journalTitle}>HUNTERS JOURNAL</h1>
                <p className={styles.journalSubtitle}>
                  Every mystery leaves a trace.
                </p>
                <button
                  type="button"
                  className={styles.beginBtn}
                  onClick={() => setOpen(true)}
                >
                  Begin Investigation
                </button>
              </div>
            </div>

            <div className={styles.coverBack}>
              <motion.div
                className={styles.castShadowLeftOverlay}
                style={{ opacity: leftCoverShadowOpacity }}
                aria-hidden="true"
              />
              <p className={styles.coverBackInscription}>
                Record only verified sightings. Cross-check local folklore
                against county archives.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
