/* Everything you are likely to change lives in this file.
   Text goes between the quotes. Photos and clips go in the images folder.
   To swap a photo, drop the new file in images/ and change its name here.
   Photos show only their date. "text" on a photo is not shown: it describes
   the photo to screen readers and search engines. */

const SITE = {
  name: "David Ried",
  headline: "A splitboard you can ski downhill.",
  intro: "This is my take on a splitboard. Most splitboards aren't meant for downhill skiing, but this one is. It rides as a snowboard, then comes apart into four parts, and two of them are a pair of downhill skis. The drawing comes from my CAD model.",
  email: "rieddav@umich.edu",
  links: [
    { label: "LinkedIn", text: "linkedin.com/in/david", url: "https://www.linkedin.com/in/david-ried-520206353/" }
  ],
  photo: { date: "Oct 2, 2025", img: "me-board.jpg", text: "Me with the board" },
  // Each line in quotes is one paragraph.
  about: [
    "I study Mechanical Engineering at the University of Michigan, class of 2030, and I'm on the solar car team there.",
    "I would rather make a part than order one. Most of my projects start as a CAD model, go through a few printed versions, and end up in aluminum, wood or carbon fiber."
  ]
};

/* The layup timelapse. "at" is the minute of the real recording when each layer starts. */
const LAYUP = {
  title: "54 minutes, six layers",
  text: "The whole layup, filmed from above on September 30, 2025 and sped up about 100 times. Resin starts to set once it's mixed, so every layer had to be cut and ready before the first one went down.",
  video: "layup.mp4", small: "layup-small.mp4", poster: "layup.jpg",
  layers: [
    { name: "Base", at: 0, img: "layer-base.webp", text: "Black PTEX sheet, coated in resin" },
    { name: "VDS rubber", at: 5.4, img: "layer-rubber.webp", text: "Four strips that dampen vibration" },
    { name: "Fiberglass", at: 8.8, img: "layer-glass.webp", text: "Laid dry, then wet out by hand" },
    { name: "Wood core", at: 15.8, img: "layer-core.webp", text: "Skis and center pieces, already shaped" },
    { name: "Fiberglass", at: 21.4, img: "layer-glass2.webp", text: "Sandwiches the core" },
    { name: "Top sheet", at: 28.1, img: "layer-top.webp", text: "The printed artwork" },
    { name: "Breather", at: 31.8, img: "layer-breather.webp", text: "Gives trapped air a way out" },
    { name: "Vacuum bag", at: 32.7, img: "layer-bag.webp", text: "Sealed, then pumped down to press it flat" }
  ]
};

/* The four parts of the splitboard. Each has a few "steps" and one "result" photo. */
const PARTS = [
  {
    id: "board", name: "Board",
    text: "This board is made similar to any other ski or snowboard. It is a composite laminate comprised of 6 layers. Plastic base (PTEX) → VDS rubber (Vibration Dampening) → Fiberglass → Wood core → Fiberglass → Graphic top sheet.",
    steps: [
      { date: "Jul 19, 2025", img: "core.jpg", text: "Gluing up the wood core" },
      { date: "Jul 27, 2025", img: "core-cnc.jpg", video: "core-cnc.mp4", text: "Core outline cut on the CNC router" },
      { date: "Aug 4, 2025", img: "core-rails.jpg", text: "Black edging set into the core" },
      { date: "Sep 30, 2025", img: "base.jpg", text: "Preparing for the layup" },
      { date: "Sep 30, 2025", img: "vacuum.jpg", text: "Curing under vacuum" },
      { date: "Oct 1, 2025", img: "flash.jpg", text: "Out of the bag, before trimming" }
    ],
    result: { date: "Dec 7, 2025", img: "router.jpg", text: "Cutting the board apart on the CNC router" }
  },
  {
    id: "baseplate", name: "Baseplate",
    text: "The plate your boot stands on. It began as a 3D printed truss, was redesigned with an adjustable toe and a center latch, and was then cut from aluminum. Topology optimization decided where the metal goes. The latest version fills its pockets with carbon fiber.",
    steps: [
      { date: "Jun 12, 2025", img: "plate-print.jpg", text: "First idea, 3D printed" },
      { date: "Jul 7, 2025", img: "plate-print2.jpg", text: "Redesign with a sliding toe" },
      { date: "Oct 9, 2025", img: "mill-window.jpg", video: "mill-window.mp4", text: "Cutting out a window" },
      { date: "Nov 8, 2025", img: "plate-one.jpg", text: "The same design in aluminum" }
    ],
    result: { date: "Nov 24, 2025", img: "plate-carbon.jpg", text: "Next version, with carbon fiber behind the pockets" }
  },
  {
    id: "interface", name: "Interface",
    text: "The hardware between binding and board. It bridges both split lines, so it holds the parts together when the board is a snowboard. I ran a stress analysis on the bridge before cutting metal.",
    steps: [
      { date: "Jun 22, 2025", img: "slot-plate.jpg", text: "Slotted mounting plate" },
      { date: "Jun 28, 2025", img: "bracket-cad.jpg", text: "Bridge across the split lines" },
      { date: "Jul 16, 2025", img: "bracket-fea.jpg", text: "Stress analysis of the bridge" },
      { date: "Oct 12, 2025", img: "small-parts.jpg", text: "First small parts in aluminum" }
    ],
    result: { date: "Dec 14, 2025", img: "hardware-cut.jpg", text: "A full set of small parts, cut from one plate" }
  },
  {
    id: "highback", name: "Highback",
    text: "The carbon fiber shell that supports the back of the boot. I printed a mold, practiced on flat panels and a phone case, then laid carbon over the mold and pulled resin through it under vacuum. A composites analysis checked the layup.",
    steps: [
      { date: "Jun 12, 2025", img: "highback-cad.jpg", text: "Model of the shell and plate" },
      { date: "Oct 19, 2025", img: "mold.jpg", text: "3D printed mold" },
      { date: "Nov 29, 2025", img: "carbon-laid.jpg", text: "Dry carbon on the mold" },
      { date: "Nov 29, 2025", img: "highback-bag.jpg", text: "Under vacuum" }
    ],
    result: { date: "Nov 30, 2025", img: "highback.jpg", text: "The shell, fresh off the mold" }
  }
];

const MACHINING = {
  title: "Cutting the aluminum",
  text: "Every metal part came off a CNC machine, from a solid plate.",
  feature: { date: "Sep 21, 2025", img: "me-cnc.jpg", text: "Troubleshooting an air leak in the CNC machine" },
  clips: [
    { date: "Oct 4, 2025", img: "mill-slot.jpg", video: "mill-slot.mp4", text: "Stepping down into a slot" },
    { date: "Dec 14, 2025", img: "mill-pocket.jpg", video: "mill-pocket.mp4", text: "Outlining a small part" },
    { date: "Nov 16, 2025", img: "mill-hole.jpg", video: "mill-hole.mp4", text: "Opening up a round pocket" },
    { date: "Nov 20, 2025", img: "mill-carbon.jpg", video: "mill-carbon.mp4", text: "Chips flying off the baseplate" }
  ]
};

const BINDING = {
  title: "The binding on the board",
  text: "January 2026: the aluminum plate, latch and mounts working together. Turn the lever and the plate lifts off without tools.",
  shots: [
    { date: "Jan 5, 2026", img: "bind-demo.jpg", video: "bind-demo.mp4", text: "Taking the plate off" },
        { date: "Jan 5, 2026", img: "bind-plate.jpg", text: "Plate locked in place" },
        { date: "Jan 5, 2026", img: "bind-board.jpg", text: "One binding on the finished board" }
  ]
};

/* Simulations and CAD recordings */
const TESTED = {
  title: "Checked in software",
  text: "Stress, bending and assembly in CAD, and every toolpath played back before the real cut.",
  shots: [
    { date: "Dec 20, 2025", img: "sim-plate.jpg", video: "sim-plate.mp4", text: "Stress in the baseplate" },
        { date: "Jan 3, 2026", img: "sim-highback.jpg", video: "sim-highback.mp4", text: "How far the highback bends" },
        { date: "Dec 30, 2025", img: "sim-exploded.jpg", video: "sim-exploded.mp4", text: "How the plate goes together" },
        { date: "Dec 26, 2025", img: "sim-toolpath.jpg", video: "sim-toolpath.mp4", text: "CAM simulation" }
  ]
};

/* Parts that broke, didn't fit or got replaced */
const REJECTS = {
  title: "What it took to get there",
  text: "Prototypes, spares and mistakes from about seven months of work.",
  shots: [
    { date: "Jan 5, 2026", img: "fail-prints.jpg", text: "A table of printed prototypes" },
        { date: "Dec 30, 2025", img: "metal-parts.jpg", text: "Every aluminum part so far" },
        { date: "Dec 30, 2025", img: "fail-plate.jpg", text: "A cut that went wrong" },
        { date: "Jan 5, 2026", img: "fail-molds.jpg", text: "Three molds that failed" }
  ]
};

const PROGRESS = {
  title: "Work in progress",
  text: "Where the splitboard bindings stood in December 2025: a new mold, carbon links and another plate.",
  shots: [
    { date: "Dec 13, 2025", img: "wip-mold.jpg", text: "Printing a new mold" },
    { date: "Dec 16, 2025", img: "wip-carbon.jpg", text: "Cutting links from a carbon panel" },
    { date: "Dec 20, 2025", img: "wip-plate.jpg", text: "Another plate, partway through" }
  ]
};

/* Everything on the Other projects tab. Each one gets a tile there and its own page.
   "cover" is the tile picture, "main" the big one on the page, "shots" the row below it.
   "at" picks which part of a cropped clip shows. "grid" can be "film" for wide clips, "tall" or "square". "groups" adds more rows, each with its own heading.
   To add a project, copy one block, give it a new id, and change the text. */
const PROJECTS = [
  {
    id: "gokart", name: "110 HP electric go-kart", when: "Mar 2026 to now", line: "Chassis, suspension and body, all designed from scratch",
    cover: "kart.jpg",
    text: [
      "I designed the chassis, the front A-arm and rear trailing arm suspension, and the aerobody: seat, front bumper and rear wing. The chassis is TIG welded from chromoly steel.",
      "FEA covered the chassis, suspension and steering parts, and topology optimization shaped the rear trailing arm. CFD in ANSYS Fluent led to a redesigned body with a higher downforce-to-drag ratio."
    ],
    links: [{ text: "@projectgokart70 on Instagram", url: "https://www.instagram.com/projectgokart70/" }],
    spin: ["kart-1.jpg", "kart-2.jpg", "kart-3.jpg", "kart-4.jpg", "kart-5.jpg", "kart-6.jpg", "kart-7.jpg", "kart-8.jpg", "kart-9.jpg"],
    main: { date: "Jun 3, 2026", img: "kart-frame.jpg", video: "kart-frame.mp4", at: "50% 12%", text: "The welded chassis" },
    grid: "film",
    shots: [
      { date: "Jun 2, 2026", img: "kart-body.jpg", video: "kart-body.mp4", text: "Latest body" },
      { img: "kart.jpg", text: "Side view of the full model" },
      { date: "Apr 5, 2026", img: "kart-tig.jpg", video: "kart-tig.mp4", at: "50% 82%", text: "TIG welding on the bench" },
      { img: "kart-wing.jpg", text: "Laying out the rear wing" }
    ]
,
    groups: [
      { title: "Simulated before welding", text: "Colors show stress, from blue (low) to red (high).", grid: "film", shots: [
        { date: "Mar 17, 2026", img: "kfea-chassis.jpg", video: "kfea-chassis.mp4", text: "Weight on the chassis" },
        { date: "Mar 17, 2026", img: "kfea-front.jpg", video: "kfea-front.mp4", text: "Front suspension" },
        { date: "Mar 17, 2026", img: "kfea-rear.jpg", video: "kfea-rear.mp4", text: "Rear trailing arms" },
        { date: "Mar 17, 2026", img: "kfea-topo.jpg", video: "kfea-topo.mp4", text: "Topology optimization of a rear arm" }
      ] }
    ]  },
  {
    id: "frameboard", name: "GripForge Frameboard", when: "Jul 2026 to now", line: "A climbing hangboard that hooks onto a door",
    cover: "fb-pair.jpg",
    text: [
      "A modular climbing hangboard that mounts on a door with no permanent installation. The holds swap out and the spacing adjusts.",
      "I checked the mount and the door hinges under bodyweight in ANSYS, then load tested the holds. Better toolpaths and a vacuum workholding setup cut machining time by 60%, from 15 to 6 minutes a unit."
    ],
    links: [{ text: "gripforge.us", url: "http://gripforge.us" }],
    main: { img: "fb-door.jpg", text: "A pair on a door" },
    shots: [
      { img: "fb-render.jpg", text: "Early render" },
      { img: "fb-fea.jpg", text: "Stress in the door bracket" },
      { img: "fb-cnc.jpg", video: "fb-cnc.mp4", text: "Cutting a hold on the CNC" },
      { img: "fb-swap.jpg", video: "fb-swap.mp4", text: "Swapping a hold" },
      { img: "fb-hang.jpg", video: "fb-hang.mp4", text: "Pull-ups on a pair" }
    ]
  },
  {
    id: "solar-car", name: "Solar race car", when: "2022 to 2026", line: "2nd in the 2026 Solar Car Challenge, Advanced Division",
    cover: "solar-weld.jpg",
    text: [
      "I was captain and mechanical lead of the Okemos Solar Racing Club, leading a team of 10 to design, build and test a single passenger car on an engineering budget under $15,000.",
      "I designed the A-arm suspension with built-in braking and steering, and a weight-optimized steel frame. I also used SOLIDWORKS CFD to refine the bodywork."
    ],
    figures: [["2nd", "place in the 2026 Advanced Division"], ["600+", "miles driven on solar power alone"], ["35 mph", "average speed, 75% faster than the 2023 car"]],
    links: [{ text: "okemosracing.org", url: "http://okemosracing.org" }],
    main: { img: "solar.jpg", fit: true, text: "Registration drawing" },
    groups: [
      { title: "Frame and suspension", text: "Steel tube, cut and welded in the shop.", shots: [
        { date: "Jun 27, 2025", img: "solar-weld.jpg", text: "Welding the frame" },
        { date: "Dec 28, 2025", img: "solar-frame.jpg", text: "A bare frame" },
        { date: "Feb 23, 2025", img: "solar-corner.jpg", text: "A welded corner" },
        { date: "Mar 2, 2025", img: "solar-susp.jpg", text: "Trying out the A-arms" },
        { img: "solar-motion.jpg", video: "solar-motion.mp4", text: "A-arm suspension moving" },
        { img: "solar-cad.jpg", text: "Frame model with wheels" }
      ] }
    ]
  },
  {
    id: "custom-skis", name: "Custom skis", when: "2023 to 2024", line: "Layered composites around a wood core",
    cover: "ski-shop.jpg",
    text: [
      "I researched, designed and built a pair of skis from scratch, then skied on them.",
      "It taught me how layered composites work: structural epoxies, damping plastics and rubbers, urethane resins, expanding epoxies and composite wood cores."
    ],
    links: [{ text: "Watch the skis on YouTube", url: "https://youtu.be/SKVLrgM6dD4?t=49" }],
    main: { date: "Dec 15, 2024", img: "ski-shop.jpg", text: "Shaping the wood cores" },
    groups: [
      { title: "Core and base", text: "May and June 2024.", shots: [
        { date: "May 24, 2024", img: "ski-core.jpg", text: "Gluing the wood core" },
        { date: "May 25, 2024", img: "ski-edge.jpg", text: "Metal edge on the base" },
        { date: "Jun 1, 2024", img: "ski-parts.jpg", text: "Parts for one ski" }
      ] },
      { title: "Building the molds", text: "The molds bend every layer into the shape of the finished ski.", shots: [
        { date: "Dec 12, 2024", img: "ski-mold.jpg", text: "Smooth face for the mold" },
        { date: "Dec 12, 2024", img: "ski-veneer.jpg", text: "Gluing thin wood layers" },
        { date: "Dec 12, 2024", img: "ski-weights.jpg", text: "Gym weights as a press" }
      ] },
      { title: "Layup and finish", text: "", grid: "tall", shots: [
        { img: "ski-layup.jpg", video: "ski-layup.mp4", text: "The layup, sped up" },
        { date: "Jan 2, 2025", img: "ski-raw.jpg", text: "Fresh out of the molds" },
        { date: "Jan 6, 2025", img: "ski-done.jpg", video: "ski-done.mp4", text: "Red-brown wood top" }
      ] }
    ]
  },
  {
    id: "tower", name: "Science Olympiad tower", when: "", line: "As much load as possible for its own weight", side: true,
    cover: "tower.jpg",
    text: ["A lattice tower glued up from thin wood sticks. The goal is to hold as much load as possible for its own weight, so every stick has to earn its place. I printed a form with the tower's exact profile to build against."],
    main: { img: "tower.jpg", text: "Finished tower" },
    shots: [
      { img: "tower-1806.jpg", text: "One tower on the scale" },
      { img: "tower-2841.jpg", text: "A heavier build" },
      { img: "tower-form.jpg", text: "3D printed building form" }
    ]
  },
  {
    id: "launcher", name: "Air trajectory launcher", when: "", line: "Fires a ball at a target with a dropped weight", side: true,
    cover: "traj-final.jpg",
    text: ["Also for Science Olympiad. A dropped weight pushes air through the barrel and fires a ball at a target. Each version made the aim easier to repeat, ending with a plywood plate drilled at set angles."],
    main: { img: "launch.jpg", video: "launch.mp4", text: "First version firing" },
    shots: [
      { img: "traj-cad.jpg", text: "Printed air chamber in CAD" },
      { img: "traj-second.jpg", text: "Bigger chamber, longer barrel" },
      { img: "traj-final.jpg", text: "Final version with fixed angles" }
    ],
    groups: [
      { title: "Every version", text: "", grid: "tall", shots: [
        { date: "Dec 30, 2025", img: "traj-all.jpg", video: "traj-all.mp4", text: "All of them in a row" },
        { date: "Jan 22, 2025", img: "traj-wood.jpg", text: "CNC cut parts" }
      ] }
    ]
  },
  {
    id: "vehicle", name: "Science Olympiad vehicle", when: "Spring 2024", line: "Launched by string, then rolls to a target",
    cover: "car-gears.jpg",
    text: ["A long, narrow vehicle on four printed wheels, with a wooden launcher that pulls it forward by string. The gears and brackets are 3D printed, and it took a pile of them to get one that worked."],
    main: { date: "Dec 25, 2025", img: "car-gears.jpg", text: "Gears on the axle" },
    grid: "film",
    shots: [
        { date: "May 3, 2024", img: "car-roll.jpg", video: "car-roll.mp4", text: "Rolling across the floor" },
        { date: "May 3, 2024", img: "car-gym.jpg", video: "car-gym.mp4", text: "A run on a gym floor" }
    ],
    groups: [
      { title: "Launcher and parts", text: "", grid: "square", shots: [
        { date: "May 3, 2024", img: "car-start.jpg", video: "car-start.mp4", text: "Leaving the launcher" },
        { date: "Jan 5, 2026", img: "car-prints.jpg", text: "Printed parts that got replaced" }
      ] }
    ]
  },
  {
    id: "chain-reaction", name: "Chain reaction machine", when: "Early 2021", line: "Golf balls, dominoes and a fan, each setting off the next",
    cover: "chain-close.jpg",
    text: ["One of my earliest builds: a machine where each step sets off the next. The steps are numbered and labeled by hand, from the wedge under a golf ball to the fan and the dominoes."],
    grid: "tall",
    shots: [
        { date: "Jan 8, 2021", img: "chain-run.jpg", video: "chain-run.mp4", text: "A full run" },
        { date: "Mar 17, 2021", img: "chain-close.jpg", video: "chain-close.mp4", text: "Up close" }
    ]
  },
  {
    id: "shop-builds", name: "Shop builds", when: "2025", line: "A steel rail, a cutting board and a bowling pin",
    cover: "cutting-board.jpg",
    text: ["Smaller things I made in between, mostly to practice a tool or as a gift."],
    main: { date: "Dec 4, 2025", img: "rail.jpg", text: "Steel rail" },
    grid: "square",
    shots: [
        { date: "Mar 8, 2025", img: "cutting-board.jpg", text: "End grain cutting board" },
        { date: "Dec 17, 2025", img: "pin.jpg", text: "Bowling pin" }
    ]
  }
];

/* The Resume tab shows a picture of the PDF and a button to download the real file.
   When the resume changes, replace both files. */
const RESUME = { file: "David-Ried-Resume.pdf", picture: "resume.png", savedAs: "David Ried Resume.pdf" };
