function quack() {
  const sound = document.getElementById("quack-sound");
  sound.currentTime = 0;
  sound.play();
}
