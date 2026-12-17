/**
 * Saggu Labs — Project & Portfolio Data Registry
 * Update this file to add, edit, or reorder portfolio projects.
 * Both the Featured Projects grid and Apps & Websites directory read from this list.
 */
window.SAGGU_LABS_DATA = {
  githubProfile: 'https://github.com/pinknake',
  projects: [
    {
      id: 'khata-mitra-pro',
      title: 'Khata Mitra Pro',
      subtitle: 'Web and Android Bookkeeping Application',
      categories: ['web', 'android'],
      platformLabel: 'Web & Android',
      kindLabel: 'Bookkeeping',
      stack: 'HTML · CSS · JavaScript · Android',
      summary:
        'A digital ledger and bookkeeping application built for clear daily account tracking across web browsers and Android devices.',
      highlights: [
        'Clean ledger interface tailored for everyday credit, debit, and balance tracking.',
        'Accessible as a static web demo and packaged for Android workflows.',
        'Focused on speed, straightforward navigation, and dependable offline-friendly design.'
      ],
      image: './src/assets/images/project_khata_mitra_1797487051824.jpg',
      imageAlt: 'Isometric dark-mode interface concept representing Khata Mitra Pro bookkeeping ledgers',
      liveUrl: 'https://pinknake.github.io/khatamitra/',
      liveLabel: 'Web Demo',
      sourceUrl: 'https://github.com/pinknake/khatamitra',
      sourceLabel: 'Source Code',
      availabilityNote: ''
    },
    {
      id: 'gmusic-pro',
      title: 'GMusic Pro',
      subtitle: 'Web Music Player',
      categories: ['web'],
      platformLabel: 'Web',
      kindLabel: 'Music Player',
      stack: 'HTML · CSS · JavaScript · Web Audio',
      summary:
        'A responsive browser-based music player focused on smooth playback controls, clean track browsing, and modern dark styling.',
      highlights: [
        'Streamlined audio playback controls designed for desktop and mobile browsers.',
        'Dark visual atmosphere with clear track state and responsive layout.',
        'Hosted directly as a fast, lightweight web application.'
      ],
      image: './src/assets/images/project_gmusic_pro_1797487054332.jpg',
      imageAlt: 'Dark studio acoustic waveform visualization for GMusic Pro',
      liveUrl: 'https://pinknake.github.io/Globalmusic/',
      liveLabel: 'Web Project',
      sourceUrl: 'https://github.com/pinknake/Globalmusic',
      sourceLabel: 'Source Code',
      availabilityNote: ''
    },
    {
      id: 'bharatverse',
      title: 'BharatVerse',
      subtitle: 'Web Chat Application',
      categories: ['web'],
      platformLabel: 'Web',
      kindLabel: 'Chat Application',
      stack: 'HTML · CSS · JavaScript · Messaging',
      summary:
        'A web messaging application built to connect conversations in a clean, responsive interface across phones and desktops.',
      highlights: [
        'Conversation-first layout adapted cleanly for both Android mobile browsers and desktop screens.',
        'Structured messaging flow with clear visual hierarchy.',
        'Open-source repository available on GitHub alongside the live web deployment.'
      ],
      image: './src/assets/images/project_bharatverse_1797487054596.jpg',
      imageAlt: 'Luminous cyan and violet glass message network representing BharatVerse',
      liveUrl: 'https://vchats.ct.ws/',
      liveLabel: 'Visit Website',
      sourceUrl: 'https://github.com/pinknake/vchats',
      sourceLabel: 'Source Code',
      availabilityNote: ''
    },
    {
      id: 'highway-rush',
      title: 'Highway Rush',
      subtitle: 'Android Arcade Racing Game',
      categories: ['android'],
      platformLabel: 'Android',
      kindLabel: 'Mobile Game',
      stack: 'Android · Game Loop · Touch Controls',
      summary:
        'A fast-paced Android arcade driving game centered on responsive lane dodging, speed progression, and clean mobile visuals.',
      highlights: [
        'Built specifically for Android touch responsiveness and smooth frame pacing.',
        'High-contrast night highway aesthetic designed for clear visibility on mobile screens.',
        'Showcased as part of the Saggu Labs Android development lineup.'
      ],
      image: './src/assets/images/project_highway_rush_1797487054137.jpg',
      imageAlt: 'Midnight neon highway racing scene representing Highway Rush Android game',
      liveUrl: null,
      liveLabel: null,
      sourceUrl: null,
      sourceLabel: null,
      availabilityNote: 'Android Game · Showcase Only'
    }
  ]
};
