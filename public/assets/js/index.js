let npcScore = 0;
let userScore = 0;
let levelTimer = 6; // how many seconds per level
let npcSpeedBoost = 1.2; // how fast the npc "clicks"
let interval = null;
let levelCounter = 1;
let userWonLevel = false;

window.addEventListener('load', () => {
	startLevel();
})

let startLevel = () => {
  // timer for level countdown
  interval = setInterval(() => {
    if (levelTimer > 0) {
      // update level timer
      levelTimer--;
      changeHtml('levelTimerCounter', levelTimer);

      // update computer's "click" score
      npcScore++;
      npcScore = Math.round(npcScore * npcSpeedBoost);
      changeHtml('npcScore', npcScore);
    } else {
      endLevel();
    }
  }, 1000);;
}

let changeHtml = (el = '', content = '0') => {
	document.getElementById(el).innerHTML = content;
}

let endLevel = () => {  
  let result;
  if (userScore > npcScore) {
    result = userScore - npcScore;
    changeHtml('result-text', `you beat the computer by ${result}`);
    changeHtml('proceed-btn', 'next level');
    userWonLevel = true;
  } else {
    result = npcScore - userScore;
    changeHtml('result-text', `the computer beat you by ${result}`);
    changeHtml('proceed-btn', 'restart level');
    userWonLevel = false;
  }

  document.getElementById("level-results").style.display="block";
}

// button events
let clickCounter = () => {
  if (levelTimer > 0) {
   	userScore++;
	  changeHtml('userScore', userScore); 
  }
}

let advanceLevel = () => {
  // clear timer interval
  clearInterval(interval);
  interval = null;

  // remove visibility of results
  document.getElementById("level-results").style.display="none";

  if (userWonLevel) {
    // advance level number 
    levelCounter++;
    changeHtml('levelCounter', levelCounter);

    // increase speed boost by a static .05 for now
    // add some variability / difficulty
    npcSpeedBoost += 0.05;
  }
  
  // reset all counters to 0
  npcScore = 0;
  userScore = 0;
  changeHtml('npcScore', npcScore);
  changeHtml('userScore', userScore);

  // reset level timer to 6 seconds
  levelTimer = 6;

  // start counter
  startLevel();
}
