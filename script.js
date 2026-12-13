var total = 0;

function addToCart(price) {
  total = total + price;
  document.getElementById("total").innerHTML = total.toFixed(2);
}

function playSong() {
  var song = document.getElementById("song");
  var button = document.getElementById("songButton");

  if (song.paused) {
    song.play();
    button.innerHTML = "Pause Ice Cream Song";
  } else {
    song.pause();
    button.innerHTML = "Play Ice Cream Song";
  }
}
