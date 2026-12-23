import { useEffect, useState } from "react";
import InventoryList from "./Components/inventoryList";
import ItemDescription from "./Components/itemDescriptions";
import type { Item } from "./Components/inventoryList";

const Menus: Record<string, Item[]> = {
    General: [
      {
        itemName: "About Me",
        attribuites: { NAME: "JACK", YR: "JUNIOR", WHERE: "U.C. Berkeley" },
        description:
          "I'm a third-year Chemical Biology and Data Science double major (3.96 GPA) at the University of California, Berkeley. I am interested in many things, but in particular computational biology, neuroscience, machine learning, and statistics. Outside of academics, I love basketball, fashion, thrifting, sewing, poetry, and video games. Feel free to contact me at my email: johnbruvold@berkeley.edu.",
        image: "suit.png",
      },
      {
        itemName: "Awards",
        attribuites: {},
        description:
          "Dean's Honors' List College of Chemistry Fall 2024 (Top 10% of students within the College). SEED Honors Program, Top 1% of STEM Applicants to Berkeley.",
        image: "awards.png",
      },
      {
        itemName: "LinkedIn",
        attribuites: { LNK: "https://www.linkedin.com/in/jack-bruvold/" },
        description: "Here's my LinkedIn",
        image: "LinkedIn.png",
        imageStyle: "silhouette",
      },
      {
        itemName: "GitHub",
        attribuites: { LNK: "https://github.com/johnbruvold" },
        description: "Here's my GitHub account",
        image: "image.webp",
        imageStyle: "silhouette",
      },
    ],
    Experience: [
      {
        itemName: "Data 8 Course Staff",
        attribuites: {
          START: "08/26",
          END: "N/A",
          POS: "COURSE STAFF",
          LOC: "BERKELEY,CA",
        },
        description:
          "Tutoring students in Data 8 with 1 on 1 help for a small group, grading coursework, and answering questions in class sessions of 40+ students. Strengthening student understanding of Python, visualization, probability, and inference; 87% of my students reported increased confidence in the material.",
        image: "Comprehension_Perk.png",
      },
      {
        itemName: "Design Therapeutics",
        attribuites: {
          START: "06/26",
          END: "08/26",
          POS: "RESEARCH INTERN",
          LOC: "CARLSBAD,CA",
        },
        description:
          "Developed and optimized an ex vivo corneal permeability assay using Ussing chambers and porcine corneas to screen compounds for the Fuchs Endothelial Corneal Dystrophy (FECD) program. Validated assay conditions with fluorescent dye controls on a BioTek Cytation 5, screened candidates, and coordinated LC-MS analysis with a CRO. Also engineered a qPCR gene expression assay, from cell culture and dosing to RNA extraction and ΔΔCt analysis in GraphPad Prism.",
        image: "labcoat.png",
      },
      {
        itemName: "Brohawn Lab",
        attribuites: {
          START: "08/25 ",
          END: "N/A",
          POS: "RESEARCHER",
          LOC: "BERKELEY,CA",
        },
        image: "labcoat2.png",
        description:
          "Researching the structure and function of membrane channels present in mammalian neurons. Exploring tool development and protein engineering of membrane tension sensors. Developing skills in cell culture of mammalian cell lines and strengthening understanding of fluorescent microscopy techniques. Created a Python pipeline to handle imaging data.",
      },
      {
        itemName: "BrainHub",
        attribuites: {
          START: "08/25 ",
          END: "N/A",
          LOC: "BERKELEY, CA",
          POS: "CO-FOUNDER & PM",
        },
        description:
          "Organized club meetings and gathered funding to raise interest in Berkeley’s new Department of Neuroscience. Present novel and interesting papers in the Neuroscience field to a group of students. As a Project Manager, I lead student consulting teams on contract engagements with biotech and medtech companies: Ariadne Bio (market research for a novel apathy therapeutic across Parkinson's, Alzheimer's, and late-life depression), Onward Medical (a technology landscape assessment of sensors and wearables for spinal cord injury therapies), Cognixion (market and reimbursement analysis for a 510(k)-cleared smart EEG platform), and Soundbites PBC (a growth roadmap and $15M Series A fundraising strategy).",
        image: "Speech.png",
      },
      {
        itemName: "HHMI Janelia Research Campus",
        attribuites: {
          START: "05/25",
          END: "08/25",
          LOC: "ASHBURN, VA",
          POS: "RESEARCHER",
        },
        description:
          "Worked on the optimization of genetically encoded voltage sensors with Eric Schrieter. Learned techniques and computational methods in protein engineering, as well as fluorescent microscopy and electrophysiology. Culminated in a 15-minute seminar given to researchers at Janelia and a separate poster session. ",
        image: "Chemist.png",
      },
      {
        itemName: "Sports Analytics Group",
        attribuites: {
          START: "02/25",
          END: "N/A",
          LOC: "BERKELEY,CA",
          POS: "DATA JOURNALIST",
        },
        description:
          "Authored multiple articles relating data science to sports, in particular basketball. Learned to apply Statistical Modeling Techniques to real-world data, as well as the creation of convincing visualizations to explain my arguments",
        image: "HeaveHo.png",
      },
      {
        itemName: "CURIE",
        attribuites: {
          START: "02/25",
          END: "05/25",
          LOC: "BERKELEY,CA",
          POS: "STUDENT",
        },
        description:
          "As a part of the Chemistry Undergraduate Research Initiative and Enrichment Program in the College of Chemistry, I Presented recent work on the metabolic engineering of E.coli to produce a novel antibiotic and some closely related derivatives. Developed an understanding of protein purification, metabolic engineering, and organic synthesis",
        image: "QuantumChemist.png",
      },
    ],
    Projects: [
      {
        itemName: "Chopped or Not",
        attribuites: {
          WHEN: "WINTER '25",
          TYPE: "WEBSITE/MODEL",
          LNK: "https://github.com/johnbruvold/Scary-Stealth-Startup",
        },
        description:
          "In collaboration with Miguel Contreras, we developed a model that takes in a picture of a users face, determines common facial measurements, which is then used to determine facial attractiveness. Done with MediaPipe, OpenCV, and FastAPI",
        image: "hot-or-not.png",
      },
      {
        itemName: "Personal Website",
        attribuites: {
          WHEN: "WINTER '25",
          TYPE: "WEBSITE",
          LNK: "https://johnbruvold.vercel.app/",
        },
        description:
          "Created a website for myself to host all of my projects, contacts, etc with a Fallout (the videogame) Theme. Developed using REACT & TailwindCSS, deployed with Vercel. Taught me a lot about website design and how to apply my HTML + CSS knowledge.",
        image: "Science_icon.png",
      },
      {
        itemName: "The NBA's Perimeter Problem",
        attribuites: {
          WHEN: "SPRING '25",
          TYPE: "ARTICLE",
          LNK: "https://sportsanalytics.studentorg.berkeley.edu/articles/perimeter-problem.html",
        },
        description:
          "The NBA doesn't have a good way to quantify perimeter defense, especially with a point value. I tried to make a new statistic by combining other stats together to measure a given players defensive value on the perimeter.",
        image: "Comprehension.png",
      },
      {
        itemName: "Enzyme Class Predictor",
        attribuites: {
          WHEN: "SUMMER '26",
          TYPE: "WEBSITE/MODEL",
          LNK: "https://protein-prediction-myo5ouhu4bsclyjdhrweub.streamlit.app/",
        },
        description:
          "A Streamlit app that predicts which of the 7 Enzyme Commission (EC) classes a protein belongs to from its sequence alone. Sequences pulled from UniProtKB are turned into features like amino acid composition, molecular weight, hydrophobicity, secondary structure, and 3-mer frequencies, then classified with a Random Forest or SVM. Paste in a protein or DNA sequence and get a prediction with per-class probabilities. Done with scikit-learn, Biopython, and Streamlit.",
        image: "LivingAnatomy.png",
      },
    ],

    Skills: [
      {
        itemName: "Life Science",
        attribuites: {},
        description:
          ">3 years of wetlab experience. Great familiarity with: PCR, Gibson Assembly, ELISA, Gel Electrophoresis, Microscopy, Fluorescent Microscopy, Electrophysiology, STORM, Mammalian Cell Culture, Bacterial Cell Culture, Protein Engineering, Protein Purification, Metabolic Engineering, CRISPR, Primer Design, Cryo-EM, Structural Biology.",
        image: "LivingAnatomy.png",
      },
      {
        itemName: "Chemistry",
        attribuites: {},
        description:
          "2 years experience through U.C. Berkeley's College of Chemistry which has given me time to do many different techniques; Mass-Spec, HPLC, TLC, Column Chromatography, H-NMR, C-NMR, Liquid-Liquid Extraction,  Organic Synthesis, Dye Chemistry, Polymer Chemistry, Perfume Chemistry",
        image: "labcoat.png",
      },
      {
        itemName: "Computational",
        attribuites: {},
        description:
          "Languages: Python, JavaScript, C, HTML, CSS, & MATLAB. I also have familiarity with: PANDAS, MATPLOTLIB, NumPy, SciPy, MediaPipe, OpenCV, FastAPI, Linear Regression Models, Ridge Regression Models, k-NN Models, TailwindCSS, Git & Version Control. Outside of Computer and Data Science, I know how to CAD, 3D Animate(Blender), and some circuit design",
        image: "Four_Eyes.png",
      },
      {
        itemName: "Theory",
        attribuites: {},
        description:
          "Learned through classes: Multivariable Calculus, Linear Algebra, Discrete Mathematics, Physics, Quantum Mechanics, Membrane Chemistry, Neuroscience, Introductory Finance & Economics.",
        image: "Retention.png",
      },
      {
        itemName: "Soft Skills",
        attribuites: {},
        description:
          "Collaboration, Speaking, Teamwork, Critical Thinking, Support, Project Management",
        image: "GoodNatured.png",
      },
    ],
  };

const TABS = Object.keys(Menus);

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function App() {
  const [currentMenu, setCurrentMenu] = useState(TABS[0]);
  const [currentItem, setCurrentItem] = useState<Item>(Menus[TABS[0]][0]);
  const now = useClock();

  const switchMenu = (menu: string) => {
    setCurrentMenu(menu);
    setCurrentItem(Menus[menu][0]);
  };

  // Arrow keys: left/right change tabs, up/down move through the list
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const items = Menus[currentMenu];
      const i = items.findIndex((it) => it.itemName === currentItem.itemName);
      const t = TABS.indexOf(currentMenu);
      if (e.key === "ArrowDown") setCurrentItem(items[(i + 1) % items.length]);
      else if (e.key === "ArrowUp")
        setCurrentItem(items[(i - 1 + items.length) % items.length]);
      else if (e.key === "ArrowRight") switchMenu(TABS[(t + 1) % TABS.length]);
      else if (e.key === "ArrowLeft")
        switchMenu(TABS[(t - 1 + TABS.length) % TABS.length]);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentMenu, currentItem]);

  const pad = (n: number) => String(n).padStart(2, "0");
  const date = `${pad(now.getMonth() + 1)}.${pad(now.getDate())}.${now.getFullYear() + 261}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

  return (
    <div className="flex h-full items-center justify-center p-0 md:p-6">
      <main className="crt flex h-full w-full max-w-7xl flex-col overflow-hidden px-4 pt-4 pb-3 md:rounded-[28px] md:border md:border-pip-dim/40 md:px-10 md:pt-7 md:pb-5">
        <div className="crt-band" />
        {/* Recolor images to amber phosphor. lineart: dark lines glow, light
            fill turns transparent. silhouette: whole opaque shape glows. */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="pip-lineart" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 0.714  0 0 0 0 0.259  -0.333 -0.333 -0.333 0 1"
            />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
          <filter id="pip-silhouette" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 0.714  0 0 0 0 0.259  0 0 0 1 0"
            />
          </filter>
        </svg>

        {/* ---- Top tab bar ---- */}
        <header className="relative shrink-0">
          <div className="mb-1 flex items-end justify-between text-xs tracking-[0.3em] text-pip-dim uppercase md:text-sm">
            <span>Jack Bruvold</span>
            <span className="hidden sm:inline">Pip-OS v7.1.0.8</span>
          </div>
          <nav className="flex items-end border-b-2 border-pip" role="tablist">
            {TABS.map((menu) => {
              const active = menu === currentMenu;
              return (
                <button
                  key={menu}
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMenu(menu)}
                  className={`relative -mb-0.5 flex-1 cursor-pointer px-1 py-1.5 text-sm tracking-widest uppercase transition-opacity sm:text-lg md:text-2xl ${
                    active
                      ? "border-x-2 border-t-2 border-pip bg-screen"
                      : "border-x-2 border-t-2 border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  {menu}
                </button>
              );
            })}
          </nav>
        </header>

        {/* ---- Body ---- */}
        <section
          key={currentMenu}
          className="boot grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-5 py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-1 md:gap-10"
        >
          <div className="flex max-h-[30vh] min-h-0 flex-col md:max-h-none">
            <InventoryList
              items={Menus[currentMenu]}
              selected={currentItem}
              onSelectItem={setCurrentItem}
            />
          </div>
          <div className="min-h-0">
            <ItemDescription item={currentItem} />
          </div>
        </section>

        {/* ---- Bottom status bar ---- */}
        <footer className="grid shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2 text-xs uppercase sm:text-sm md:gap-3 md:text-base">
          <div className="bg-pip-faint px-3 py-1">GPA 3.96/4.00</div>
          <div className="flex items-center gap-3 bg-pip-faint px-3 py-1">
            <span className="shrink-0">Level 3</span>
            <div className="h-3 flex-1 border border-pip p-px">
              <div className="h-full w-3/4 bg-pip shadow-[0_0_8px_rgb(255_182_66/0.7)]" />
            </div>
          </div>
          <div className="bg-pip-faint px-3 py-1 tabular-nums">
            <span className="hidden sm:inline">{date} </span>
            {time}
          </div>
        </footer>
        <p className="mt-2 hidden shrink-0 text-center text-xs tracking-widest text-pip-dim uppercase md:block">
          ◂ ▸ switch tabs &nbsp;·&nbsp; ▴ ▾ select item &nbsp;·&nbsp; hover or click to inspect
        </p>
      </main>
    </div>
  );
}

export default App;
