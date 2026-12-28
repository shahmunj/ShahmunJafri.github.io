function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
const phrases = [
    'programming.',
    'weightlifting.',
    'hiking.',
    'cooking.',
];
  
  const el = document.getElementById("typewriter");
  let sleepTime = 100;
  let curPhraseIndex = 0;

  //typewriting animation
  async function writeLoop() {
    // Visitors who turn off animations see the first phrase, without typing
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.innerText = phrases[0];
      return;
    }
    while (true) {
      let curWord = phrases[curPhraseIndex];
  
      // Type out
      for (let i = 0; i < curWord.length; i++) {
        el.innerText = curWord.substring(0, i + 1);
        await sleep(sleepTime);
      }
  
      await sleep(sleepTime * 10);
  
      for (let i = curWord.length; i > 0; i--) {
        el.innerText = curWord.substring(0, i - 1);
        await sleep(sleepTime);
      }
  
      await sleep(sleepTime * 5);
  
      curPhraseIndex = (curPhraseIndex + 1) % phrases.length;
    }
  }

  // Each project's page and illustration are found from its title:
  // "Custom Shell" uses projects/custom-shell/ and images/art/custom-shell.svg
  const projectArray = [
    {
      category: "Computer Science",
      projects: [
        {
          title: "Custom Shell",
          summary: "A mini command-line interpreter with pipes, redirection, and background processes.",
          tech: ["C", "Unix", "Make"]
        },
        {
          title: "Currency Exchange",
          summary: "A hash table that stores custom currency objects and handles collisions with quadratic probing.",
          tech: ["C++", "Hash tables", "OOP"]
        },
        {
          title: "Custom Heap Allocator",
          summary: "My own malloc and free, with best-fit placement, block splitting, and coalescing.",
          tech: ["C", "Memory management", "Make"]
        },
        {
          title: "Assembly Project",
          summary: "Reads two integers and shows their sum and difference, built from reusable procedures.",
          tech: ["x86 Assembly", "Irvine32"]
        }
      ]
    },
    {
      category: "Data Science",
      projects: [
        {
          title: "California Wildfire Project",
          summary: "How building materials, age, and location affected which buildings survived wildfires from 2014 to 2024.",
          tech: ["Python", "Pandas", "GeoPandas", "scikit-learn", "Folium", "Seaborn"]
        },
        {
          title: "Number Recognition",
          summary: "Recognizing handwritten digits, from simple linear regression to gradient descent.",
          tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Jupyter"]
        }
      ]
    },
    {
      category: "Apps",
      projects: [
        {
          title: "Video Streaming Platform",
          summary: "A video platform built from scratch, starting with my own database engine and HTTP server. In progress, with streaming next.",
          tech: ["C++17", "B-tree", "Sockets", "HTTP", "CMake", "GitHub Actions"]
        },
        {
          title: "Printing Company Database",
          summary: "Built during my internship at Inprintz. It replaced a paper workflow with a web app that tracks every order from intake to completion.",
          tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"]
        }
      ]
    }
  ];


  function formatSlug(title) {
    return title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]/g, "");
  }
  
  function renderProjects(projectArray) {
    const container = document.getElementById("project-columns");
    container.innerHTML = ""; 
  
    projectArray.forEach(({ category, projects }) => {
      const section = document.createElement("section");
      section.className = "project-category";
  
      const heading = document.createElement("h3");
      heading.textContent = category;
      section.appendChild(heading);
  
      if (projects.length === 0) {
        const p = document.createElement("p");
        p.textContent = "Coming soon...";
        section.appendChild(p);
      } else {
        const thumbGrid = document.createElement("div");
        thumbGrid.className = "project-thumbnails";
        
        projects.forEach(({ title, summary, tech }) => {
          const slug = formatSlug(title);
          const a = document.createElement("a");
          a.href = `projects/${slug}/index.html`;
          a.className = "project-thumbnail";
          
          const container = document.createElement("div");
          container.className = "thumbnail-image-container";
          
          const img = document.createElement("img");
          img.src = `images/art/${slug}.svg`;
          img.alt = "";
          img.loading = "lazy";
          
          const overlay = document.createElement("div");
          overlay.className = "thumbnail-title";
          overlay.textContent = title;
          
          container.appendChild(img);
          a.appendChild(container);

          const text = document.createElement("div");
          text.className = "thumbnail-text";
          text.appendChild(overlay);

          const p = document.createElement("p");
          p.textContent = summary;
          text.appendChild(p);

          const list = document.createElement("ul");
          list.className = "tech";
          tech.forEach(name => {
            const li = document.createElement("li");
            li.textContent = name;
            list.appendChild(li);
          });
          text.appendChild(list);
          a.appendChild(text);
          
          thumbGrid.appendChild(a);
        });    
        section.appendChild(thumbGrid);        
      }
      container.appendChild(section);
    });
  }
  

  
  // Phone menu: opens with the button; closes with the button, a link, a tap outside, or Escape
  function setUpMenu() {
    const root = document.documentElement;
    const button = document.querySelector(".menu-button");

    function setOpen(open) {
      root.classList.toggle("menu-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    button.addEventListener("click", () => setOpen(!root.classList.contains("menu-open")));
    document.querySelector(".menu-backdrop").addEventListener("click", () => setOpen(false));
    document.querySelectorAll("#site-menu a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && root.classList.contains("menu-open")) {
        setOpen(false);
        button.focus();
      }
    });
    matchMedia("(min-width: 761px)").addEventListener("change", () => setOpen(false));
  }

  window.addEventListener("DOMContentLoaded", () => {
    const typewriterEl = document.getElementById("typewriter");
    const projects = document.getElementById("projects");
    setUpMenu();
    if (typewriterEl) writeLoop();

    if(projects) renderProjects(projectArray);
  });
  