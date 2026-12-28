const imageUrl = (id, width = 700) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=75&auto=format&fit=crop`;

const pictureMarkup = (id, alt, ratio) =>
  `<div class="pic"${ratio ? ` style="aspect-ratio:${ratio}"` : ""}>
    <img loading="lazy" src="${imageUrl(id)}" alt="${alt}">
  </div>`;

const render = (selector, items, template) =>
  $(selector).html(items.map(template).join(""));

const categories = [
  ["Video Editing", "Cut stories that hold attention.", "Premiere Pro, DaVinci Resolve, Final Cut Pro", "1574717024653-61fd2cf4d44d"],
  ["Photo Editing", "Retouch with a natural finish.", "Photoshop, Lightroom, Photo Retouching", "1744948961024-66baaafbb5dc"],
  ["Motion Graphics", "Put type and shapes in motion.", "After Effects, Motion Design, Visual Effects", "1780642203579-e95141277cf4"],
  ["Cinematography", "Shape the image on set.", "Camera Techniques, Lighting, Color Grading", "1485846234645-a62644f84728"],
  ["Graphic Design", "Compose visuals that communicate.", "Photoshop Design, Social Creatives, Compositions", "1636971819476-aa41dc3db0d0"],
  ["AI Creative Tools", "Add AI to your workflow with care.", "AI Image Editing, AI Video, Creative Workflows", "1596725858508-70543890c732"],
];

const courses = [
  ["Complete Adobe Premiere Pro Masterclass", "Aarav Mehta", "Video Editing", 86, "14h 30m", 4.8, 129, 59, "1614963326505-843868e1d83a"],
  ["Professional Photoshop Editing", "Maya Fernandes", "Photo Editing", 64, "10h 15m", 4.7, 99, 45, "1620674156044-52b714665d46"],
  ["Cinematic Color Grading with DaVinci Resolve", "Daniel Okafor", "Cinematography", 48, "8h 40m", 4.9, 119, 55, "1627244714766-94dab62ed964"],
  ["Adobe After Effects Motion Graphics", "Sofia Lindqvist", "Motion Graphics", 72, "12h 05m", 4.8, 139, 65, "1780642213026-cf15a7676c6b"],
  ["Professional Lightroom Photo Editing", "Maya Fernandes", "Photo Editing", 40, "6h 20m", 4.6, 79, 35, "1502209877429-d7c6df9eb3f9"],
  ["Advanced Video Editing Techniques", "Aarav Mehta", "Video Editing", 55, "9h 50m", 4.7, 109, 49, "1605826832916-d0ea9d6fe71e"],
];

const tutorials = [
  ["Your first cut in 10 minutes", "Video tutorial", "1607112812619-182cb1c7bb61", "Import your clips, mark the best moments, place them in order, then trim the pauses."],
  ["A beginner’s guide to exposure", "Beginner guide", "1506863530036-1efeddceb993", "Balance aperture, shutter speed and ISO. Change one at a time and compare the results."],
  ["Five tips for cleaner audio cuts", "Editing tips", "1609619385002-f40f1df9b7eb", "Cut on quiet points, add short crossfades, and keep room tone under dialogue."],
  ["Photoshop layer masks explained", "Software tutorial", "1574717025058-2f8737d2e2b7", "White reveals, black hides. Paint on the mask and your original pixels stay safe."],
  ["Organising a project that scales", "Workflow article", "1777019075773-a231fa4e4534", "Use numbered folders for footage, audio, graphics and exports before you start editing."],
];

const buildPage = () => {
  render("#strip", ["1528109966604-5a6a4a964e8d", "1490810194309-344b3661ba39", "1579109652910-99b9be06aaec"], (id) =>
    `<div class="col-4">${pictureMarkup(id, "Cinematic production still", "16/9")}</div>`
  );

  render("#cats", categories, (category, index) =>
    `<div class="col-md-6 col-lg-4" id="cat-${index}" style="scroll-margin-top:90px">
      <div class="card-x hov rv">
        ${pictureMarkup(category[3], category[0])}
        <div class="p-4">
          <h3>${category[0]}</h3>
          <p class="mb-1">${category[1]}</p>
          <p class="small mute">${category[2]}</p>
          <a class="btn btn-sm btn-outline-light" href="#courses">Explore</a>
        </div>
      </div>
    </div>`
  );

  render("#courseGrid", courses, (course, index) =>
    `<div class="col-md-6 col-lg-4">
      <article class="card-x hov rv">
        ${pictureMarkup(course[8], course[0])}
        <div class="p-4 d-flex flex-column">
          <div class="d-flex justify-content-between small mute mb-2">
            <span>${course[2]}</span>
            <span><i class="bi bi-star-fill text-warning"></i> ${course[5]}</span>
          </div>
          <h3>${course[0]}</h3>
          <p class="small mute">
            with ${course[1]}<br>
            <i class="bi bi-play-circle"></i> ${course[3]} lessons
            <i class="bi bi-clock"></i> ${course[4]}
          </p>
          <div class="d-flex justify-content-between align-items-center">
            <div><b class="fs-4">$${course[7]}</b> <s class="mute">$${course[6]}</s></div>
            <button class="btn btn-sm btn-go view" data-i="${index}">View Course</button>
          </div>
        </div>
      </article>
    </div>`
  );

  render("#why", [
    ["infinity", "Lifetime access to purchased courses"],
    ["speedometer2", "Learn at your own pace"],
    ["tools", "Practical, project-based learning"],
    ["bar-chart-steps", "Beginner to advanced tutorials"],
    ["download", "Downloadable project resources"],
    ["person-video3", "Learn from professional creators"],
    ["phone", "Watch anytime, anywhere"],
    ["bag-check", "One-time course purchases"],
  ], (item) =>
    `<div class="col-sm-6 col-lg-3">
      <div class="why"><i class="bi bi-${item[0]}"></i><h3 class="mt-3">${item[1]}</h3></div>
    </div>`
  );

  render("#steps", [
    "Choose your course",
    "Watch step-by-step recorded lessons",
    "Practice with real-world projects",
    "Download project files and resources",
    "Build your creative portfolio",
  ], (step, index) =>
    `<div class="step rv"><b>${index + 1}</b><span class="fs-5">${step}</span></div>`
  );

  render("#team", [
    ["Aarav Mehta", "Senior Video Editor", "Narrative editing", 9, 2, "1507003211169-0a1dd7228f2d"],
    ["Maya Fernandes", "Photo Retoucher", "Portrait retouching", 8, 2, "1494790108377-be9c29b29330"],
    ["Daniel Okafor", "Colorist", "Color grading", 11, 1, "1519085360753-af0119f7cbe7"],
    ["Sofia Lindqvist", "Motion Designer", "After Effects", 7, 1, "1580489944761-15a19d654956"],
  ], (person) =>
    `<div class="col-sm-6 col-lg-3">
      <div class="hov rv">
        ${pictureMarkup(person[5], person[0], "3/4")}
        <h3 class="mt-3 mb-0">${person[0]}</h3>
        <div>${person[1]}</div>
        <div class="small mute">${person[2]}. ${person[3]} years' experience. ${person[4]} course${person[4] > 1 ? "s" : ""}.</div>
      </div>
    </div>`
  );

  render("#quotes", [
    ["Priya S.", 0, "The timeline lessons made my edits feel intentional instead of rushed.", "1573496359142-b8d87734a5a2"],
    ["Marcus T.", 2, "Seeing each grade built node by node finally made it click.", "1500648767791-00dcc994a43e"],
    ["Elena R.", 1, "The project files let me practise retouching right alongside the lesson.", "1573497019940-1c28c88b4f3e"],
  ], (quote, index) =>
    `<div class="carousel-item ${index ? "" : "active"}">
      <div class="card-x p-4 p-md-5">
        <div class="text-warning mb-3" aria-label="5 out of 5">★★★★★</div>
        <p class="fs-4">“${quote[2]}”</p>
        <div class="d-flex gap-3 align-items-center">
          <img src="${imageUrl(quote[3], 120)}" alt="" width="54" height="54" class="rounded-circle object-fit-cover">
          <div><b>${quote[0]}</b><div class="small mute">${courses[quote[1]][0]} (sample)</div></div>
        </div>
      </div>
    </div>`
  );

  render("#stats", [[40, "Courses"], [2500, "Learners"], [12, "Instructors"], [800, "Lessons"]], (stat) =>
    `<div class="col-6 col-lg-3">
      <div class="stat" data-n="${stat[0]}">0</div>${stat[1]}
    </div>`
  );

  render("#tuts", tutorials, (tutorial, index) =>
    `<div class="${index < 2 ? "col-md-6" : "col-md-4"}">
      <div class="hov rv">
        ${pictureMarkup(tutorial[2], tutorial[0], index < 2 ? "16/9" : "4/3")}
        <div class="small mute mt-3">${tutorial[1]}</div>
        <h3>${tutorial[0]}</h3>
        <a href="#" class="read text-decoration-underline" data-i="${index}">Read Tutorial</a>
      </div>
    </div>`
  );

  render("#acc", [
    ["Are courses recorded or live?", "All courses are recorded, so you can pause and rewatch."],
    ["How long can I access a purchased course?", "You get lifetime access to courses you purchase."],
    ["Can beginners join?", "Yes. Beginner courses start with the basics."],
    ["Do I get downloadable project files?", "Courses include downloadable resources for practice."],
    ["Can I watch courses on mobile?", "Yes, on phones, tablets and computers."],
    ["Do I receive a certificate?", "Certificate details are still being finalised."],
    ["How can I purchase a course?", "Choose a course and pay once. Online checkout is not open yet in this demo."],
  ], (faq, index) =>
    `<div class="accordion-item">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#f${index}">${faq[0]}</button>
      </h3>
      <div id="f${index}" class="accordion-collapse collapse" data-bs-parent="#acc">
        <div class="accordion-body">${faq[1]}</div>
      </div>
    </div>`
  );

  render("#links", [
    ["Company", ["About Us|#about", "Contact Us", "Our Instructors|#instructors", "Careers"]],
    ["Explore", ["Video Editing|#cat-0", "Photo Editing|#cat-1", "Motion Graphics|#cat-2", "Cinematography|#cat-3", "Graphic Design|#cat-4"]],
    ["Resources", ["Free Tutorials|#tutorials", "Blog", "FAQs|#faq", "Help Center"]],
    ["Legal", ["Privacy Policy", "Terms & Conditions", "Refund Policy"]],
  ], (group) =>
    `<div class="col-6 col-md-3">
      <b>${group[0]}</b>
      <ul class="list-unstyled mt-3 mute">
        ${group[1].map((link) => {
          const [name, href] = link.split("|");
          return `<li><a href="${href || "#"}"${href ? "" : ` data-info="${name}"`}>${name}</a></li>`;
        }).join("")}
      </ul>
    </div>`
  );
};

const openModal = (title, body) => {
  $("#bt").text(title);
  $("#bb").html(body);
  bootstrap.Modal.getOrCreateInstance("#box").show();
};

const setupInteractions = () => {
  $(document).on("click", "[data-info]", function (event) {
    event.preventDefault();
    openModal($(this).data("info"), "<p>This page is coming soon. It will be connected when the site backend is ready.</p>");
  });

  $(document).on("click", ".view", function () {
    const course = courses[$(this).data("i")];
    openModal(
      course[0],
      `<p>${course[3]} recorded lessons, ${course[4]}, taught by ${course[1]}.</p>
       <p class="fs-4">$${course[7]}</p>
       <p class="mute">Checkout is not available in this demo.</p>`
    );
  });

  $(document).on("click", ".read", function (event) {
    event.preventDefault();
    openModal(tutorials[$(this).data("i")][0], `<p>${tutorials[$(this).data("i")][3]}</p>`);
  });

  $("#menu a:not(.dropdown-toggle)").on("click", () =>
    $("#menu").hasClass("show") && bootstrap.Collapse.getOrCreateInstance("#menu").hide()
  );

  $("#menu")
    .on("show.bs.collapse", () => $(".navbar").addClass("open"))
    .on("hidden.bs.collapse", () => $(".navbar").removeClass("open"));

  $(window)
    .on("scroll", () => $(".navbar").toggleClass("solid", scrollY > 40))
    .trigger("scroll");

  $("#grade").on("input", function () {
    $("#graded").css("clip-path", `inset(0 0 0 ${this.value}%)`);
    $("#split").css("left", `${this.value}%`);
  });

  $("#news").on("submit", function (event) {
    event.preventDefault();
    $("#msg").text("Email looks good. Sign-ups are not connected yet, so nothing was saved.");
    this.reset();
  });

  $("#yr").text(new Date().getFullYear());
  bootstrap.Carousel.getOrCreateInstance("#slider", { interval: 6000, ride: "carousel" });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      observer.unobserve(entry.target);
      const element = $(entry.target).addClass("in");

      if (element.is(".stat")) {
        $({ value: 0 }).animate({ value: element.data("n") }, {
          duration: 1400,
          step() {
            element.text(Math.round(this.value).toLocaleString());
          },
          complete() {
            element.text(`${element.data("n").toLocaleString()}+`);
          },
        });
      }
    });
  }, { threshold: 0.15 });

  $(".rv,.stat").each((_, element) => observer.observe(element));
};

const fallbackArtwork = (element, seed) => {
  const seedValue = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const hue = [262, 24, 210, 330, 175][seedValue % 5];
  const name = element.closest("#team")
    ? element.alt
    : element.width === 54 && element.closest("#quotes")
      ? $(element).next().find("b").text()
      : "";

  const scene = name
    ? `<circle cx="400" cy="250" r="190" fill="hsl(${hue},55%,42%)"/>
       <text x="400" y="315" font-family="sans-serif" font-size="180" text-anchor="middle" fill="#fff">
         ${name.split(" ").map((word) => word[0]).join("")}
       </text>`
    : `<circle cx="${180 + seedValue % 440}" cy="170" r="75" fill="hsl(${hue + 40},90%,68%)"/>
       <path d="M0 390L${160 + seedValue % 90} 210L390 370L${520 + seedValue % 70} 190L800 360V500H0Z" fill="hsl(${hue},35%,26%)"/>
       <path d="M0 430L280 300L520 420L800 310V500H0Z" fill="hsl(${hue},30%,14%)"/>
       <g fill="hsl(${hue},80%,62%)">
         <rect x="40" y="440" width="${150 + seedValue % 120}" height="14" rx="4"/>
         <rect x="360" y="440" width="${120 + seedValue % 200}" height="14" rx="4"/>
         <rect x="40" y="465" width="${300 + seedValue % 250}" height="14" rx="4" opacity=".5"/>
       </g>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue},50%,30%)"/><stop offset="1" stop-color="#151419"/></linearGradient></defs>
      <rect width="800" height="500" fill="url(#g)"/>${scene}
    </svg>`
  )}`;
};

const recoverImage = (element) => {
  const source = element.getAttribute("src");
  const photoMatch = source.match(/photo-([\w-]+)/);

  if (photoMatch) {
    element.dataset.id = photoMatch[1];
    element.src = `images/${photoMatch[1]}.jpg`;
  } else if (!source.startsWith("data:")) {
    element.src = fallbackArtwork(element, element.dataset.id || source);
  }
};

const setupImageRecovery = () => {
  $("img")
    .on("error", function () {
      recoverImage(this);
    })
    .each(function () {
      if (this.complete && !this.naturalWidth && this.getAttribute("loading") !== "lazy") {
        recoverImage(this);
      }
    });
};

$(function () {
  buildPage();
  setupInteractions();
  setupImageRecovery();
});
