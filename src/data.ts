import gensecImg from "./assets/council/gensec.webp"
import medheadImg from "./assets/council/mediahead.webp"
import interiitsecImg from "./assets/council/interiitsec.webp"
import designxCoord from "./assets/council/designx.webp"
import drishyaCoord from "./assets/council/drishya.webp"
import quizCoord from "./assets/council/quizzotica.webp"
import tpsCoord from "./assets/council/TPS.webp"
import swaraCoord from "./assets/council/swara.webp"
import beatCoord from "./assets/council/beathackers.webp"
import renCoord from "./assets/council/renaissance.webp"
import goalssec1 from "./assets/council/GOALS1.webp"
import goalssec2 from "./assets/council/GOALS2.webp"
import demoImg from "./assets/gallery/demo.webp"
import smitImg from "./assets/council/prevgensec.webp"
import rishImg from "./assets/council/oldgensec.webp"

//if profile pic not available
import profileImg from "./assets/gallery/profile.webp"

// GLOBAL EVENTS IMAGES
import cultscapeImg from "./assets/gallery/cultscape.webp";
import batchvideoImg from "./assets/gallery/batchvideo.webp";
import photoshootImg from "./assets/gallery/photoshoot.webp";
import anveshanimprov from "./assets/clubs/drishya/anveshan/improv.webp"

import designxLogo from "./assets/logos/designx.webp"
import quizLogo from "./assets/logos/quizzotica.webp"
import swaraLogo from "./assets/logos/swara.webp"
import beatLogo from "./assets/logos/beathackers.webp"
import renLogo from "./assets/logos/renaissance.webp"
import fpsLogo from "./assets/logos/fps.png"
import goalsLogo from "./assets/logos/goals.webp"
import tpsLogo from "./assets/logos/tps.webp"

// PREV COUNCIL IMAGES
import beathackersImg from "./assets/council/prev/beathackers.webp";
import drishyaImg from "./assets/council/prev/drishya.webp";
import fps1Img from "./assets/council/prev/fps1.webp";
import fps2Img from "./assets/council/prev/fps2.webp";
import goals1Img from "./assets/council/prev/goals1.webp";
import goals2Img from "./assets/council/prev/goals2.webp";
import quizzoticaImg from "./assets/council/prev/quizzotica.webp";
import renaissanceImg from "./assets/council/prev/renaissance.webp";
import swaraImg from "./assets/council/prev/swara.webp";
import tpsImg from "./assets/council/prev/tps.webp";
import designxImg from "./assets/council/prev/designx.webp";

// ---------------- ANVESHAN (dxa_) ----------------
import dxa1 from "./assets/clubs/designx/anveshan/dxa1.webp";
import dxa2 from "./assets/clubs/designx/anveshan/dxa2.webp";
import dxa3 from "./assets/clubs/designx/anveshan/dxa3.webp";
import dxa5 from "./assets/clubs/designx/anveshan/dxa5.webp";

// ---------------- INTER IIT ----------------
import dxInterDemo from "./assets/clubs/designx/inter-iit/demo.webp";
import dxii1 from "./assets/clubs/designx/inter-iit/ii1.webp";
import dxii2 from "./assets/clubs/designx/inter-iit/iit2.webp";

// ---------------- MERAZ ----------------
import dxdf1 from "./assets/clubs/designx/meraz/dxdf1.webp";
import dxdf2 from "./assets/clubs/designx/meraz/dxdf2.webp";

// ---------------- OTHER ----------------
import dxbound1 from "./assets/clubs/designx/other/dxbound.webp";
import dxbound2 from "./assets/clubs/designx/other/dxbound2.webp";

import dxi1 from "./assets/clubs/designx/other/dxi1.webp";
import dxi2 from "./assets/clubs/designx/other/dxi2.webp";

import dxpw1 from "./assets/clubs/designx/other/dxpw1.webp";
import dxpw2 from "./assets/clubs/designx/other/dxpw2.webp";
import dxpw3 from "./assets/clubs/designx/other/dxpw3.webp";

// ---------------- MEMORIES (MAIN GALLERY) ----------------
import mem1 from "./assets/clubs/designx/other/mem1.webp";
import mem2 from "./assets/clubs/designx/other/mem2.webp";
import mem3 from "./assets/clubs/designx/other/mem3.webp";
import drishyaCover from "./assets/clubs/drishya/cover.webp"
import designxCover from "./assets/clubs/designx/cover.webp"
import quizCover from "./assets/clubs/quizzotica/cover.webp"
import swaraCover from "./assets/clubs/swara/cover.webp"
import beatCover from "./assets/clubs/beathackers/cover.webp"
import renCover from "./assets/clubs/renaissance/cover.webp"
import goalsCover from "./assets/clubs/goals/cover.webp"
import fpsCover from "./assets/clubs/fps/cover.webp"
import tpsCover from "./assets/clubs/tps/cover.webp"
import fpssec from "./assets/council/FPS.webp"

// Core-team photos from the shared drive, one folder per club. Globbed rather
// than imported one-by-one so dropping a new file in just works.
// ponytail: unknown filename silently falls back to the placeholder; if that
// ever hides a real typo, drop the ?? and let it render broken instead.
const coreImgs = import.meta.glob("./assets/clubs/*/core/*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const core = (club: string, file: string): string =>
  coreImgs[`./assets/clubs/${club}/core/${file}`] ?? profileImg;
import aditiContributor from "./assets/contributors/aditi.webp";
import rohitContributor from "./assets/contributors/rohit.webp";
import snehaContributor from "./assets/contributors/sneha.webp";

// inter-iit
// INTER IIT
import tpsinter1 from "./assets/clubs/tps/inter-iit/event1.webp";
import tpsinter2 from "./assets/clubs/tps/inter-iit/event2.webp";
import tpsinter3 from "./assets/clubs/tps/inter-iit/demo1.webp";

// MERAZ
import tpsmeraz1 from "./assets/clubs/tps/meraz/event1.webp";

// OTHER EVENTS
import tpsother1 from "./assets/clubs/tps/other/event1.webp";
import tpsother2 from "./assets/clubs/tps/other/event2.webp";
import tpsother3 from "./assets/clubs/tps/other/event3.webp";
import songCover from "./assets/spotlight/songcover.webp";
import artworkSpotlight from "./assets/spotlight/artwork.webp";

import auditionImg from "./assets/clubs/drishya/audition.webp"

import drishyaMain from "./assets/clubs/drishya/main.webp"
import drishyaMain2 from "./assets/clubs/drishya/main2.webp"

import maheshImg from "./assets/clubs/drishya/mahesh.webp"
import gouravImg from "./assets/clubs/drishya/gourav.webp"
import jayasuryaImg from "./assets/clubs/drishya/jayasurya.webp"
import khushagraImg from "./assets/clubs/drishya/khushagra.jpeg"
import parinithaImg from "./assets/clubs/drishya/parinitha.webp"
import rohanImg from "./assets/clubs/drishya/rohan.webp"
import namanImg from "./assets/clubs/drishya/naman.webp"



import drishyaLogo from "./assets/logos/drishya.webp";


/* ---------------- DRISHYA EVENT IMAGES ---------------- */
const swaraGalleryImages = Object.values(
  import.meta.glob('./assets/clubs/swara/gallery/*', {
    eager: true,
    import: 'default'
  })
) as string[];
// Inter IIT
import stageplay1 from "./assets/clubs/drishya/inter-iit/stageplay1.webp"
import stageplay2 from "./assets/clubs/drishya/inter-iit/stageplay2.webp"
import stageplay3 from "./assets/clubs/drishya/inter-iit/stageplay3.webp"

import mime1 from "./assets/clubs/drishya/inter-iit/mime1.webp"
import mime2 from "./assets/clubs/drishya/inter-iit/mime2.webp"
import mime3 from "./assets/clubs/drishya/inter-iit/mime3.webp"
import mime5 from "./assets/clubs/drishya/ciao/mime5.webp"
import mime6 from "./assets/clubs/drishya/inter-iit/mime6.webp"
import nukkad1 from "./assets/clubs/drishya/inter-iit/nukkad1.webp"
import nukkad2 from "./assets/clubs/drishya/inter-iit/nukkad2.webp"

// Meraz
import murder1 from "./assets/clubs/drishya/meraz/murder1.webp"
import murder2 from "./assets/clubs/drishya/meraz/murder2.webp"
import murder3 from "./assets/clubs/drishya/meraz/murder3.webp"
import monoact1 from "./assets/clubs/drishya/inter-iit/monoact.webp"
import mime4 from "./assets/clubs/drishya/ciao/mime4.webp"


import remalyaImg from "./assets/clubs/beathackers/remalya.webp"
import dheerajImg from "./assets/clubs/beathackers/dheeraj.webp"
import anushkaImg from "./assets/clubs/beathackers/anushka.webp"
import bhumiImg from "./assets/clubs/beathackers/bhumi.webp"
import satwikaImg from "./assets/clubs/beathackers/satwika.webp"

import swaraMain from "./assets/clubs/swara/swaramain.webp"
import swaraMain2 from "./assets/clubs/swara/swaramain2.webp"
import fpsMain from "./assets/clubs/fps/fpsmain.webp"
import fpsMain2 from "./assets/clubs/fps/fpsmain2.webp"
import beatMain from "./assets/clubs/beathackers/beatmain.webp"
import beatMain2 from "./assets/clubs/beathackers/beatmain2.webp"
import goalsMain from "./assets/clubs/goals/goalsmain.webp"
import goalsMain2 from "./assets/clubs/goals/goalsmain2.webp"
import tpsMain from "./assets/clubs/tps/tpsmain.webp"
import tpsMain2 from "./assets/clubs/tps/tpsmain2.webp"

import renMain from "./assets/clubs/renaissance/renmain.webp"
import renMain2 from "./assets/clubs/renaissance/renmain2.webp"
import designxMain from "./assets/clubs/designx/designxmain.webp"
import designxMain2 from "./assets/clubs/designx/designxmain2.webp"
import quizMain from "./assets/clubs/quizzotica/quizmain.webp"
import quizMain2 from "./assets/clubs/quizzotica/quizmain2.webp"


import sourabhImg from "./assets/clubs/swara/sourabh.webp"
import kinshukImg from "./assets/clubs/swara/kinshuk.webp"
import hamsikaImg from "./assets/clubs/swara/hamsika.webp"
import manjotMusicImg from "./assets/clubs/swara/manjot.webp"
import sarthakImg from "./assets/clubs/swara/sarthak.webp"
import chaitraliImg from "./assets/clubs/swara/chaitrali.webp"
import abhigyanImg from "./assets/clubs/swara/abhigyan.webp"



import vinayakImg from "./assets/clubs/fps/vinayak.webp"
import harinathImg from "./assets/clubs/fps/harinath.webp"
import khushagraFpsImg from "./assets/clubs/fps/khushagra.webp"


import utkarshImg from "./assets/clubs/goals/utkarsh.webp"
import kanishkaImg from "./assets/clubs/goals/kanishka.webp"
import sakshiImg from "./assets/clubs/goals/sakshi.webp"
import poojaImg from "./assets/clubs/goals/pooja.webp"
import ankanImg from "./assets/clubs/goals/ankan.webp"
import varshithaImg from "./assets/clubs/goals/varshitha.webp"
import madanImg from "./assets/clubs/goals/madan.webp"
import kushagraImg from "./assets/clubs/goals/kushagra.webp"


/* ========================= */
/* CULTURAL FEED */
/* ========================= */

export const CULTURAL_FEED = [
  {
    id: "feed1",
    club: "Swara",
    activity: "Hosted an open jamming session",
    date: "Today",
    image: swaraMain
  },
  {
    id: "feed2",
    club: "Drishya",
    activity: "Street play rehearsal for Inter IIT",
    date: "2 days ago",
    image: drishyaMain
  },
  {
    id: "feed3",
    club: "Renaissance",
    activity: "Completed a campus street art mural",
    date: "Last week",
    image: renMain
  },
  {
    id: "feed4",
    club: "TPS",
    activity: "Photography walk across campus",
    date: "Last week",
    image: tpsMain
  }
];

export const TOP_CONTRIBUTORS = [
  {
    category: "Performer of the Week",
    name: "Aditi Sharma",
    club: "Swara",
    image: aditiContributor
  },
  {
    category: "Artist of the Week",
    name: "Rohit Jain",
    club: "Renaissance",
    image: rohitContributor
  },
  {
    category: "Photographer of the Week",
    name: "Sneha Patel",
    club: "TPS",
    image: snehaContributor
  }
];

export const CREATIVE_SPOTLIGHT = [
  {
    title: "Song Cover of the Week",
    creator: "Arjun Mehta",
    club: "Swara",
    media: songCover
  },
  {
    title: "Artwork of the Week",
    creator: "Pooja Sharma",
    club: "Renaissance",
    media: artworkSpotlight
  }
];
export const WEEKLY_CHALLENGE = {
  title: "Act a 30 second monologue",
  description: "Upload your best dramatic monologue performance.",
  deadline: "Sunday 11:59 PM"
};
// Anveshan
import anveshanSkit from "./assets/clubs/drishya/anveshan/skit.webp"

// CIAO
import ciaoSkit from "./assets/clubs/drishya/ciao/skit.webp"
export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  images?: string[];
  type: 'upcoming' | 'past' | 'inter-iit' | 'meraz' | 'anveshan' | 'other';
  category?: string;
  year?: number;
  fullDescription?: string;
  highlights?: string[];
  clubId?: string;
  clubName?: string;
}

export interface InterIITStat {
  rank: string;
  event: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  isCoordinator?: boolean;
  instagram?: string;
  email?: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  youtubeId: string;
}
export interface Club {
  id: string;
  name: string;
  type: 'club' | 'society';
  tagline: string;
  logo: string;
  description: string;
  coverimage?: string;
  heroImage?: string;
  aboutImage?: string;


  theme: {
    color: string;
    accent: string;
    lighting: string;
    motion: 'wave' | 'curtain' | 'ink' | 'beat' | 'flip' | 'shutter' | 'morph' | 'reel' | 'typography' | 'clapper' | 'book' | 'footprints' | 'brush';
    bg: string;
    secondaryBg?: string;
    texture?: string;
    glowColor: string;
  };

  about: string;

  clubMembers: TeamMember[];

  upcomingEvents: Event[];
  interIITEvents: Event[];
  merazEvents: Event[];
  anveshanEvents: Event[];
  otherEvents: Event[];

  gallery: string[];

  videos?: Video[];

  interIITStats?: InterIITStat[];   // ✅ CORRECT PLACE
}

export interface CouncilMember {
  name: string;
  role: string;
  image: string;
  club?: string;
  instagram?: string;
  email?: string;
}

export interface CouncilYear {
  year: string;
  members: CouncilMember[];
}
export const CURRENT_COUNCIL: { genSec: CouncilMember, coordinators: CouncilMember[], societySecretaries: CouncilMember[] } = {
  // No photo in the drive yet — left blank on purpose.
  genSec: {
    name: '',
    role: 'General Secretary',
    image: profileImg
  },

  coordinators: [
    // No photo in the drive yet — left blank on purpose.
    {
      name: '',
      role: 'Media Head',
      image: profileImg
    },
    {
      name: '',
      role: 'Inter-IIT Secretary',
      image: profileImg
    },
    {
      name: 'Parinitha',
      role: 'DesignX Coordinator',
      image: core('designx', 'parinitha.webp'),
      club: 'designx'
    },
    {
      name: 'Ratnabh',
      role: 'Swara Coordinator',
      image: core('swara', 'ratnabh.webp'),
      club: 'swara'
    },

    {
      name: 'Nikhila Royal',
      role: 'Drishya Coordinator',
      image: core('drishya', 'nikhila-royal---coordinator.webp'),
      club: 'drishya'
    },

    {
      name: 'Ishan Chatterjee',
      role: 'Quizzotica Coordinator',
      image: core('quizzotica', 'coordinator-ishan-chatterjee.webp'),
      club: 'quizzotica'
    },

    {
      name: 'Bharath',
      role: 'TPS Coordinator',
      image: core('tps', 'tps-coordinator-bharath.webp'),
      club: 'tps'
    },

    {
      name: 'Nagulapalli Dheeraj',
      role: 'Beathackers Coordinator',
      image: core('beathackers', 'nagulapalli-dheeraj-coordinator.webp'),
      club: 'beathackers'
    },

    {
      name: 'Jalaj',
      role: 'Renaissance Coordinator',
      image: core('renaissance', 'jalaj-coordinator.webp'),
      club: 'renaissance'
    }
  ],

  societySecretaries: [
    {
      name: 'Vidit',
      role: 'GOALS Secretary',
      image: core('goals', 'vidit-secy.webp'),
      club: 'goals'
    },

    {
      // No GOALS photo in the drive, so this reuses his Drishya one.
      name: 'Pranav Gore',
      role: 'GOALS Secretary',
      image: core('drishya', 'pranav-gore--acting-head.webp'),
      club: 'goals'
    },

    {
      name: 'Rohit Soni',
      role: 'FPS Secretary',
      image: core('fps', 'rohit-soni---secretary.webp'),
      club: 'fps'
    },

    {
      name: 'Manjot Singh',
      role: 'FPS Secretary',
      image: core('fps', 'manjot-singh--secretary.webp'),
      club: 'fps'
    }
  ]
};

export const HALL_OF_FAME: CouncilYear[] = [
  {
    year: '2025-26',
    members: [

      // 🔥 GEN SEC
      {
        name: 'Lakshay Gupta',
        role: 'General Secretary',
        image: gensecImg
      },

      // 🔥 COUNCIL
      {
        name: 'Rohit Raghuvanshi',
        role: 'Media Head',
        image: medheadImg
      },

      {
        name: 'Aditya Yadav',
        role: 'Inter-IIT Secretary',
        image: interiitsecImg
      },

      {
        name: 'Kabeer More',
        role: 'DesignX Coordinator',
        image: designxCoord
      },

      {
        name: 'Mahesh',
        role: 'Drishya Coordinator',
        image: drishyaCoord
      },

      {
        name: 'Arya Shadangule',
        role: 'Quizzotica Coordinator',
        image: quizCoord
      },

      {
        name: 'Chaitainya Kumar Ranga',
        role: 'TPS Coordinator',
        image: tpsCoord
      },

      {
        name: 'Sourabh Kumar',
        role: 'Swara Coordinator',
        image: swaraCoord
      },

      {
        name: 'Swarnadip Kar',
        role: 'Beathackers Coordinator',
        image: beatCoord
      },

      {
        name: 'Nagineni Thanmaie',
        role: 'Renaissance Coordinator',
        image: renCoord
      },

      {
        name: 'Kanishka Yadav',
        role: 'GOALS Secretary',
        image: goalssec1
      },

      {
        name: 'Utkarsh Chatterjee',
        role: 'GOALS Secretary',
        image: goalssec2
      },

      {
        name: 'Manjot Singh',
        role: 'FPS Secretary',
        image: fpssec
      }
    ]
  },

  {
    year: '2024-25',
    members: [

      // 🔥 GEN SEC
      {
        name: 'Smit Maurya',
        role: 'General Secretary',
        image: smitImg
      },

      // 🔥 CLUB COUNCIL (USING YOUR IMAGES)

      {
        name: 'Beathackers',
        role: 'Coordinator',
        image: beathackersImg
      },

      {
        name: 'Drishya',
        role: 'Coordinator',
        image: drishyaImg
      },

      {
        name: 'FPS',
        role: 'Secretary',
        image: fps1Img
      },

      {
        name: 'FPS',
        role: 'Secretary',
        image: fps2Img
      },

      {
        name: 'GOALS',
        role: 'Secretary',
        image: goals1Img
      },

      {
        name: 'GOALS',
        role: 'Secretary',
        image: goals2Img
      },

      {
        name: 'Quizzotica',
        role: 'Coordinator',
        image: quizzoticaImg
      },

      {
        name: 'Renaissance',
        role: 'Coordinator',
        image: renaissanceImg
      },

      {
        name: 'Swara',
        role: 'Coordinator',
        image: swaraImg
      },

      {
        name: 'TPS',
        role: 'Coordinator',
        image: tpsImg
      },
      {
        name: 'DesignX',
        role: 'Coordinator',
        image: designxImg
      }


    ]
  },

  {
    year: '2023-24',
    members: [
      {
        name: 'Rishit Agarwal',
        role: 'General Secretary',
        image: rishImg
      }
    ]
  }
];

export const CLUBS: Club[] = [
  //designXhere
  {
    id: 'designx',
    name: 'DesignX',
    type: 'club',
    logo: designxLogo,
    coverimage: designxCover,
    tagline: 'Pixels with Purpose',
    heroImage: designxMain,
    aboutImage: designxMain2,
    description: 'The digital art and design hub of IIT Bhilai, where creativity meets technology.',
    theme: {
      color: '#0ea5e9',
      accent: '#38bdf8',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.2) 0%, transparent 70%)',
      motion: 'morph',
      bg: 'bg-[#0b0f2a]',
      glowColor: 'rgba(14, 165, 233, 0.5)'
    },
    about: 'DesignX is dedicated to exploring the realms of UI/UX, graphic design, and digital illustration. We bridge the gap between aesthetic beauty and functional design.',
    clubMembers: [
      {
        name: "Parinitha",
        role: "Coordinator",
        image: core('designx', 'parinitha.webp'),
        isCoordinator: true
      },
      {
        name: "Ananya Ashtaputre",
        role: "Core Member",
        image: core('designx', 'ananya-ashtaputre.webp')
      },
      {
        name: "Angela",
        role: "Core Member",
        image: core('designx', 'angela.webp')
      },
      {
        name: "Divij",
        role: "Core Member",
        image: core('designx', 'divij.webp')
      },
      {
        name: "Garvit",
        role: "Core Member",
        image: core('designx', 'garvit.webp')
      },
      {
        name: "Mehul",
        role: "Core Member",
        image: core('designx', 'mehul.webp')
      },
      {
        name: "Nishita",
        role: "Core Member",
        image: core('designx', 'nishita.webp')
      },
      {
        name: "Shaoni",
        role: "Core Member",
        image: core('designx', 'shaoni.webp')
      },
      {
        name: "Sharvari",
        role: "Core Member",
        image: core('designx', 'sharvari.webp')
      },
      {
        name: "Siddhi",
        role: "Core Member",
        image: core('designx', 'siddhi.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'dx-u1', title: 'UI/UX Workshop', date: 'April 5, 2026', description: 'Master the art of user-centric design in this hands-on workshop.', image: 'https://picsum.photos/seed/uiux/800/600', type: 'upcoming', fullDescription: 'Join us for an intensive workshop where we dive deep into the principles of UI/UX design. From wireframing to high-fidelity prototyping, learn the tools and techniques used by industry professionals.' }
    ],
    interIITEvents: [
      {
        id: "dx-i1",
        title: "Online Graphic Design (OGD)",
        date: "Inter IIT Cultural Meet",
        description: "Creative digital design competition.",
        image: dxInterDemo,
        images: [dxInterDemo],
        type: "inter-iit",
        fullDescription: "DesignX secured 7th place in OGD.",
        highlights: ["Rank: 7th Place"]
      },
      {
        id: "dx-i2",
        title: "PS Battle",
        date: "Inter IIT Cultural Meet",
        description: "Photoshop-based rapid design competition.",
        image: dxInterDemo,
        images: [dxInterDemo],
        type: "inter-iit",
        fullDescription: "DesignX secured 8th place in PS Battle.",
        highlights: ["Rank: 8th Place"]
      },
      {
        id: "dx-i3",
        title: "Design Marathon",
        date: "Inter IIT Cultural Meet",
        description: "Extended creative design challenge.",
        image: dxInterDemo,
        images: [dxInterDemo],
        type: "inter-iit",
        fullDescription: "DesignX secured 7th place in Design Marathon.",
        highlights: ["Rank: 7th Place"]
      },
      {
        id: "dx-i4",
        title: "3D Sculpting",
        date: "Inter IIT Cultural Meet",
        description: "3D design and sculpting challenge.",
        image: dxInterDemo,
        images: [dxInterDemo],
        type: "inter-iit",
        fullDescription: "DesignX secured 15th place.",
        highlights: ["Rank: 15th Place"]
      },
      {
        id: "dx-i5",
        title: "O3DA",
        date: "Inter IIT Cultural Meet",
        description: "Advanced 3D art competition.",
        image: dxInterDemo,
        images: [dxInterDemo],
        type: "inter-iit",
        fullDescription: "DesignX was disqualified (DQ).",
        highlights: ["DQ (Rank 16)"]
      }
    ],
    merazEvents: [
      {
        id: "dx-m1",
        title: "Design Forward",
        date: "Meraz 6.0",
        description: "Flagship design competition of DesignX.",
        image: dxdf1,
        images: [dxdf1, dxdf2],
        type: "meraz",
        fullDescription:
          "Design Forward challenged participants to push creative limits and build impactful designs."
      }
    ],
    anveshanEvents: [
      {
        id: "dx-a1",
        title: "Digital Arts",
        date: "Anveshan",
        description: "Creative digital art competition.",
        image: dxa1,
        images: [dxa1, dxa2, dxa3, dxa5],
        type: "anveshan",
        fullDescription:
          "DesignX conducted Digital Arts event encouraging creativity and artistic expression."
      }
    ],
    otherEvents: [
      {
        id: "dx-o1",
        title: "Design Beyond Boundaries",
        date: "DesignX Event",
        description: "Open creative challenge.",
        image: dxbound1,
        images: [dxbound1, dxbound2],
        type: "other",
        fullDescription:
          "An event encouraging limitless creativity and innovative design thinking."
      },

      {
        id: "dx-o2",
        title: "Club Introduction",
        date: "Orientation",
        description: "Intro session for DesignX.",
        image: dxi1,
        images: [dxi1, dxi2],
        type: "other",
        fullDescription:
          "Introduction to DesignX, its vision, and opportunities."
      },

      {
        id: "dx-o3",
        title: "Photoshop Workshop",
        date: "Workshop",
        description: "Hands-on Photoshop training.",
        image: dxpw1,
        images: [dxpw1, dxpw2, dxpw3],
        type: "other",
        fullDescription:
          "Workshop covering Photoshop tools and design workflows."
      }
    ],
    gallery: [
      mem1,
      mem2,
      mem3,
      dxdf1,
      dxbound1,
      dxpw1,
      dxa1,
      dxii1,
      dxii2
    ],
    interIITStats: [
      { event: "Online Graphic Design (OGD)", rank: "7th" },
      { event: "PS Battle", rank: "8th" },
      { event: "Design Marathon", rank: "7th" },
      { event: "3D Sculpting", rank: "15th" },
      { event: "O3DA", rank: "DQ (16th)" }
    ]
  },
  // DRISHYA
  {
    id: 'drishya',
    name: 'Drishya',
    type: 'club',
    tagline: 'The Stage is Yours',
    logo: drishyaLogo,
    heroImage: drishyaMain,
    coverimage: drishyaCover,
    aboutImage: drishyaMain2,
    description: 'Bringing stories to life through the magic of theatre and drama.',
    theme: {
      color: '#4B0082',
      accent: '#FFD700',
      lighting: 'radial-gradient(circle at 50% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 60%)',
      motion: 'curtain',
      bg: 'bg-[#140a1f]',
      glowColor: 'rgba(147, 51, 234, 0.6)'
    },
    about: 'Drishya is the dramatics club of IIT Bhilai. We explore the depths of human emotion and societal narratives through stage plays, street plays, and mime.',
    clubMembers: [
      {
        name: "Nikhila Royal",
        role: "Coordinator",
        image: core('drishya', 'nikhila-royal---coordinator.webp'),
        isCoordinator: true
      },
      {
        name: "Aritro",
        role: "Technical Head",
        image: core('drishya', 'aritro--technical-head.webp')
      },
      {
        name: "Atharva Sarwade",
        role: "Production Head",
        image: core('drishya', 'atharva-sarwade--production-head.webp')
      },
      {
        name: "Pranav Gore",
        role: "Acting Head",
        image: core('drishya', 'pranav-gore--acting-head.webp')
      },
      {
        name: "Priyanka Bhanarkar",
        role: "Writing Head",
        image: core('drishya', 'priyanka-bhanarkar---writing-head.webp')
      },
      {
        name: "Shreyas Sharma",
        role: "Content Head",
        image: core('drishya', 'shreyas-sharma--content-head.webp')
      },
      {
        name: "Zohaib Adil",
        role: "PR Head",
        image: core('drishya', 'zohaib-adil--pr-head.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
    ],
    interIITEvents: [

      {
        id: "dr-i1",
        title: "Stage Play",
        date: "Inter IIT Cultural Meet",
        description: "Full scale theatrical production representing IIT Bhilai.",
        image: stageplay1,
        images: [stageplay1, stageplay2, stageplay3],
        type: "inter-iit",
        fullDescription:
          "Drishya represented IIT Bhilai in the Stage Play category at the Inter IIT Cultural Meet with a full theatrical production.",
        highlights: [
          "Rank: 9th Place",
          "Full scale stage production",
          "National level theatre competition"
        ]
      },

      {
        id: "dr-i2",
        title: "Mime",
        date: "Inter IIT Cultural Meet",
        description: "Silent storytelling through expressive performance.",
        image: mime6,
        images: [mime6, mime2, mime3],
        type: "inter-iit",
        fullDescription:
          "Drishya's mime team delivered a powerful silent storytelling performance using expressive body language and choreography.",
        highlights: [
          "Rank: 8th Place",
          "Expressive silent storytelling",
          "Performed at Inter IIT Cultural Meet"
        ]
      },

      {
        id: "dr-i3",
        title: "Nukkad Natak (Street Play)",
        date: "Inter IIT Cultural Meet",
        description: "Street theatre addressing powerful social themes.",
        image: nukkad1,
        images: [nukkad1, nukkad2],
        type: "inter-iit",
        fullDescription:
          "The Nukkad Natak team performed an energetic street play engaging the audience while highlighting social issues.",
        highlights: [
          "Rank: 11th Place",
          "Street theatre format",
          "Audience engagement performance"
        ]
      },

      {
        id: "dr-i4",
        title: "Monoact",
        date: "Inter IIT Cultural Meet",
        description: "Solo theatrical performance.",
        image: monoact1,
        images: [monoact1],
        type: "inter-iit",
        fullDescription:
          "A solo theatrical performance representing IIT Bhilai in the Monoact category at the Inter IIT Cultural Meet.",
        highlights: [
          "Solo acting performance",
          "Individual theatre category",
          "Inter IIT Cultural Meet participation"
        ]
      }

    ],
    merazEvents: [

      {
        id: "dr-m1",
        title: "Murder Mystery",
        date: "Meraz",
        description: "Interactive theatrical murder mystery experience.",
        image: murder1,
        images: [murder1, murder2, murder3],
        type: "meraz",
        year: 2026,
        fullDescription:
          "An immersive theatre event where the audience becomes detectives and solves a murder through clues, interrogations and dramatic performances."
      }

    ],
    anveshanEvents: [

      {
        id: "dr-a1",
        title: "Skit",
        date: "Anveshan",
        description: "Inter-house theatrical skit competition.",
        image: anveshanSkit,
        images: [anveshanSkit],
        type: "anveshan",
        fullDescription:
          "Different houses compete through short theatrical skits showcasing creativity, acting and storytelling."
      },

      {
        id: "dr-a2",
        title: "Improv",
        date: "Anveshan",
        description: "Improvisational theatre competition.",
        image: anveshanimprov,
        images: [anveshanimprov],
        type: "anveshan",
        fullDescription:
          "Performers create spontaneous scenes based on random prompts in a fast-paced improv competition."
      }

    ],
    otherEvents: [

      {
        id: "dr-o1",
        title: "CIAO Mime",
        date: "CIAO",
        description: "Mime performance during CIAO cultural exchange.",
        image: mime4,
        images: [mime4, mime5],
        type: "other",
        fullDescription:
          "Drishya presented a mime performance during the CIAO cultural exchange program showcasing expressive silent storytelling."
      },

      {
        id: "dr-o2",
        title: "CIAO Skit",
        date: "CIAO",
        description: "Theatrical skit performance during CIAO.",
        image: ciaoSkit,
        images: [ciaoSkit],
        type: "other",
        fullDescription:
          "A short theatrical skit presented during CIAO showcasing storytelling and acting."
      }

    ],
    gallery: [
      stageplay1,
      mime6,
      nukkad1,
      nukkad2,
      murder2,
      mime2,
      mime1,
      mime3,


      murder1,
      monoact1,
      mime4
    ],
    interIITStats: [
      { event: "Mime", rank: "8th" },
      { event: "Stage Play", rank: "9th" },
      { event: "Nukkad Natak", rank: "11th" }
    ]
  },
  // quizzotica
  {
    id: 'quizzotica',
    name: 'Quizzotica',
    type: 'club',
    logo: quizLogo,
    coverimage: quizCover,
    tagline: 'Quest for Knowledge',
    heroImage: quizMain,
    aboutImage: quizMain2,
    description: 'The quiz club of IIT Bhilai, challenging minds and celebrating trivia.',
    theme: {
      color: '#f59e0b',
      accent: '#fbbf24',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
      motion: 'flip',
      bg: 'bg-[#1a0a0a]',
      glowColor: 'rgba(245, 158, 11, 0.5)'
    },
    about: 'Quizzotica brings together trivia enthusiasts to compete in various formats of quizzing, from general to niche topics.',
    clubMembers: [
      {
        name: "Ishan Chatterjee",
        role: "Coordinator",
        image: core('quizzotica', 'coordinator-ishan-chatterjee.webp'),
        isCoordinator: true
      },
      {
        name: "Dinesh Abhiram",
        role: "Core Member",
        image: core('quizzotica', 'core-dinesh-abhiram.webp')
      },
      {
        name: "Evaan Bux",
        role: "Core Member",
        image: core('quizzotica', 'core-evaan-bux.webp')
      },
      {
        name: "Raj Dwivedi",
        role: "Core Member",
        image: core('quizzotica', 'core-raj-dwivedi.jpg')
      },
      {
        name: "Saanvi Kamble",
        role: "Core Member",
        image: core('quizzotica', 'core-saanvi-kamble.webp')
      },
      {
        name: "Sayandeep Das",
        role: "Core Member",
        image: core('quizzotica', 'core-sayandeep-das.webp')
      },
      {
        name: "Shubham Asare",
        role: "Core Member",
        image: core('quizzotica', 'core-shubham-asare.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'q-u1', title: 'General Quiz', date: 'April 12, 2026', description: 'Test your knowledge on everything under the sun.', image: 'https://picsum.photos/seed/genquiz/800/600', type: 'upcoming' }
    ],
    interIITEvents: [
      // { id: 'q-i1', title: 'Inter IIT Quiz', date: 'Dec 2025', description: 'Representing IIT Bhilai in the national quiz competition.', image: 'https://picsum.photos/seed/interquiz/800/600', type: 'inter-iit' }
    ],
    merazEvents: [
      // { id: 'q-m1', title: 'The Meraz Open', date: 'Feb 14, 2026', description: 'A massive open quiz for all participants.', image: 'https://picsum.photos/seed/openquiz/800/600', type: 'meraz' }
    ],
    anveshanEvents: [
      // { id: 'q-a1', title: 'House Quiz Battle', date: 'March 10, 2026', description: 'Inter-house trivia showdown.', image: 'https://picsum.photos/seed/housequiz/800/600', type: 'anveshan' }
    ],
    otherEvents: [],
    gallery: []
  },
  // tps
  {
    id: 'tps',
    name: 'TPS',
    type: 'club',
    coverimage: tpsCover,
    heroImage: tpsMain,
    aboutImage: tpsMain2,
    tagline: 'Capture the Moment',
    logo: tpsLogo,
    description: 'The Photography Society, freezing time one frame at a time.',
    theme: {
      color: '#64748b',
      accent: '#94a3b8',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(100, 116, 139, 0.2) 0%, transparent 70%)',
      motion: 'shutter',
      bg: 'bg-[#0f172a]',
      glowColor: 'rgba(100, 116, 139, 0.5)'
    },
    about: 'TPS is a community of photography enthusiasts capturing the essence of campus life and beyond through the lens.',
    clubMembers: [
      {
        name: "Bharath",
        role: "Coordinator",
        image: core('tps', 'tps-coordinator-bharath.webp'),
        isCoordinator: true
      },
      {
        name: "Aarjav",
        role: "Content Head",
        image: profileImg
      },
      {
        name: "Arushi Rawat",
        role: "PR & Outreach Core",
        image: core('tps', 'arushi-rawat-pr-and-outreach-core.webp')
      },
      {
        name: "Aryan",
        role: "General Core",
        image: core('tps', 'aryan-general-core.webp')
      },
      {
        name: "Chandu",
        role: "Design Core",
        image: core('tps', 'chandu-design-core.webp')
      },
      {
        name: "Jnaneswar",
        role: "Design Core",
        image: core('tps', 'jnaneswar-design-core.webp')
      },
      {
        name: "Keyush",
        role: "PR & Outreach Core",
        image: core('tps', 'keyush-pr-and-outreach-core.webp')
      },
      {
        name: "Monika",
        role: "General Core",
        image: core('tps', 'monika-general-core.webp')
      },
      {
        name: "Sarthivik",
        role: "Inventory Core",
        image: core('tps', 'sarthivik-invetory-core.webp')
      },
      {
        name: "Shalvik",
        role: "General Core",
        image: core('tps', 'shalvik-general-core.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'tps-u1', title: 'Golden Hour Walk', date: 'April 15, 2026', description: 'Capture the beauty of the campus during the golden hour.', image: 'https://picsum.photos/seed/golden/800/600', type: 'upcoming' }
    ],
    interIITEvents: [

      {
        id: "tps-i1",
        title: "Street Photography",
        date: "Inter IIT Cultural Meet",
        description: "Capturing candid moments and raw urban life through the lens.",
        image: tpsinter2,
        // images: [street1, street2, street3],
        type: "inter-iit",
        fullDescription:
          "Pixel Snappers (TPS) represented IIT Bhilai in the Street Photography event at the Inter IIT Cultural Meet, focusing on spontaneous storytelling and real-world perspectives.",
        highlights: [
          "Rank: 19th Place",
          "Candid storytelling",
          "Urban and real-life capture"
        ]
      },

      {
        id: "tps-i2",
        title: "Online Photostory",
        date: "Inter IIT Cultural Meet",
        description: "A visual narrative told through a sequence of powerful images.",
        image: tpsinter1,
        // images: [photostory1, photostory2, photostory3],
        type: "inter-iit",
        fullDescription:
          "TPS showcased its storytelling skills in the Online Photostory event, presenting a cohesive narrative through carefully curated photographic sequences.",
        highlights: [
          "Rank: 18th Place",
          "Story-based photography",
          "Creative sequencing and theme building"
        ]
      },

      {
        id: "tps-i3",
        title: "Online Photography",
        date: "Inter IIT Cultural Meet",
        description: "Showcasing technical excellence and artistic creativity in photography.",
        image: tpsinter3,
        // images: [onlinephoto1, onlinephoto2, onlinephoto3],
        type: "inter-iit",
        fullDescription:
          "Pixel Snappers participated in the Online Photography event, demonstrating both technical precision and artistic vision on a national stage.",
        highlights: [
          "Rank: 17th Place",
          "Technical + artistic excellence",
          "National level competition"
        ]
      }

    ],
    merazEvents: [

      {
        id: "tps-m1",
        title: "Online Theme-Based Photography",
        date: "Meraz Cultural Fest",
        description: "A creative photography challenge centered around thematic expression.",
        image: tpsmeraz1,
        // images: [themephoto1, themephoto2, themephoto3],
        type: "meraz",
        fullDescription:
          "Pixel Snappers (TPS) organized the Online Theme-Based Photography event during Meraz, where participants showcased their creativity by capturing images aligned with a specific theme.",
        highlights: [
          "Theme-driven creativity",
          "Open to all participants",
          "Visual storytelling through concepts"
        ]
      }

    ],
    anveshanEvents: [
      // { id: 'tps-a1', title: 'House Photo Battle', date: 'March 8, 2026', description: 'Inter-house photography competition.', image: 'https://picsum.photos/seed/housephoto/800/600', type: 'anveshan' }
    ],
    otherEvents: [

      {
        id: "tps-o1",
        title: "Treasure Hunt",
        date: "TPS Event",
        description: "An engaging hunt combining photography clues and creative thinking.",
        image: tpsother1,
        // images: [treasure1, treasure2],
        type: "other",
        fullDescription:
          "Pixel Snappers organized a Treasure Hunt event where participants followed creative clues and used observation skills to solve photography-based challenges."
      },

      {
        id: "tps-o2",
        title: "Photowalk",
        date: "TPS Event",
        description: "A guided photography walk capturing moments around campus.",
        image: tpsother2,
        // images: [photowalk1, photowalk2],
        type: "other",
        fullDescription:
          "TPS conducted a Photowalk event encouraging participants to explore and capture aesthetic moments across campus while improving their photography skills."
      },

      {
        id: "tps-o3",
        title: "MemeFrame",
        date: "TPS Event",
        description: "A fun event blending memes with creative photography.",
        image: tpsother3,
        // images: [meme1, meme2],
        type: "other",
        fullDescription:
          "MemeFrame was a unique TPS event where participants combined humor and photography to create engaging and relatable meme-based visual content."
      }

    ],
    gallery: []
  },
  // swara
  {
    id: 'swara',
    name: 'Swara',
    type: 'club',
    coverimage: swaraCover,
    tagline: 'The Soul of Music',
    heroImage: swaraMain,
    aboutImage: swaraMain2,
    logo: swaraLogo,
    description: 'Where melodies meet the soul, and rhythms define our heartbeat.',
    theme: {
      color: '#800000',
      accent: '#FFD700',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 70%)',
      motion: 'wave',
      bg: 'bg-[#1a0a0a]',
      glowColor: 'rgba(220, 38, 38, 0.5)'
    },
    about: 'Swara is the music club of IIT Bhilai, dedicated to fostering a vibrant musical culture. From classical ragas to modern rock, we celebrate all forms of musical expression.',
    clubMembers: [
      {
        name: "Ratnabh",
        role: "Coordinator",
        image: core('swara', 'ratnabh.webp'),
        isCoordinator: true
      },
      {
        name: "Anushka",
        role: "Core Member",
        image: core('swara', 'anushka.webp')
      },
      {
        name: "Aritro",
        role: "Core Member",
        image: core('swara', 'aritrooo.webp')
      },
      {
        name: "Eshaan",
        role: "Core Member",
        image: core('swara', 'eshaan.webp')
      },
      {
        name: "Ronak",
        role: "Core Member",
        image: core('swara', 'ronak.webp')
      },
      {
        name: "Samayana",
        role: "Core Member",
        image: core('swara', 'samayana.webp')
      },
      {
        name: "Vani",
        role: "Core Member",
        image: core('swara', 'vani.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
    ],
    interIITEvents: [
      { id: 's-i1', title: 'Inter IIT Music', date: 'Dec 2025', description: 'Our music contingent performing at the national level.', image: demoImg, type: 'inter-iit' }
    ],
    merazEvents: [

      {
        id: "sw-m1",
        title: "Battle of Bands",
        date: "Meraz",
        description: "Live band competition.",
        image: demoImg,
        type: "meraz"
      },

      {
        id: "sw-m2",
        title: "Surreal",
        date: "Meraz",
        description: "Offline solo singing competition.",
        image: demoImg,
        type: "meraz"
      },

      {
        id: "sw-m3",
        title: "Euphony",
        date: "Meraz",
        description: "Online solo singing competition.",
        image: demoImg,
        type: "meraz"
      },

      {
        id: "sw-m4",
        title: "Symphoria",
        date: "Meraz",
        description: "Online instrumental competition.",
        image: demoImg,
        type: "meraz"
      }

    ],
    anveshanEvents: [
      // { id: 's-a1', title: 'House Music Shield', date: 'March 12, 2026', description: 'Inter-house music competition.', image: 'https://picsum.photos/seed/housemusic/800/600', type: 'anveshan' }
    ],
    otherEvents: [
      // { id: 's-o1', title: 'Music Workshop', date: 'Jan 25, 2026', description: 'Learn the art of music production.', image: 'https://picsum.photos/seed/musicworkshop/800/600', type: 'other' }
    ],
    gallery: swaraGalleryImages
  },
  // beathackers
  {
    id: 'beathackers',
    name: 'Beathackers',
    type: 'club',
    coverimage: beatCover,
    tagline: 'Dance to the Rhythm',
    logo: beatLogo,
    heroImage: beatMain,
    aboutImage: beatMain2,
    description: 'The dance club that brings energy, passion, and precision to the floor.',
    theme: {
      color: '#dc2626',
      accent: '#3b82f6',
      lighting: 'radial-gradient(circle at 70% 60%, rgba(220, 38, 38, 0.2) 0%, transparent 60%)',
      motion: 'footprints',
      bg: 'bg-[#1a0f2e]',
      glowColor: 'rgba(220, 38, 38, 0.7)'
    },
    about: 'Beathackers is the dance club of IIT Bhilai. We cover a wide range of styles including hip-hop, contemporary, and Bollywood, focusing on high-energy performances.',
    clubMembers: [
      {
        name: "Nagulapalli Dheeraj",
        role: "Coordinator",
        image: core('beathackers', 'nagulapalli-dheeraj-coordinator.webp'),
        isCoordinator: true
      },
      {
        name: "Adwaith",
        role: "Choreography",
        image: core('beathackers', 'adwaith-choreography.jpg')
      },
      {
        name: "Anjana Padhy",
        role: "Social Media & PR",
        image: core('beathackers', 'anjana-padhy-socialmedia&pr.webp')
      },
      {
        name: "Arpita Gupta",
        role: "Choreography",
        image: core('beathackers', 'arpita-gupta-choreography.webp')
      },
      {
        name: "Kavya Sudha",
        role: "Management",
        image: core('beathackers', 'kavya-sudha-management.webp')
      },
      {
        name: "Saanvi Kamble",
        role: "Social Media & PR",
        image: core('beathackers', 'saanvi-kamble-socialmedia&pr.webp')
      },
      {
        name: "Samayana",
        role: "Management",
        image: core('beathackers', 'samayana-management.webp')
      },
      {
        name: "Sharvari Bhute",
        role: "Content Head",
        image: core('beathackers', 'sharvari-bhute-contenthead.webp')
      },
      {
        name: "Shivangi",
        role: "Management",
        image: core('beathackers', 'shivangi-management.webp')
      },
      {
        name: "Sumedha",
        role: "Choreography",
        image: core('beathackers', 'sumedha-choreography.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'b1', title: 'Dance Off', date: 'April 20, 2026', description: 'A high-stakes dance battle between different houses.', image: 'https://picsum.photos/seed/dance_event1/800/600', type: 'upcoming' }
    ],
    interIITEvents: [
      // { id: 'b-i1', title: 'Inter IIT Dance', date: 'Dec 2025', description: 'Our dance squad performing at the Inter IIT Cultural Meet.', image: 'https://picsum.photos/seed/interdance/800/600', type: 'inter-iit' }
    ],
    merazEvents: [
      // { id: 'b-m1', title: 'Dance Extravaganza', date: 'Feb 15, 2026', description: 'A massive dance show during Meraz.', image: 'https://picsum.photos/seed/dancefest/800/600', type: 'meraz' }
    ],
    anveshanEvents: [
      // { id: 'b-a1', title: 'House Dance Battle', date: 'March 15, 2026', description: 'Inter-house dance competition.', image: 'https://picsum.photos/seed/housedance/800/600', type: 'anveshan' }
    ],
    otherEvents: [
      // { id: 'b-o1', title: 'Dance Workshop', date: 'Jan 30, 2026', description: 'Learn new dance styles from professionals.', image: 'https://picsum.photos/seed/danceworkshop/800/600', type: 'other' }
    ],
    gallery: [

    ]
  },
  // renaissance
  {
    id: 'renaissance',
    name: 'Renaissance',
    type: 'club',
    coverimage: renCover,
    tagline: 'Art in Every Breath',
    logo: renLogo,
    heroImage: renMain,
    aboutImage: renMain2,
    description: 'A sanctuary for fine arts, where every stroke tells a story.',
    theme: {
      color: '#1e3a8a',
      accent: '#60a5fa',
      lighting: 'radial-gradient(circle at 30% 40%, rgba(30, 58, 138, 0.3) 0%, transparent 70%)',
      motion: 'brush',
      bg: 'bg-[#0b0f2a]',
      texture: 'https://www.transparenttextures.com/patterns/paper-fibers.png',
      glowColor: 'rgba(30, 58, 138, 0.4)'
    },
    about: 'Renaissance is the fine arts club of IIT Bhilai. From traditional painting to digital art, we provide a platform for artists to express their creativity and hone their skills.',
    clubMembers: [
      {
        name: "Jalaj",
        role: "Coordinator",
        image: core('renaissance', 'jalaj-coordinator.webp'),
        isCoordinator: true
      },
      {
        name: "Angela Mary Raynil",
        role: "General Core",
        image: core('renaissance', 'angela-mary-raynil-general-core.webp')
      },
      {
        name: "Anubhav Narvariya",
        role: "General Core",
        image: core('renaissance', 'anubhav-narvariya-general-core.webp')
      },
      {
        name: "Nitisha Deshmukh",
        role: "Social Media Head",
        image: core('renaissance', 'nitisha-deshmukh-social-media-head.webp')
      },
      {
        name: "Pandu Harshitha",
        role: "Content Head",
        image: core('renaissance', 'pandu-harshitha-content-head.webp')
      },
      {
        name: "Sharvari Bhute",
        role: "PR Head",
        image: core('renaissance', 'sharvari-bhute-pr-head.webp')
      },
      {
        name: "Vaibhav Khatri",
        role: "Inventory Incharge",
        image: core('renaissance', 'vaibhav-khatri-inventory-incharge.webp')
      },
      {
        name: "Vani Lakshmi K",
        role: "General Core",
        image: core('renaissance', 'vani-lakshmi-k-general-core.webp')
      },
      {
        name: "Vini Sharma",
        role: "General Core",
        image: core('renaissance', 'vini-sharma-general-core.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'r1', title: 'Canvas & Coffee', date: 'March 25, 2026', description: 'A relaxed painting session with live music.', image: 'https://picsum.photos/seed/fineart1/800/600', type: 'upcoming' }
    ],
    interIITEvents: [
      // { id: 'r-i1', title: 'Inter IIT Fine Arts', date: 'Dec 2025', description: 'Our artists competing at the national level.', image: 'https://picsum.photos/seed/interart/800/600', type: 'inter-iit' }
    ],
    merazEvents: [
      // { id: 'r-m1', title: 'Art Exhibition', date: 'Feb 12, 2026', description: 'Showcasing our best works during Meraz.', image: 'https://picsum.photos/seed/artexhibit/800/600', type: 'meraz' }
    ],
    anveshanEvents: [
      // { id: 'r-a1', title: 'House Art Shield', date: 'March 18, 2026', description: 'Inter-house fine arts competition.', image: 'https://picsum.photos/seed/houseart/800/600', type: 'anveshan' }
    ],
    otherEvents: [
      // { id: 'r-o1', title: 'Art Workshop', date: 'Jan 15, 2026', description: 'Learn the basics of fine arts.', image: 'https://picsum.photos/seed/artworkshop/800/600', type: 'other' }
    ],
    gallery: [

    ]
  },
  //fps
  {
    id: 'fps',
    name: 'FPS',
    type: 'society',
    coverimage: fpsCover,
    tagline: 'Cinema in Motion',
    logo: fpsLogo,
    heroImage: fpsMain,
    aboutImage: fpsMain2,
    description: 'The Film Production Society, bringing cinematic visions to life.',
    theme: {
      color: '#000000',
      accent: '#ffffff',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
      motion: 'clapper',
      bg: 'bg-[#050505]',
      glowColor: 'rgba(255, 255, 255, 0.3)'
    },
    about: 'FPS focuses on filmmaking, cinematography, and post-production, providing students with the tools and knowledge to create compelling visual stories.',
    clubMembers: [
      {
        name: "Rohit Soni",
        role: "Secretary",
        image: core('fps', 'rohit-soni---secretary.webp'),
        isCoordinator: true
      },
      {
        name: "Manjot Singh",
        role: "Secretary",
        image: core('fps', 'manjot-singh--secretary.webp'),
        isCoordinator: true
      },
      {
        name: "Aryan Jorwal",
        role: "Production Head",
        image: core('fps', 'aryan-jorwal---production-head.webp')
      },
      {
        name: "Jaydeep Paul",
        role: "Media Head",
        image: core('fps', 'jaydeep-paul---media-head.webp')
      },
      {
        name: "Monika",
        role: "PR Head",
        image: core('fps', 'monika---pr-head.webp')
      },
      {
        name: "Sathvik Manne",
        role: "Post Production Head",
        image: core('fps', 'sathvik-manne---post-production-head.webp')
      },
      {
        name: "Soham Adhia",
        role: "Post Production Head",
        image: core('fps', 'soham-adhia---post-production-head.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'fps-u1', title: 'Short Film Screening', date: 'April 25, 2026', description: 'A showcase of short films created by our members.', image: 'https://picsum.photos/seed/screening/800/600', type: 'upcoming' }
    ],
    interIITEvents: [
      // { id: 'fps-i1', title: 'Inter IIT Filmmaking', date: 'Dec 2025', description: 'Our film production team competing at the national level.', image: 'https://picsum.photos/seed/interfilm/800/600', type: 'inter-iit' }
    ],
    merazEvents: [
      // { id: 'fps-m1', title: 'Meraz Film Festival', date: 'Feb 13, 2026', description: 'A film festival during Meraz.', image: 'https://picsum.photos/seed/filmfest/800/600', type: 'meraz' }
    ],
    anveshanEvents: [
      // { id: 'fps-a1', title: 'House Film Battle', date: 'March 20, 2026', description: 'Inter-house filmmaking competition.', image: 'https://picsum.photos/seed/housefilm/800/600', type: 'anveshan' }
    ],
    otherEvents: [
      // { id: 'fps-o1', title: 'Filmmaking Workshop', date: 'Jan 10, 2026', description: 'Learn the basics of filmmaking.', image: 'https://picsum.photos/seed/filmworkshop/800/600', type: 'other' }
    ],
    gallery: [],
    videos: [
      {
        id: 'v1',
        title: 'Freshers Introduction Video 2025',
        thumbnail: 'https://img.youtube.com/vi/P4FR1L7YiQ4/maxresdefault.jpg',
        youtubeId: 'P4FR1L7YiQ4'
      },
      {
        id: 'v2',
        title: 'TOHFA | Inter-IIT Short Film',
        thumbnail: 'https://img.youtube.com/vi/bAIMAUsxbjE/maxresdefault.jpg',
        youtubeId: 'bAIMAUsxbjE'
      },
      {
        id: 'v3',
        title: 'Farewell Video | Class of 2025',
        thumbnail: 'https://img.youtube.com/vi/s2oTpe1c3E4/maxresdefault.jpg',
        youtubeId: 's2oTpe1c3E4'
      }
    ]
  },
  //goals
  {
    id: 'goals',
    name: 'GOALS',
    type: 'society',
    coverimage: goalsCover,
    tagline: 'The Power of Words',
    logo: goalsLogo,
    heroImage: goalsMain,
    aboutImage: goalsMain2,
    description: 'General Oratory & Literary Arts Society, where voices find their strength.',
    theme: {
      color: '#431407',
      accent: '#d97706',
      lighting: 'radial-gradient(circle at 50% 50%, rgba(217, 119, 6, 0.1) 0%, transparent 70%)',
      motion: 'book',
      bg: 'bg-[#1c1917]',
      glowColor: 'rgba(217, 119, 6, 0.4)'
    },
    about: 'GOALS is the literary and oratory society of IIT Bhilai, fostering skills in public speaking, creative writing, and debating.',
    clubMembers: [
      {
        name: "Vidit",
        role: "Secretary",
        image: core('goals', 'vidit-secy.webp'),
        isCoordinator: true
      },
      {
        // Also Acting Head at Drishya; no GOALS-specific photo in the drive, so
        // this reuses the Drishya one. The glob spans every club's core folder,
        // so a cross-club key resolves fine.
        name: "Pranav Gore",
        role: "Secretary",
        image: core('drishya', 'pranav-gore--acting-head.webp'),
        isCoordinator: true
      },
      {
        name: "Arpit",
        role: "Core Member",
        image: core('goals', 'arpit.webp')
      },
      {
        name: "Aryaveer",
        role: "Core Member",
        image: core('goals', 'aryaveer.webp')
      },
      {
        name: "Mehul",
        role: "Core Member",
        image: core('goals', 'mehul.webp')
      },
      {
        name: "Priyanka",
        role: "Core Member",
        image: core('goals', 'priyankaaaaa.webp')
      },
      {
        name: "Sridula",
        role: "Core Member",
        image: core('goals', 'sridula.webp')
      }
    ],
    upcomingEvents: [
      {
        id: 'dr-u1',
        title: 'Auditions',
        date: 'April 10, 2026',
        description: 'Join the squad for the upcoming  season.',
        image: auditionImg,
        type: 'upcoming',
        fullDescription: 'We are looking for energetic performers who can command on stage. No experience required, just passion and a loud voice!'
      }
      // { id: 'goals-u1', title: 'Poetry Slam', date: 'April 30, 2026', description: 'An evening of powerful poetry and spoken word.', image: 'https://picsum.photos/seed/poetry/800/600', type: 'upcoming' }
    ],
    interIITEvents: [
      // { id: 'goals-i1', title: 'Inter IIT Literary Arts', date: 'Dec 2025', description: 'Our literary team competing at the national level.', image: 'https://picsum.photos/seed/interlit/800/600', type: 'inter-iit' }
    ],
    merazEvents: [
      // { id: 'goals-m1', title: 'Literary Fest', date: 'Feb 14, 2026', description: 'A celebration of literature during Meraz.', image: 'https://picsum.photos/seed/litfest/800/600', type: 'meraz' }
    ],
    anveshanEvents: [
      // { id: 'goals-a1', title: 'House Literary Shield', date: 'March 25, 2026', description: 'Inter-house literary competition.', image: 'https://picsum.photos/seed/houselit/800/600', type: 'anveshan' }
    ],
    otherEvents: [
      // { id: 'goals-o1', title: 'Writing Workshop', date: 'Jan 5, 2026', description: 'Learn the art of creative writing.', image: 'https://picsum.photos/seed/writingworkshop/800/600', type: 'other' }
    ],
    gallery: []
  }
];
// 
export const INTER_IIT_STATS: InterIITStat[] = [
  { rank: '4th Place', event: 'Charcoal Art' },
  { rank: '4th Place', event: 'Online Short Film' },
  { rank: '8th Place', event: 'Mime' }

];

export const ALL_EVENTS: Event[] = [

  // ⭐ GLOBAL UPCOMING EVENTS (FIRST PRIORITY)
  {
    id: "cc-auditions",
    title: "Club Auditions 2026",
    date: "2026",
    description: "Join IIT Bhilai's cultural clubs and showcase your talent.",
    image: auditionImg, // 👉 import this
    type: "upcoming",
    fullDescription:
      "The Cultural Council invites all students to audition for various clubs including music, dance, drama, photography, design, and more. Step forward and be part of the creative community."
  },
  {
    id: "cc-1",
    title: "Cultscape",
    date: "2026",
    description: "A grand cultural showdown bringing together all clubs of IIT Bhilai.",
    image: cultscapeImg || "https://picsum.photos/seed/cultscape/800/600",
    type: "upcoming",
    fullDescription:
      "Cultscape is the ultimate cultural showdown uniting all clubs into one grand spectacle of creativity and competition."
  },

  {
    id: "cc-2",
    title: "Batch Video 2026",
    date: "2026",
    description: "A cinematic tribute capturing memories of the graduating batch.",
    image: batchvideoImg || "https://picsum.photos/seed/batchvideo/800/600",
    type: "upcoming",
    fullDescription:
      "A heartfelt cinematic production celebrating the journey, friendships, and memories of the graduating batch of 2026."
  },

  {
    id: "cc-3",
    title: "Batch Photoshoot",
    date: "2026",
    description: "A professional photoshoot capturing timeless batch moments.",
    image: photoshootImg || "https://picsum.photos/seed/photoshoot/800/600",
    type: "upcoming",
    fullDescription:
      "A curated photoshoot capturing the essence and memories of the batch before they graduate."
  },

  // 🔥 ALL CLUB EVENTS
  ...CLUBS.flatMap(c => [
    ...(c.upcomingEvents || []),
    ...(c.interIITEvents || []),
    ...(c.merazEvents || []),
    ...(c.anveshanEvents || []),
    ...(c.otherEvents || [])
  ]),

  // 🌍 GLOBAL EVENTS
  {
    id: 'inter-iit-mime',
    title: 'Inter IIT Mime',
    date: 'Dec 2025',
    description: 'A silent but powerful performance at the Inter IIT Cultural Meet.',
    image: 'https://picsum.photos/seed/inter_iit_mime/800/600',
    type: 'inter-iit',
    year: 2025,
    fullDescription:
      'The Mime contingent from IIT Bhilai delivered a captivating performance.',
    highlights: ['Top 10 Finish', 'Best Choreography Nomination', 'Standing Ovation']
  },

  {
    id: 'inter-iit-filmmaking',
    title: 'Inter IIT Filmmaking',
    date: 'Dec 2025',
    description: 'Showcasing cinematic excellence on the national stage.',
    image: 'https://picsum.photos/seed/inter_iit_film/800/600',
    type: 'inter-iit',
    year: 2025,
    fullDescription:
      'Our film production team competed against the best from all IITs.',
    highlights: ['7th Place Overall', 'Best Cinematography Award']
  },

  {
    id: 'meraz-2026',
    title: 'Meraz 2026',
    date: 'Feb 12-15, 2026',
    description: 'The annual cultural fest of IIT Bhilai.',
    image: 'https://picsum.photos/seed/meraz/800/600',
    type: 'meraz',
    fullDescription:
      'Meraz is the flagship cultural festival of IIT Bhilai.'
  },

  {
    id: 'anveshan-2026',
    title: 'Anveshan 2026',
    date: 'March 10, 2026',
    description: 'The annual inter-house cultural competition.',
    image: 'https://picsum.photos/seed/anveshan/800/600',
    type: 'anveshan',
    fullDescription:
      'Anveshan is where houses battle for cultural supremacy.'
  },

  {
    id: 'republic-day-2026',
    title: 'Republic Day Celebration',
    date: 'Jan 26, 2026',
    description: 'Celebrating the spirit of India.',
    image: 'https://picsum.photos/seed/republic/800/600',
    type: 'other',
    category: 'Special Events'
  }

];

export const UPCOMING_EVENTS: Event[] = ALL_EVENTS.filter((e) => {
  if (e.type !== "upcoming") return false;

  const title = e.title?.toLowerCase().trim();

  return !title.includes("audition");
});
export const INTER_IIT_EVENTS: Event[] = ALL_EVENTS.filter(e => e.type === 'inter-iit');
export const MERAZ_EVENTS: Event[] = ALL_EVENTS.filter(e => e.type === 'meraz');
export const ANVESHAN_EVENTS: Event[] = ALL_EVENTS.filter(e => e.type === 'anveshan');
export const OTHER_EVENTS: Event[] = ALL_EVENTS.filter(e => e.type === 'other');
export const PAST_EVENTS: Event[] = ALL_EVENTS.filter(e => e.type === 'past').sort((a, b) => (b.year || 0) - (a.year || 0));
