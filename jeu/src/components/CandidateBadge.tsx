import Image from "next/image";
import styles from "./CandidateBadge.module.css";

const CANDIDATE = { name: "Michel", photo: "/avatars/kiki_detoure.png" } as const;

export function CandidateBadge({ level }: { level: number }) {
  return (
    <header className={styles.badge}>
      <div className={styles.medallion}>
        <Image
          src={CANDIDATE.photo}
          alt={CANDIDATE.name}
          width={290}
          height={350}
          className={styles.photo}
          unoptimized
          priority
        />
      </div>
      <div className={styles.text}>
        <span className={styles.role}>Candidat</span>
        <span className={styles.name}>{CANDIDATE.name}</span>
        <span className={styles.level}>Palier {level}</span>
      </div>
    </header>
  );
}
