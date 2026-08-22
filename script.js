const pages = document.querySelectorAll(".page");
const pageNumber = document.getElementById("pageNumber");

let current = 0;


/* Go to a page */

function goToPage(index) {
  
  if (index < 0 || index >= pages.length) {
    return;
  }
  
  pages[current].classList.remove("active");
  
  current = index;
  
  pages[current].classList.add("active");
  
  pageNumber.textContent =
    String(current + 1).padStart(2, "0");
}


/* Next buttons */

document.querySelectorAll(".next").forEach(button => {
  
  button.addEventListener("click", () => {
    
    goToPage(current + 1);
    
  });
  
});


/* Back buttons */

document.querySelectorAll(".back").forEach(button => {
  
  button.addEventListener("click", () => {
    
    goToPage(current - 1);
    
  });
  
});


/* Final button */

const finish =
  document.getElementById("finish");

const result =
  document.getElementById("result");

finish.addEventListener("click", () => {
  
  result.innerHTML =
    `
      Message delivered. ✨
      <br><br>
      Have a peaceful day, Habiibah 🌷
    `;
  
  createHearts();
  
});


/* Hearts animation */

function createHearts() {
  
  const emojis = [
    "♡",
    "✨",
    "🌷",
    "💗",
    "✦"
  ];
  
  for (let i = 0; i < 25; i++) {
    
    const heart =
      document.createElement("span");
    
    heart.className = "heart";
    
    heart.textContent =
      emojis[
        Math.floor(
          Math.random() * emojis.length
        )
      ];
    
    heart.style.left =
      Math.random() * 100 + "vw";
    
    heart.style.top =
      (70 + Math.random() * 20) + "vh";
    
    heart.style.setProperty(
      "--move",
      (Math.random() * 120 - 60) + "px"
    );
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.remove();
    }, 1500);
    
  }
  
}


/* Keyboard navigation */

document.addEventListener("keydown", event => {
  
  if (event.key === "ArrowRight") {
    goToPage(current + 1);
  }
  
  if (event.key === "ArrowLeft") {
    goToPage(current - 1);
  }
  
});
/* =====================================
   PRIVACY-RESPECTING RESPONSE FEATURE
===================================== */

const responseButtons =
  document.querySelectorAll(".response-btn");

const responseResult =
  document.getElementById("responseResult");

responseButtons.forEach(button => {
  
  button.addEventListener("click", () => {
    
    const response =
      button.dataset.response;
    
    if (response === "good") {
      
      responseResult.innerHTML =
        "Yay 🌷 I'm glad. Take care of yourself, Habiibah. ✨";
      
      createHearts();
      
    }
    
    if (response === "time") {
      
      responseResult.innerHTML =
        "That's completely okay. Take all the time you need. 💛";
      
    }
    
    if (response === "annoyed") {
      
      responseResult.innerHTML =
        "Fair enough 😭 I'll respect that. No pressure.";
      
    }
    
    /* Disable buttons after one choice */
    responseButtons.forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.cursor = "default";
    });
    
  });
  
});