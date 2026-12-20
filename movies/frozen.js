const arendelle = Object.freeze({ season: "summer" });

arendelle.season = "winter"; // ignored, the cold never bothered it anyway

function letItGo(feelings) {
  feelings = null;
}

letItGo(arendelle);
