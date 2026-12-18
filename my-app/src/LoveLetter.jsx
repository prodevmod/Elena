import React, { useEffect, useRef, useState } from 'react';

const LETTER_PAGES = [
  {
    title: 'Γράμμα Νοεμβρίου',
    paragraphs: [
      'Αγαπημένη Ελενά μου, κάθε μέρα από αυτές τις υπέροχες μέρες που έχουν περάσει, καταλαβαίνω και μαθαίνω όλο και περισσότερους λόγους για τους οποίους σε αγαπώ. Ίσως το πιο γοητευτικό χαρακτηριστικό που σου βρίσκω είναι πως δεν είσαι επιφανειακό άτομο, καθώς ειδικά τον τελευταίο 1 μήνα μου έχεις δείξει πως είσαι πάντα στο πλάι μου και στις πλάκες, αλλά πιο σημαντικό και στις ανησυχίες μου και αυτό το εκτιμώ πάρα πάρα πολύ. Αυτό σε συνδυασμό με το πόσο τέλεια είσαι, με εμπνέει να γίνομαι καλύτερος και να υπομένω κάθε δυσκολία. Σε ευχαριστώ.',
      'Δεν ξέρω πώς τα καταφέρεις, αλλά ακόμα και η πιο απλή στιγμή μαζί σου γίνεται η αγαπημένη μου ανάμνηση. Μια ματιά σου, μια αγκαλιά σου, μια selfie σου, ένα φωνητικό σου, τέσσερα unread messages σου, ένα γέλιο σου ή ένα ριπόστ σου είναι ικανά να αλλάξουν όλη μου τη μέρα και να κάνει την καρδιά μου να χτυπάει πιο γρήγορα.',
      'Ανυπομονώ να σε ξαναδώ. Μακάρι να μπορούσα να κάνω την καρδιά σου να χτυπάει όπως χτυπάει η δική μου κάθε φορά που σε βλέπω, σε ακούω και σε σκέφτομαι. Με κάνεις ακόμη να νιώθω ήρεμος, σίγουρος και πραγματικά ο εαυτός μου και αυτό είναι που δεν θα άλλαζα με τίποτα στον κόσμο.',
      'Είσαι το πιο όμορφο κομμάτι της καθημερινότητάς μου. Ανυπομονώ πάντα για τις βόλτες μετά το σχολείο, ανυπομονώ να ακούω εσένα να μου εξιστορείς για την καθημερινότητά σου και ανυπομονώ να ακούσω το γέλιο σου.',
      'Τελευταίο και πιο σημαντικό, αν δεν το έχεις καταλάβει, σε εκτιμώ πάρα πολύ και ευχαριστώ τον κύριο κάθε μέρα για εσένα.',
    ],
  },
  {
    title: 'Γράμμα Δεκεμβρίου',
    paragraphs: [
      'Αγαπημένη μου Έλενα, θα ήθελα πρώτα να σου πω πως πραγματικά πιστεύω πως μου έχεις κάνει μάγια, γιατί δεν περνάει κλάσμα δευτερολέπτου της ημέρας που να μη σε σκέφτομαι. Δηλαδή, δεν υπάρχει λεπτό που να μην μου λείπουν τα μαγευτικά σου μάτια, λεπτό που να μην θέλω να ακούω το γλυκό σου γέλιο, λεπτό που να μην σκέφτομαι το γλυκό χαμόγελό σου, λεπτό που να μην σκέφτομαι τα μαλλιά σου, λεπτό που να μην φέρνω στο μυαλό μου την τέλεια σου μύτη, λεπτό που να μην θέλω να είσαι στην αγκαλιά μου, λεπτό που να μπορώ να υπάρχω μακριά σου, λεπτό που να μην σε αγαπώ όσο τίποτα άλλο στον κόσμο.',
      'Έχεις κάνει αυτούς τους τρεις μήνες τους πιο χαρούμενους μήνες της ζωής μου και σε ευχαριστώ. Είμαι τόσο χαρούμενος που ο Θεός φρόντισε να συμπέσουν οι δρόμοι μας, διότι με κάνεις τον πιο χαρούμενο άνθρωπο του κόσμου. Είναι τόσο τέλειο που μπορώ να είμαι ο εαυτός μου μαζί σου, ότι είσαι η κολλητή αλλά παράλληλα το amore mio.',
      "Πραγματικά, πρώτη φορά νιώθω τέτοια αγάπη για κάποιον. Κάθε μέρα σε αγαπώ όλο και περισσότερο. Ti amo all'infinito e indietro. Voglio stare con te per tutta la mia vita. Sei la mia vita. Con tutto l'amore del mondo, ο μελλοντικός σου άντρας.",
    ],
  },
];

export default function LoveLetter({ onClose }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const audio = new Audio('/Anagki.mp3');
    audio.loop = true;
    audio.volume = 0.7;
    audioRef.current = audio;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));

    const handleTabChange = () => {
      if (document.hidden) {
        audio.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', handleTabChange);

    return () => {
      document.removeEventListener('visibilitychange', handleTabChange);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true));
    }
  };

  return (
    <section className="letter-page">
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="close-letter-btn"
          style={{ margin: 0, padding: '4px 12px', fontSize: '0.9rem' }}
          onClick={toggleMusic}
        >
          {isPlaying ? '🔇' : '🔊'}
        </button>
      </div>

      <div className="love-letter-container">
        <div
          className={`letter-paper ${
            LETTER_PAGES[page].paragraphs.length === 0 ? 'letter-paper-blank' : ''
          }`}
        >
          <h2 className="letter-heading">{LETTER_PAGES[page].title}</h2>
          {LETTER_PAGES[page].paragraphs.map((paragraph, index) => (
            <p key={`${page}-${index}`}>{paragraph}</p>
          ))}
        </div>
      </div>

      <nav className="letter-pagination" aria-label="Γράμματα">
        <button
          type="button"
          className="close-letter-btn"
          onClick={() => setPage((current) => Math.max(0, current - 1))}
          disabled={page === 0}
        >
          Προηγούμενο γράμμα
        </button>
        <span aria-live="polite">
          Γράμμα {page + 1} / {LETTER_PAGES.length}
        </span>
        <button
          type="button"
          className="close-letter-btn"
          onClick={() =>
            setPage((current) => Math.min(LETTER_PAGES.length - 1, current + 1))
          }
          disabled={page === LETTER_PAGES.length - 1}
        >
          Επόμενο γράμμα
        </button>
      </nav>

      {onClose && (
        <button type="button" className="close-letter-btn" onClick={onClose}>
          Πίσω
        </button>
      )}
    </section>
  );
}