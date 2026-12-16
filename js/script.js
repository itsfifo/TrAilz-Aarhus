
// Hello Morten this is: 

//Javascripttt

//PHONE MENU 

const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-button");

menuButton.addEventListener("click", function () {
  // add or remove the class menu-open on the header
  header.classList.toggle("menu-open");
});

//BIKER that rides wdown the page
// Only the home page has the biker.
// if you clik it on the other pages the bike down link goes to index

const biker = document.querySelector(".biker");

// The biker rides from point to point
const trailPoints = [
  [1360, 607],  // start: end of the TRAILZ logo lines
  [1441, 729],
  [1376, 858],
  [1133, 955],
  [777, 1036],
  [486, 1133],
  [380, 1263],
  [486, 1376],  // next to Discov ride and explore"
  [1425, 1457],
  [1457, 1619],
  [1392, 1651], // Hasle Bakker lines
  [1133, 1749],
  [648, 1781],
  [243, 1846],
  [154, 2008],
  [308, 2105],  // Hasle Bakker title
  [200, 2350],  // down the left side, around the map
  [230, 2580],  // Visit trail line
  [250, 2900],
  [400, 2930],  // under the text
  [1700, 2930],
  [1780, 3100],
  [1797, 3238], // True Skov lines
  [1781, 3287],
  [1619, 3448],
  [1295, 3481],
  [809, 3351],
  [389, 3303],
  [113, 3481],
  [130, 3627],
  [324, 3643],  // True Skov title
  [113, 3800],  // down the left side, around the map
  [130, 4300],
  [500, 4340],  // under the text
  [1300, 4330],
  [1522, 4290],
  [1684, 4468],
  [1538, 4533], // Marselisborg lines
  [809, 4581],
  [324, 4695],
  [243, 4857],
  [275, 4922],
  [340, 4986],  // Marselisborg title
  [250, 5200],  // down the left side, around the map
  [300, 5400],  // Visit trail line
  [350, 5800],  // under the text
  [955, 5950],
  [955, 6023]   // finish: the GO BACK arrow
];

const speed = 1.2;  // how fast the biker rides
let isRiding = false;
// version phone
// just zigzags from the top of the page to the goback arrow
function getPhonePoints() {
  const points = [];
  const pageWidth = window.innerWidth;
  const end = document.querySelector(".go-back");
  const endY = end.getBoundingClientRect().top + window.scrollY;
  const steps = 10;

  for (let i = 0; i <= steps; i++) {
    let x = pageWidth * 0.2;
    if (i % 2 === 1) {
      x = pageWidth * 0.8; // every second point is on the right side
    }
    const y = 300 + (endY - 300) * (i / steps);
    points.push([x, y]);
  }
  return points;
}
// thisi si for scaling pixels
function getDesktopPoints() {
  const scale = window.innerWidth / 1920;
  return trailPoints.map(function (point) {
    return [point[0] * scale, point[1] * scale];
  });
}

function startRide() {
  if (isRiding) {
    return; // so it does not start two times
  }
  isRiding = true;
  header.classList.remove("menu-open");

  let points;
  let pixelSpeed;
  if (window.innerWidth < 1024) {
    points = getPhonePoints();
    pixelSpeed = 0.4;
  } else {
    points = getDesktopPoints();
    pixelSpeed = speed * (window.innerWidth / 1920);
  }

  biker.classList.add("riding");

  let pointNumber = 0;          // which part of the trail we are on
  let distanceOnPart = 0;       // how far are on that part
  let lastTime = performance.now();

  function moveBiker(now) {
    // the visitor scrolled or touched the screen: stop the ride
    if (!isRiding) {
      return;
    }

    const timePassed = now - lastTime;
    lastTime = now;
    distanceOnPart = distanceOnPart + pixelSpeed * timePassed;

    // the start and the end of the part of the trail we are on
    const from = points[pointNumber];
    const to = points[pointNumber + 1];
    const partLength = Math.hypot(to[0] - from[0], to[1] - from[1]);

    // reached the end of this part? go to the next one
    if (distanceOnPart >= partLength) {
      distanceOnPart = distanceOnPart - partLength;
      pointNumber = pointNumber + 1;

      if (pointNumber >= points.length - 1) {
        endRide();
        return;
      }
      requestAnimationFrame(moveBiker);
      return;
    }

    // position between from and to (0 = at from, 1 = at to)
    const progress = distanceOnPart / partLength;
    const x = from[0] + (to[0] - from[0]) * progress;
    const y = from[1] + (to[1] - from[1]) * progress;

    // place the biker with its middle on the point
    const left = x - biker.offsetWidth / 2;
    const top = y - biker.offsetHeight / 2;

    // flip the biker
    let flip = "";
    if (to[0] < from[0]) {
      flip = " scaleX(-1)";
    }
    biker.style.transform = "translate(" + left + "px, " + top + "px)" + flip;

    // scroll the page so the biker stays in the middle of the screen
    window.scrollTo({ top: y - window.innerHeight / 2, behavior: "instant" });

    requestAnimationFrame(moveBiker);
  }

  requestAnimationFrame(moveBiker);
}

function endRide() {
  biker.classList.remove("riding");
  isRiding = false;
}

// stop the ride if the visitor wants to scroll by themselves
window.addEventListener("wheel", endRide);
window.addEventListener("touchstart", endRide);

// only on the home page (the other pages have no biker)
if (biker) {
  const bikeDownLink = document.querySelector(".bike-down-link");

  bikeDownLink.addEventListener("click", function (event) {
    event.preventDefault(); // don't jump to #bike-down
    window.scrollTo({ top: 0, behavior: "instant" });
    startRide();
  });

  // coming from another page with index.html#bike-down
  if (window.location.hash === "#bike-down") {
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(startRide, 500);
  }
}
//GALLERY POP-UP

const popup = document.querySelector(".popup");

// only on the trail pages
if (popup) {
  const popupImage = popup.querySelector("img");
  const galleryLinks = document.querySelectorAll(".gallery a");

  galleryLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault(); // don't open the picture in a new window
      popupImage.src = link.href;
      popup.classList.add("open");
    });
  });

  popup.addEventListener("click", function () {
    popup.classList.remove("open");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      popup.classList.remove("open");
    }
  });
}