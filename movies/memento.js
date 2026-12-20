// short-term memory: none
function remember(fact) {
  localStorage.setItem("tattoo-" + Date.now(), fact);
}

remember("John G. killed my wife");
remember("Don't believe his lies");
remember("Remember Sammy Jankis");

// read the story from the last line to the first
Object.keys(localStorage).sort().reverse().forEach(console.log);
