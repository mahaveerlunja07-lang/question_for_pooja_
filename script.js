const kareleBtn = document.getElementById("kareleBtn");
const aapBtn = document.getElementById("aapBtn");
const message = document.getElementById("message");

let kareleClicks = 0;

kareleBtn.addEventListener("click", () => {
  kareleClicks++;

  if (kareleClicks === 1) {
    kareleBtn.textContent = "Schh Mein";
    jumpButton();
  } else if (kareleClicks === 2) {
    kareleBtn.textContent = "Esa Nahi Hota";
    jumpButton();
  } else if (kareleClicks === 3) {
    kareleBtn.textContent = "Kadwa Hoon";
    jumpButton();
  } else if (kareleClicks === 4) {
    kareleBtn.disabled = true;
    kareleBtn.textContent = "Ab to mujhe pasand kr lo";
    message.textContent = "अब आपको 'Aap' पर क्लिक करना ही पड़ेगा!";
  }
});

aapBtn.addEventListener("click", () => {
  window.location.href = "thankyou.html";
});

function jumpButton() {
  const x = Math.floor(Math.random() * 200) - 100;
  const y = Math.floor(Math.random() * 200) - 100;
  kareleBtn.style.transform = `translate(${x}px, ${y}px)`;
}
