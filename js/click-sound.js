const sounds = {
  sound1: "background/oof.mp3",
  sound2: "background/rick.mp3",
  sound3: "background/switch.mp3",
  sound4: "background/wii.mp3",
  sound5: "background/I-came.mp3",
  sound6: "background/nioce.mp3"
};

let clickSound = new Audio(localStorage.getItem("clickSound") || sounds.sound1);

document.addEventListener("click", (event) => {
  if (event.target.matches(".change-sound")) return;
  clickSound.currentTime = 0;
  clickSound.play();
});


document.querySelectorAll(".change-sound").forEach(button => {
  button.addEventListener("click", () => {
    const soundKey = button.getAttribute("data-sound");
    clickSound = new Audio(sounds[soundKey]);
    localStorage.setItem("clickSound", sounds[soundKey]); 
    console.log("Changed to", soundKey);
  });
});

