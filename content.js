/* Everything you are likely to change lives in this file.
   Text goes between the quotes. Photos and clips go in the images folder.
   To swap a photo, drop the new file in images/ and change its name here.
   "text" is the caption under a photo. "about" is the longer description
   people read when they open it full screen. */

const SITE = {
  name: "David Ried",
  headline: "A splitboard you can ski downhill.",
  intro: "This is my take on a splitboard. Most splitboards aren't meant for downhill skiing, but this one is. It rides as a snowboard, then comes apart into four parts, and two of them are a pair of downhill skis. The drawing comes from my CAD model.",
  email: "rieddav@umich.edu",
  links: [
    { label: "LinkedIn", text: "linkedin.com/in/david", url: "https://www.linkedin.com/in/david-ried-520206353/" }
  ],
  photo: { date: "Oct 2, 2025", img: "me-board.jpg", text: "Me with the board", about: "The splitboard two days after the layup, back when it was still one piece." },
  // Each line in quotes is one paragraph.
  about: [
    "I study Mechanical Engineering at the University of Michigan, class of 2030, and I'm on the solar car team there.",
    "I would rather make a part than order one. Most of my projects start as a CAD model, go through a few printed versions, and end up in aluminum, wood or carbon fiber."
  ]
};

/* The layup timelapse. "at" is the minute of the real recording when each layer starts. */
const LAYUP = {
  title: "54 minutes, seven layers",
  text: "The whole layup, filmed from above on September 30, 2025 and sped up about 100 times. Resin starts to set once it's mixed, so every layer had to be cut and ready before the first one went down.",
  video: "layup.mp4", small: "layup-small.mp4", poster: "layup.jpg",
  layers: [
    { name: "Base", at: 0, img: "layer-base.webp", text: "Black base sheet, coated in resin" },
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
    text: "The core is strips of wood glued side by side. It went between a black base and a printed top sheet with fiberglass, cured under vacuum, then got trimmed. A CNC router cut the lines that turn one board into four parts.",
    steps: [
      { date: "Jul 19, 2025", img: "core.jpg", text: "Gluing up the wood core",
        about: "Light and dark strips glued edge to edge into one wide panel. The strips run the length of the board, and the uneven ends get cut off when the outline is shaped." },
      { date: "Jul 27, 2025", img: "core-cnc.jpg", video: "core-cnc.mp4", text: "Core outline cut on the CNC router",
          about: "The glued panel on the router with the skis and center pieces cut into it. The wavy edges are pockets that give the rubber strips more to grip." },
      { date: "Aug 4, 2025", img: "core-rails.jpg", text: "Black edging set into the core",
          about: "The wavy channels filled in black. They follow the outline of the board and both split lines, so the wood stays sealed after the board is cut apart." },
      { date: "Sep 30, 2025", img: "base.jpg", text: "Preparing for the layup",
        about: "The black base sits in a shallow metal tray. The shaped core, folded fiberglass and rubber strips wait beside it, so nothing has to be cut once the resin is mixed." },
      { date: "Sep 30, 2025", img: "vacuum.jpg", text: "Curing under vacuum",
        about: "The finished stack sealed in a purple vacuum bag. The pump pulls the air out, and outside air pressure clamps every layer together while the resin hardens." },
      { date: "Oct 1, 2025", img: "flash.jpg", text: "Out of the bag, before trimming",
        about: "One day later, the board is a single solid piece. The ragged white fringe around the edge is extra fiberglass and resin that still has to be trimmed off." }
    ],
    result: { date: "Dec 7, 2025", img: "router.jpg", text: "Cutting the board apart on the CNC router",
      about: "The finished board clamped to the router table. The two long lines down the middle are the cuts that free the two skis from the center." }
  },
  {
    id: "baseplate", name: "Baseplate",
    text: "The plate your boot stands on. It began as a 3D printed truss, was redesigned with an adjustable toe and a center latch, and was then cut from aluminum. Topology optimization decided where the metal goes. The latest version fills its pockets with carbon fiber.",
    steps: [
      { date: "Jun 12, 2025", img: "plate-print.jpg", text: "First idea, 3D printed",
        about: "An open truss, printed to check size and shape. Material is left only along the paths that carry load, and the rest is open to save weight." },
      { date: "Jul 7, 2025", img: "plate-print2.jpg", text: "Redesign with a sliding toe",
        about: "The second layout, printed in two colors. The black toe piece slides along rows of holes to fit different boots, and a small lever sits in the center." },
      { date: "Oct 9, 2025", img: "mill-window.jpg", video: "mill-window.mp4", text: "Cutting out a window",
        about: "The end mill runs around the inside of an opening in the plate. Removing the middle takes out weight and leaves a stiff frame around it." },
      { date: "Nov 8, 2025", img: "plate-one.jpg", text: "The same design in aluminum",
        about: "The printed layout, now cut from aluminum. The curved lines across the face are marks left by the cutter as it leveled the surface." }
    ],
    result: { date: "Nov 24, 2025", img: "plate-carbon.jpg", text: "Next version, with carbon fiber behind the pockets",
      about: "A simpler outline with carbon fiber showing through the pockets. The aluminum frame holds the screws, and the carbon closes the openings with very little added weight." }
  },
  {
    id: "interface", name: "Interface",
    text: "The hardware between binding and board. It bridges both split lines, so it holds the parts together when the board is a snowboard. I ran a stress analysis on the bridge before cutting metal.",
    steps: [
      { date: "Jun 22, 2025", img: "slot-plate.jpg", text: "Slotted mounting plate",
        about: "A small plate with three countersunk slots. Slots let the screws slide before they're tightened, so the position can be adjusted." },
      { date: "Jun 28, 2025", img: "bracket-cad.jpg", text: "Bridge across the split lines",
        about: "The bridge in CAD. The two long lines are the cuts in the board, and the bracket reaches over both of them to tie the skis to the center section." },
      { date: "Jul 16, 2025", img: "bracket-fea.jpg", text: "Stress analysis of the bridge",
        about: "A simulated load on the bridge in Ansys. Blue areas carry little stress, and yellow to red shows where it concentrates, near the two points where the bridge narrows." },
      { date: "Oct 12, 2025", img: "small-parts.jpg", text: "First small parts in aluminum",
        about: "A batch of small parts nested on one plate, still on the CNC table and surrounded by chips. Cutting them together saves material and setup time." }
    ],
    result: { date: "Dec 14, 2025", img: "hardware-cut.jpg", text: "A full set of small parts, cut from one plate",
      about: "Round mounting plates, links and brackets, all cut in one setup. The green is tape on the underside, showing through where the cutter went all the way down." }
  },
  {
    id: "highback", name: "Highback",
    text: "The carbon fiber shell that supports the back of the boot. I printed a mold, practiced on flat panels and a phone case, then laid carbon over the mold and pulled resin through it under vacuum. A composites analysis checked the layup.",
    steps: [
      { date: "Jun 12, 2025", img: "highback-cad.jpg", text: "Model of the shell and plate",
        about: "An early model of the highback standing on the first baseplate, used to work out how the two parts meet at the heel." },
      { date: "Oct 19, 2025", img: "mold.jpg", text: "3D printed mold",
        about: "The shape the carbon gets formed over, printed in orange plastic. Any bump on the mold ends up in the finished part, so the surface matters." },
      { date: "Nov 29, 2025", img: "carbon-laid.jpg", text: "Dry carbon on the mold",
        about: "Woven carbon fiber draped over the mold with no resin yet. Working dry gives time to smooth out wrinkles and line up the weave." },
      { date: "Nov 29, 2025", img: "highback-bag.jpg", text: "Under vacuum",
        about: "The mold and carbon sealed in a bag. Vacuum pulls resin through the fibers, and the green mesh on top helps it spread evenly." }
    ],
    result: { date: "Nov 30, 2025", img: "highback.jpg", text: "The shell, fresh off the mold",
      about: "The cured shell after it came off the mold. It's thin enough to hold in one hand, and the curve gives it most of its stiffness. The edges still need trimming." }
  }
];

const MACHINING = {
  title: "Cutting the aluminum",
  text: "Every metal part came off a CNC machine, from a solid plate.",
  feature: { date: "Sep 21, 2025", img: "me-cnc.jpg", text: "Troubleshooting an air leak in the CNC machine",
    about: "The machine is opened up so I could trace an air leak. The fittings, hex keys and wrenches from the job are spread out on the table." },
  clips: [
    { date: "Oct 4, 2025", img: "mill-slot.jpg", video: "mill-slot.mp4", text: "Stepping down into a slot",
      about: "A close view of the end mill inside a slot. It cuts a little deeper on each pass, which leaves the smooth step you can see around the hole." },
    { date: "Dec 14, 2025", img: "mill-pocket.jpg", video: "mill-pocket.mp4", text: "Outlining a small part",
      about: "The cutter follows the outline of a part again and again, a bit deeper each time, until it's free from the plate." },
    { date: "Nov 16, 2025", img: "mill-hole.jpg", video: "mill-hole.mp4", text: "Opening up a round pocket",
      about: "The tool spirals outward to make a round pocket wider than itself. Chips pile up quickly at this stage." },
    { date: "Nov 20, 2025", img: "mill-carbon.jpg", video: "mill-carbon.mp4", text: "Chips flying off the baseplate",
      about: "Pocketing the newer baseplate. The openings being cut here are the ones that later show carbon fiber." }
  ]
};

const BINDING = {
  title: "The binding on the board",
  text: "January 2026: the aluminum plate, latch and mounts working together. Turn the lever and the plate lifts off without tools.",
  shots: [
    { date: "Jan 5, 2026", img: "bind-demo.jpg", video: "bind-demo.mp4", text: "Taking the plate off",
          about: "A turn of the small lever frees the plate. It slides and lifts off, leaving only two small mounts on the board." },
        { date: "Jan 5, 2026", img: "bind-plate.jpg", text: "Plate locked in place",
          about: "The finished plate from above. Two aluminum layers sandwich the latch, and the black lever in the middle works it. The thin line running past it on the board is one of the split lines." },
        { date: "Jan 5, 2026", img: "bind-board.jpg", text: "One binding on the finished board",
          about: "The board standing up with one plate mounted. The rows of small holes are the other mounting points." }
  ]
};

/* Simulations and CAD recordings */
const TESTED = {
  title: "Checked in software",
  text: "Stress, bending and assembly in CAD, and every toolpath played back before the real cut.",
  shots: [
    { date: "Dec 20, 2025", img: "sim-plate.jpg", video: "sim-plate.mp4", text: "Stress in the baseplate",
          about: "A load applied to the baseplate in Ansys. Dark blue carries little, and green to yellow shows the thin arms around the latch doing most of the work." },
        { date: "Jan 3, 2026", img: "sim-highback.jpg", video: "sim-highback.mp4", text: "How far the highback bends",
          about: "The carbon highback pushed from behind in Ansys. The top edge moves the most, about 10 mm at peak load, while the heel stays put." },
        { date: "Dec 30, 2025", img: "sim-exploded.jpg", video: "sim-exploded.mp4", text: "How the plate goes together",
          about: "The CAD assembly closing up: a top plate, a bottom plate, and the latch linkage caught between them." },
        { date: "Dec 26, 2025", img: "sim-toolpath.jpg", video: "sim-toolpath.mp4", text: "CAM simulation",
          about: "The CNC program played back in Fusion 360, ten times faster than the recording. Running it on screen catches a bad move before it ruins a plate." }
  ]
};

/* Parts that broke, didn't fit or got replaced */
const REJECTS = {
  title: "What it took to get there",
  text: "Prototypes, spares and mistakes from about seven months of work.",
  shots: [
    { date: "Jan 5, 2026", img: "fail-prints.jpg", text: "A table of printed prototypes",
          about: "Toe pieces, plates, levers and highback parts, all 3D printed to check fit before anything was cut from metal." },
        { date: "Dec 30, 2025", img: "metal-parts.jpg", text: "Every aluminum part so far",
          about: "Full plates down the right, small links and brackets in the middle, and carbon inserts on the red sheet. The damaged pieces are in the bottom left." },
        { date: "Dec 30, 2025", img: "fail-plate.jpg", text: "A cut that went wrong",
          about: "The tool tore a ragged path through this plate. The even curved marks on the left show what the surface should have looked like." },
        { date: "Jan 5, 2026", img: "fail-molds.jpg", text: "Three molds that failed",
          about: "Early molds for the highback. The surfaces cracked and crumbled, which led to the 3D printed molds used later." }
  ]
};

const PROGRESS = {
  title: "Work in progress",
  text: "Where the splitboard bindings stood in December 2025: a new mold, carbon links and another plate.",
  shots: [
    { date: "Dec 13, 2025", img: "wip-mold.jpg", text: "Printing a new mold",
      about: "A new mold nearly done on the 3D printer, ready for the next round of carbon fiber parts." },
    { date: "Dec 16, 2025", img: "wip-carbon.jpg", text: "Cutting links from a carbon panel",
      about: "A flat carbon fiber panel with two parts cut out of it on the CNC. The yellow outline is tape showing through where the cutter passed." },
    { date: "Dec 20, 2025", img: "wip-plate.jpg", text: "Another plate, partway through",
      about: "A new aluminum part before its final cuts. The rings are the path the tool took while clearing material." }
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
    main: { date: "Jun 3, 2026", img: "kart-frame.jpg", video: "kart-frame.mp4", at: "50% 12%", text: "The welded chassis",
          about: "The real frame, out in the sun. The long rails run forward to the front axle, and the cage at the back holds the driver, motor and battery." },
    grid: "film",
    shots: [
      { date: "Jun 2, 2026", img: "kart-body.jpg", video: "kart-body.mp4", text: "Latest body",
          about: "The full model turned around in SOLIDWORKS, with a wide nose over the front bumper and a wing behind the driver." },
      { img: "kart.jpg", text: "Side view of the full model",
        about: "A render of the whole kart with a driver in place. The driver lies back low behind the carbon nose, with the rear wing just behind the headrest." },
      { date: "Apr 5, 2026", img: "kart-tig.jpg", video: "kart-tig.mp4", at: "50% 82%", text: "TIG welding on the bench",
          about: "Welding a piece of steel tube. The bright spot is the arc, and the filler rod is fed in by hand." },
      { img: "kart-wing.jpg", text: "Laying out the rear wing",
        about: "One version of the rear wing, checked against the driver's head and shoulders. The center of the wing sits at a steeper angle than the tips." }
    ]
,
    groups: [
      { title: "Simulated before welding", text: "Colors show stress, from blue (low) to red (high).", grid: "film", shots: [
        { date: "Mar 17, 2026", img: "kfea-chassis.jpg", video: "kfea-chassis.mp4", text: "Weight on the chassis",
          about: "The weight of the parts and driver pressing on the frame. The load runs mostly through the rails beside the seat." },
        { date: "Mar 17, 2026", img: "kfea-front.jpg", video: "kfea-front.mp4", text: "Front suspension",
          about: "One front corner under load. The upright, which holds the wheel, takes the most stress." },
        { date: "Mar 17, 2026", img: "kfea-rear.jpg", video: "kfea-rear.mp4", text: "Rear trailing arms",
          about: "Both rear arms and the axle, checked again after the arms were trimmed down by topology optimization." },
        { date: "Mar 17, 2026", img: "kfea-topo.jpg", video: "kfea-topo.mp4", text: "Topology optimization of a rear arm",
          about: "The software takes away metal that carries little load. What stays is an open frame, close to the arm used in the final model." }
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
    main: { img: "fb-door.jpg", text: "A pair on a door",
      about: "Two Frameboards hooked over the top of a door. A thin steel bracket carries the load, so nothing gets screwed into the door." },
    shots: [
      { img: "fb-render.jpg", text: "Early render", about: "The first design, rendered in Blender on a door to check how it would look before cutting any wood." },
      { img: "fb-fea.jpg", text: "Stress in the door bracket", about: "Two bracket designs compared in ANSYS. The load concentrates along the bend, and the version on the right shows a higher peak around its cutouts." },
      { img: "fb-cnc.jpg", video: "fb-cnc.mp4", text: "Cutting a hold on the CNC", about: "A hold being cut to shape on the CNC router." },
      { img: "fb-swap.jpg", video: "fb-swap.mp4", text: "Swapping a hold", about: "The hold lifts off two pegs and a different one drops in, with no tools." },
      { img: "fb-hang.jpg", video: "fb-hang.mp4", text: "Pull-ups on a pair", about: "The real test: full bodyweight on two boards hooked over a door." }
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
    main: { img: "solar.jpg", fit: true, text: "Registration drawing",
      about: "The mechanical drawing of the car, in inches. Red is the crush zone, purple is the safety cell around the driver, and brown is the solar array and its frame. The car is about 16 feet long, with a hub motor in the single rear wheel." },
    groups: [
      { title: "Frame and suspension", text: "Steel tube, cut and welded in the shop.", shots: [
        { date: "Jun 27, 2025", img: "solar-weld.jpg", text: "Welding the frame",
          about: "Sparks and blue light from the arc as two frame tubes are joined." },
        { date: "Dec 28, 2025", img: "solar-frame.jpg", text: "A bare frame",
          about: "The welded steel frame on the shop floor before anything is mounted. The diagonal tubes stop it from twisting." },
        { date: "Feb 23, 2025", img: "solar-corner.jpg", text: "A welded corner",
          about: "Three square tubes meet here. The welds are ground flat on the outside faces." },
        { date: "Mar 2, 2025", img: "solar-susp.jpg", text: "Trying out the A-arms",
          about: "Two A-arms and a shock clamped in a vise, with a block of wood standing in for the part that holds the wheel." },
        { img: "solar-motion.jpg", video: "solar-motion.mp4", text: "A-arm suspension moving",
          about: "An early CAD model of the suspension. The two arms swing together, so the wheel moves up and down while staying nearly upright." },
        { img: "solar-cad.jpg", text: "Frame model with wheels",
          about: "The frame in SOLIDWORKS with the three wheels in place. The thin lines around it are the crush zone, which folds first in a crash." }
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
    main: { date: "Dec 15, 2024", img: "ski-shop.jpg", text: "Shaping the wood cores",
          about: "Working the end of a clamped wood core by hand. The black strip lying across the bench is the ski's base, with its toothed steel edge already on." },
    groups: [
      { title: "Core and base", text: "May and June 2024.", shots: [
        { date: "May 24, 2024", img: "ski-core.jpg", text: "Gluing the wood core",
          about: "Strips of light and dark wood clamped together along the whole length of the ski while the glue dries." },
        { date: "May 25, 2024", img: "ski-edge.jpg", text: "Metal edge on the base",
          about: "A toothed steel edge follows the curve of the black base. Resin fills the gaps between the teeth and locks it in." },
        { date: "Jun 1, 2024", img: "ski-parts.jpg", text: "Parts for one ski",
          about: "From top to bottom: base with its edges, wood core, and the two halves of the foam mold." }
      ] },
      { title: "Building the molds", text: "The molds bend every layer into the shape of the finished ski.", shots: [
        { date: "Dec 12, 2024", img: "ski-mold.jpg", text: "Smooth face for the mold",
          about: "Pressing a sheet of aluminum onto the foam. It gives the ski a smooth surface to form against." },
        { date: "Dec 12, 2024", img: "ski-veneer.jpg", text: "Gluing thin wood layers",
          about: "Spreading glue between long strips of veneer. Stacked and glued, they hold the curve they dry in." },
        { date: "Dec 12, 2024", img: "ski-weights.jpg", text: "Gym weights as a press",
          about: "Weight plates and bags of sand push the glued layers into the curve of the mold." }
      ] },
      { title: "Layup and finish", text: "", grid: "tall", shots: [
        { img: "ski-layup.jpg", video: "ski-layup.mp4", text: "The layup, sped up",
          about: "Filmed from above. Base, glass, core and top layers go into the mold wet with resin, then a second mold is clamped on top." },
        { date: "Jan 2, 2025", img: "ski-raw.jpg", text: "Fresh out of the molds",
          about: "A ski on the table with its glass edges untrimmed, next to the foam molds it was pressed in." },
        { date: "Jan 6, 2025", img: "ski-done.jpg", video: "ski-done.mp4", text: "Red-brown wood top",
          about: "The top of a trimmed ski, from tip to tail. The grain is real wood under a clear coat of resin." }
      ] }
    ]
  },
  {
    id: "tower", name: "Science Olympiad tower", when: "", line: "As much load as possible for its own weight", side: true,
    cover: "tower.jpg",
    text: ["A lattice tower glued up from thin wood sticks. The goal is to hold as much load as possible for its own weight, so every stick has to earn its place. I printed a form with the tower's exact profile to build against."],
    main: { img: "tower.jpg", text: "Finished tower",
      about: "Four curved legs tied together with rows of diagonal braces. The braces keep the thin legs from bending outward under load." },
    shots: [
      { value: "1.806 g", img: "tower-1806.jpg", text: "One tower on the scale", about: "The lighter of the two towers shown here, at 1.806 grams. That is less than a US penny." },
      { value: "2.841 g", img: "tower-2841.jpg", text: "A heavier build", about: "This one came in at 2.841 grams, about a gram more. Extra weight only pays off if the tower holds enough extra load." },
      { img: "tower-form.jpg", text: "3D printed building form", about: "A solid printed core in the shape of the tower. Sticks are placed against its faces while the glue dries, so every tower comes out the same and stands straight." }
    ]
  },
  {
    id: "launcher", name: "Air trajectory launcher", when: "", line: "Fires a ball at a target with a dropped weight", side: true,
    cover: "traj-final.jpg",
    text: ["Also for Science Olympiad. A dropped weight pushes air through the barrel and fires a ball at a target. Each version made the aim easier to repeat, ending with a plywood plate drilled at set angles."],
    main: { img: "launch.jpg", video: "launch.mp4", text: "First version firing",
      about: "The first working launcher. A weight drops down the wide tube, and the air it pushes out sends the ball up the angled barrel." },
    shots: [
      { img: "traj-cad.jpg", text: "Printed air chamber in CAD", about: "The part that joins the wide drop tube to the barrel, modeled as one piece so there are fewer joints for air to leak through." },
      { img: "traj-second.jpg", text: "Bigger chamber, longer barrel", about: "The second version has a wider tube, a longer barrel and an adjustable mount, so the angle can change between shots." },
      { img: "traj-final.jpg", text: "Final version with fixed angles", about: "The barrel locks into holes drilled in a curved plywood plate. Handwritten labels mark the holes, so a setting can be found again quickly." }
    ],
    groups: [
      { title: "Every version", text: "", grid: "tall", shots: [
        { date: "Dec 30, 2025", img: "traj-all.jpg", video: "traj-all.mp4", text: "All of them in a row",
          about: "A walk along the launchers, from the first white tube to the teal ones with adjustable mounts." },
        { date: "Jan 22, 2025", img: "traj-wood.jpg", text: "CNC cut parts",
          about: "A plywood mount with the barrel set at an angle, next to more wood parts cut on the CNC router." }
      ] }
    ]
  },
  {
    id: "vehicle", name: "Science Olympiad vehicle", when: "Spring 2024", line: "Launched by string, then rolls to a target",
    cover: "car-gears.jpg",
    text: ["A long, narrow vehicle on four printed wheels, with a wooden launcher that pulls it forward by string. The gears and brackets are 3D printed, and it took a pile of them to get one that worked."],
    main: { date: "Dec 25, 2025", img: "car-gears.jpg", text: "Gears on the axle",
          about: "One end of the vehicle up close. A pair of printed gears links the axle to a threaded rod beside it, and the red pointer is for aiming." },
    grid: "film",
    shots: [
        { date: "May 3, 2024", img: "car-roll.jpg", video: "car-roll.mp4", text: "Rolling across the floor",
          about: "A test run in the basement. The strips of tape on the floor mark distances." },
        { date: "May 3, 2024", img: "car-gym.jpg", video: "car-gym.mp4", text: "A run on a gym floor",
          about: "The same evening, on a smooth court with room for a full run." }
    ],
    groups: [
      { title: "Launcher and parts", text: "", grid: "square", shots: [
        { date: "May 3, 2024", img: "car-start.jpg", video: "car-start.mp4", text: "Leaving the launcher",
          about: "The string pulls the vehicle out of the wooden frame and lets go." },
        { date: "Jan 5, 2026", img: "car-prints.jpg", text: "Printed parts that got replaced",
          about: "Wheels, gears, pulleys and tower forms from several Science Olympiad builds, laid out on the floor." }
      ] }
    ]
  },
  {
    id: "chain-reaction", name: "Chain reaction machine", when: "Early 2021", line: "Golf balls, dominoes and a fan, each setting off the next",
    cover: "chain-close.jpg",
    text: ["One of my earliest builds: a machine where each step sets off the next. The steps are numbered and labeled by hand, from the wedge under a golf ball to the fan and the dominoes."],
    grid: "tall",
    shots: [
        { date: "Jan 8, 2021", img: "chain-run.jpg", video: "chain-run.mp4", text: "A full run",
          about: "The whole machine from the side, at twice normal speed." },
        { date: "Mar 17, 2021", img: "chain-close.jpg", video: "chain-close.mp4", text: "Up close",
          about: "A golf ball drops past the fan and the dominoes. The handwritten signs number each step." }
    ]
  },
  {
    id: "shop-builds", name: "Shop builds", when: "2025", line: "A steel rail, a cutting board and a bowling pin",
    cover: "cutting-board.jpg",
    text: ["Smaller things I made in between, mostly to practice a tool or as a gift."],
    main: { date: "Dec 4, 2025", img: "rail.jpg", text: "Steel rail",
          about: "A long rail welded from square steel tube, on two braced legs." },
    grid: "square",
    shots: [
        { date: "Mar 8, 2025", img: "cutting-board.jpg", text: "End grain cutting board",
          about: "Small blocks glued with the end grain facing up, with a groove around the edge to catch juice." },
        { date: "Dec 17, 2025", img: "pin.jpg", text: "Bowling pin",
          about: "A small wooden pin with a name carved into it, made as a gift." }
    ]
  }
];

/* The Resume tab shows a picture of the PDF and a button to download the real file.
   When the resume changes, replace both files. */
const RESUME = { file: "David-Ried-Resume.pdf", picture: "resume.png", savedAs: "David Ried Resume.pdf" };
