/* Everything you are likely to change lives in this file.
   Text goes between the quotes. Photos and clips go in the images folder.
   To swap a photo, drop the new file in images/ and change its name here.
   Photos show only their date. "text" on a photo is not shown: it describes
   the photo to screen readers and search engines. */

const SITE = {
  name: "David Ried",
  headline: "A splitboard you can ski downhill.",
  intro: "This is my take on a splitboard. Most splitboards aren't meant for downhill skiing, but this one is. It rides as a snowboard, then comes apart into four parts, and two of them are a pair of downhill skis.",
  // The line and button under the intro
  hire: { text: "I'm actively looking for internships.", button: "Email me", subject: "Internship" },
  email: "rieddav@umich.edu",
  links: [
    { label: "LinkedIn", text: "linkedin.com/in/david", url: "https://www.linkedin.com/in/david-ried-520206353/" }
  ],
  photo: { date: "Oct 2, 2025", img: "me-board.jpg", text: "Me with the board" },
  // Each line in quotes is one paragraph.
  about: [
    "I study Mechanical Engineering at the University of Michigan, class of 2030.",
    "I love to design and build functional parts and products, and am actively looking for internships. If you think you can see me on your team, please reach out and I'd love to chat!"
  ]
};

/* The layup timelapse. "at" is the minute of the real recording when each layer starts. */
const LAYUP = {
  text: "This is the entire layup process for the splitboard. It took around an hour and overall went pretty smoothly. It doesn't show in the video, but there was a small leak in the vacuum bag that I was never able to find, so I resorted to regular clamps. The pressure along the board was slightly uneven, but it still turned out decent.",
  video: "layup.mp4", small: "layup-small.mp4", poster: "layup.jpg",
  layers: [
    { name: "Base", at: 0, img: "layer-base.webp", text: "Black PTEX sheet, coated in resin" },
    { name: "VDS rubber", at: 5.4, img: "layer-rubber.webp", text: "Four strips that dampen vibration" },
    { name: "Fiberglass", at: 8.8, img: "layer-glass.webp", text: "Laid dry, then wet out by hand" },
    { name: "Wood core", at: 15.8, img: "layer-core.webp", text: "Skis and center pieces, already shaped" },
    { name: "Fiberglass", at: 21.4, img: "layer-glass2.webp", text: "Covers the top of the core" },
    { name: "Top sheet", at: 28.1, img: "layer-top.webp", text: "The printed artwork" },
    { name: "Breather", at: 31.8, img: "layer-breather.webp", text: "Lets trapped air out" },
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
    text: "This is the binding your boot clips into. The prototype was 3D printed, and the final version was machined from 6061 aluminum plate. My original idea was for the binding to act as the ski boot too, so you wouldn't need to step into ski bindings. After a lot of thought I opted for a simpler design where you switch to ski boots for ski mode.",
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
    text: "This hardware connects the binding to the board. It crosses both split lines, so it also holds the parts together when the board is in snowboard mode. Several FEA models were run to make sure that the connecting pieces would be able to support the load.",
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
    text: "This is the carbon layup of the highback, the part that supports the back of the snowboard boot. I decided to go with a resin infusion process so I could retain as much strength from the carbon fiber as possible, whilst maintaining a very low weight (just 80 g for that part).",
    steps: [
      { date: "Jun 12, 2025", img: "highback-cad.jpg", text: "Model of the shell and plate" },
      { date: "Oct 19, 2025", img: "mold.jpg", text: "3D printed mold" },
      { date: "Nov 29, 2025", img: "carbon-laid.jpg", text: "Dry carbon on the mold" },
      { date: "Nov 29, 2025", img: "highback-bag.jpg", text: "Under vacuum" }
    ],
    result: { date: "Dec 2, 2025", img: "highback-trim.jpg", text: "The finished shell, trimmed to shape" }
  }
];

const MACHINING = {
  title: "Lots of machining",
  text: "I cut every metal part on a CNC machine from solid plate.",
  // The first clip is the big one.
  clips: [
    { date: "Dec 26, 2025", img: "sim-cam.jpg", video: "sim-cam.mp4", text: "CAM simulation" },
    { date: "Oct 4, 2025", img: "mill-slot.jpg", video: "mill-slot.mp4", text: "Stepping down into a slot" },
    { date: "Dec 14, 2025", img: "mill-pocket.jpg", video: "mill-pocket.mp4", text: "Outlining a small part" },
    { date: "Nov 16, 2025", img: "mill-hole.jpg", video: "mill-hole.mp4", text: "Opening up a round pocket" },
    { date: "Nov 20, 2025", img: "mill-carbon.jpg", video: "mill-carbon.mp4", text: "Chips flying off the baseplate" }
  ]
};

const BINDING = {
  title: "The binding",
  text: "This is the binding in January 2026. Turn the lever and the plate lifts off without tools.",
  shots: [
    { date: "Jan 5, 2026", img: "bind-demo.jpg", video: "bind-demo.mp4", text: "Taking the plate off" },
        { date: "Jan 5, 2026", img: "bind-plate.jpg", text: "Plate locked in place" },
        { date: "Jan 5, 2026", img: "bind-board.jpg", text: "One binding on the finished board" }
  ]
};

/* Finite element analysis only */
const TESTED = {
  title: "Validated with FEA",
  text: "I ran these in Ansys. The first two show stress in the aluminum baseplate, once in snowboard mode and once in ski mode. The other two are the carbon fiber highback: the failure plot, then the fiber direction.",
  shots: [
    { date: "Dec 20, 2025", img: "sim-plate.jpg", video: "sim-plate.mp4", text: "Stress in the baseplate, snowboard mode" },
    { date: "Dec 20, 2025", img: "sim-ski.jpg", video: "sim-ski.mp4", text: "Stress in the baseplate, ski mode" },
    { date: "Jan 3, 2026", img: "sim-stress.jpg", video: "sim-stress.mp4", text: "Composite failure plot of the highback" },
    { date: "Dec 20, 2025", img: "sim-fiber.jpg", video: "sim-fiber.mp4", text: "Fiber direction on the highback" }
  ]
};

/* Parts that broke, didn't fit or got replaced */
const REJECTS = {
  title: "Many, many fails",
  text: "These are a few of the prototypes and mistakes from about seven months of work. I even had to troubleshoot the CNC machine when it broke down.",
  feature: { date: "Sep 21, 2025", img: "me-cnc.jpg", text: "Troubleshooting an air leak in the CNC machine" },
  shots: [
    { date: "Jan 5, 2026", img: "fail-prints.jpg", text: "A table of printed prototypes" },
        { date: "Dec 30, 2025", img: "metal-parts.jpg", text: "Every aluminum part so far" },
        { date: "Dec 30, 2025", img: "fail-plate.jpg", text: "A cut that went wrong" },
        { date: "Jan 5, 2026", img: "fail-molds.jpg", text: "Three molds that failed" }
  ]
};

const PROGRESS = {
  title: "Work in progress",
  text: "",
  shots: [
    { date: "Dec 13, 2025", img: "wip-mold.jpg", text: "Printing a new mold" },
    { date: "Dec 16, 2025", img: "wip-carbon.jpg", text: "Cutting links from a carbon panel" },
    { date: "Dec 20, 2025", img: "wip-plate.jpg", text: "Another plate, partway through" }
  ]
};

/* Everything on the Other projects tab. Each one gets a tile there and its own page.
   "cover" is the tile picture, "main" the big one on the page, "shots" the row below it.
   "at" picks which part of a cropped clip shows. "grid" can be "film" for wide clips, "tall" or "square". "groups" adds more rows, each with its own heading; a group can hold several "rows".
   To add a project, copy one block, give it a new id, and change the text. */
const PROJECTS = [
  {
    id: "gokart", name: "110 HP electric go-kart", when: "Mar 2026 to now", line: "I designed and simulated every mechanical part",
    cover: "kart.jpg",
    text: [
      "All mechanical components were designed and simulated by myself. This includes the frame, suspension (front and rear), front bumper, seat, and rear wing.",
      "I ran FEA on the chassis and on the suspension and steering parts, then used topology optimization on the rear trailing arm. After running CFD in ANSYS Fluent I redesigned the body. The new one has a higher downforce-to-drag ratio."
    ],
    links: [{ text: "@projectgokart70 on Instagram", url: "https://www.instagram.com/projectgokart70/" }, { text: "Sponsor the go-kart", url: "#sponsor" }],
    sponsor: {
      title: "Looking for sponsors",
      text: "I'm looking for sponsors for the go-kart. If you or your company would be willing to support it, please email me.",
      button: "Email me about sponsoring", subject: "Go-kart sponsorship"
    },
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
      { title: "Simulated before welding", text: "", grid: "film", shots: [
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
      "This climbing hangboard mounts on a door with no permanent installation. You can swap the holds and change the spacing between them.",
      "I used ANSYS to check the mount and the door hinges under bodyweight, then load tested the holds."
    ],
    links: [{ text: "gripforge.us", url: "http://gripforge.us" }],
    main: { img: "fb-door.jpg", text: "A pair on a door" },
    shots: [
      { img: "fb-render.jpg", text: "Early render" },
      { img: "fb-cnc.jpg", video: "fb-cnc.mp4", text: "Cutting a hold on the CNC" },
      { img: "fb-swap.jpg", video: "fb-swap.mp4", text: "Swapping a hold" },
      { img: "fb-hang.jpg", video: "fb-hang.mp4", text: "Pull-ups on a pair" }
    ],
    groups: [
      { title: "FEA of the door hinge and pull-up bar mount", shots: [
        { date: "Oct 27, 2026", img: "fb-hinge.jpg", video: "fb-hinge.mp4", text: "Stress in the door hinge as the load goes on" },
        { date: "Oct 14, 2026", img: "fb-pullup.jpg", text: "Stress in the pull-up bar mount" }
      ] }
    ]
  },
  {
    id: "solar-car", name: "Solar race car", when: "2022 to 2026", line: "2nd in the 2026 Solar Car Challenge, Advanced Division",
    cover: "solar-weld.jpg",
    text: [
      "I was captain and mechanical lead of the Okemos Solar Racing Club. I led a team of 10 that designed and built a single passenger car. The engineering budget was under $15,000.",
      "I designed the A-arm suspension, which has the brakes and steering built in. I also designed the steel frame and optimized it for weight. For the body, I used SOLIDWORKS CFD."
    ],
    figures: [["2nd", "place in the 2026 Advanced Division"], ["600+", "miles driven on solar power alone"], ["35 mph", "average speed, 75% faster than the 2023 car"]],
    links: [{ text: "okemosracing.org", url: "http://okemosracing.org" }],
    main: { img: "solar.jpg", fit: true, text: "Registration drawing" },
    groups: [
      { title: "Frame and suspension", text: "We cut and welded the frame from steel tube in the shop.", shots: [
        { date: "Jun 27, 2025", img: "solar-weld.jpg", text: "Welding the frame" },
        { date: "Dec 28, 2025", img: "solar-frame.jpg", text: "A bare frame" },
        { date: "Feb 23, 2025", img: "solar-corner.jpg", text: "A welded corner" },
        { date: "Mar 2, 2025", img: "solar-susp.jpg", text: "Trying out the A-arms" },
        { img: "solar-front.jpg", video: "solar-front.mp4", text: "Final front suspension, turning around" },
        { img: "solar-cad.jpg", text: "Frame model with wheels" }
      ] }
    ]
  },
  {
    id: "custom-skis", name: "Custom skis", when: "2023 to 2024", line: "Layered composites around a wood core",
    cover: "ski-shop.jpg",
    text: [
      "I designed and built a pair of skis from scratch, then skied on them.",
      "This project taught me how layered composites work. I learned to use structural epoxies and urethane resins around a wood core, and how plastic and rubber layers dampen vibration."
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
    id: "science-olympiad", name: "Science Olympiad", when: "", line: "Tower, air trajectory, scrambler and Mission Possible",
    cover: "tower.jpg",
    text: ["I built these for four Science Olympiad events."],
    jump: true,
    groups: [
      { id: "tower", title: "Tower", text: "I glued this lattice tower up from thin wood sticks. The goal is to hold as much load as possible for its own weight. I 3D printed a form with the tower's exact profile to build against.", shots: [
        { img: "tower.jpg", text: "Finished tower" },
        { img: "tower-1806.jpg", text: "One tower on the scale" },
        { img: "tower-2841.jpg", text: "A heavier build" },
        { img: "tower-form.jpg", text: "3D printed building form" }
      ] },
      { id: "launcher", title: "Air trajectory", text: "A dropped weight pushes air through the barrel and fires a ball at a target. I built several versions to make the aim easier to repeat. The last one has a plywood plate drilled at set angles.", shots: [
        { img: "launch.jpg", video: "launch.mp4", text: "First version firing" },
        { img: "traj-cad.jpg", text: "Printed air chamber in CAD" },
        { img: "traj-second.jpg", text: "Bigger chamber, longer barrel" },
        { img: "traj-final.jpg", text: "Final version with fixed angles" },
        { date: "Jan 22, 2025", img: "traj-wood.jpg", text: "CNC cut parts" },
        { date: "Dec 30, 2025", img: "traj-all.jpg", video: "traj-all.mp4", text: "All of them in a row" }
      ] },
      { id: "vehicle", title: "Scrambler vehicle", text: "This vehicle is long and narrow, with four 3D printed wheels. A wooden launcher pulls it forward by string. I printed the gears and brackets too, and went through a lot of them before they worked.", rows: [
        { grid: "film", shots: [
          { date: "May 3, 2024", img: "car-roll.jpg", video: "car-roll.mp4", text: "Rolling across the floor" },
          { date: "May 3, 2024", img: "car-gym.jpg", video: "car-gym.mp4", text: "A run on a gym floor" }
        ] },
        { shots: [
          { date: "May 3, 2024", img: "car-start.jpg", video: "car-start.mp4", text: "Leaving the launcher" },
          { date: "Dec 25, 2025", img: "car-gears.jpg", text: "Gears on the axle" },
          { date: "Jan 5, 2026", img: "car-prints.jpg", text: "Printed parts that got replaced" }
        ] }
      ] },
      { id: "chain-reaction", title: "Mission Possible", text: "Each step in this machine sets off the next one. I numbered and labeled the steps by hand. One is a wedge under a golf ball, and later ones use a fan and dominoes.", grid: "tall", shots: [
        { date: "Jan 8, 2021", img: "chain-run.jpg", video: "chain-run.mp4", text: "A full run" },
        { date: "Mar 17, 2021", img: "chain-close.jpg", video: "chain-close.mp4", text: "Up close" }
      ] }
    ]
  },
  {
    id: "miscellaneous", name: "Miscellaneous", when: "2025", line: "A steel rail, a cutting board and a bowling pin",
    cover: "cutting-board.jpg",
    text: ["I made these between bigger projects, mostly to practice with a tool or as a gift."],
    main: { date: "Dec 4, 2025", img: "rail.jpg", text: "Steel rail" },
    grid: "square",
    shots: [
      { date: "Mar 8, 2025", img: "cutting-board.jpg", text: "End grain cutting board" },
      { date: "Dec 17, 2025", img: "pin.jpg", text: "Bowling pin" }
    ]
  }
];

/* Resume at the top of the page downloads this PDF. */
const RESUME = { file: "David-Ried-Resume.pdf", savedAs: "David Ried Resume.pdf" };
