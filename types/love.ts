/** A single photo in the "Our Memories" gallery. */
export interface Memory {
  /** Path inside /public, e.g. "/images/memories/memory-01.jpg" */
  src: string;
  /** Describe the photo for screen readers. */
  alt: string;
  /** Optional handwritten caption shown under the polaroid. */
  caption?: string;
  /** Optional free-form date label, e.g. "14 Feb 2025" or "Summer '24". */
  date?: string;
}

export interface LoveLetterContent {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface LoveConfig {
  /** Her name, used across the site. */
  partnerName: string;
  /** Your name, used in signatures. */
  yourName: string;
  /**
   * When your story began, in local time.
   * Format: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm" or "YYYY-MM-DDTHH:mm:ss".
   */
  relationshipStartDate: string;
  /**
   * Until this local time the site is covered by a countdown popup; at exactly this
   * moment it fades away. Format like relationshipStartDate. null = no popup.
   */
  revealAt: string | null;
  hero: {
    image: string;
    imageAlt: string;
    /** Small photo shown as a tilted polaroid beside the hero image (optional). */
    accentImage?: string;
    accentImageAlt?: string;
    heading: string;
    /** Part of the heading to set in italic rose, must appear verbatim in heading. */
    headingHighlight?: string;
    subtitle: string;
    ctaLabel: string;
  };
  timer: {
    heading: string;
    subheading?: string;
  };
  memories: Memory[];
  loveLetter: LoveLetterContent;
  forever: {
    heading: string;
    backgroundImage?: string;
    footer: string;
  };
  /** Set to null to remove the music button entirely. */
  music: { src: string; title: string } | null;
}
