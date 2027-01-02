let npcScore = 0;
let userScore = 0;
let levelTimer = 6; // how many seconds per level
let npcSpeedBoost = 1.2; // how fast the npc "clicks"
let interval = null;
let levelCounter = 1;
let userWonLevel = false;
let userStartBonus = 0;

window.addEventListener('load', () => {
	startLevel();
})

// utils
let changeHtml = (el = '', content = '0') => {
	document.getElementById(el).innerHTML = content;
}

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
      endLevel(false);
    }
  }, 1000);;
}

let endLevel = (storyProceed) => {
  // clear timer interval
  clearInterval(interval);
  interval = null;
  let result;

  // if storyProceed, hide story ui
  if (storyProceed) {
    document.getElementById("game-story-container").style.display="none";
    document.getElementById("game-ui-container").style.display="block";
  }

  if (userScore > npcScore) {
    // if user won & event is designated for this level, show
    if (!storyProceed && levelEvents.includes(levelCounter)) {
      // hide game ui
      document.getElementById("game-ui-container").style.display="none";

      // reset inventory bonus to show nothing
      changeHtml('story-inventory', '');
      
      // get correct story obj & show story ui
      let s = story[levelCounter];
      changeHtml('story-content', s.txt);
      document.getElementById("game-story-container").style.display="block";

      // todo: change bg IN PROGRESS
      // tone down color palette? it's a bit bright
      if (s.background) {
        document.body.style.background=s.background;
      }
      // todo: inventory
      if (s.inventory) {
        let inv = inventory[s.inventory];
        console.log('inv ', inv);
        userStartBonus = inv.amount;
        // TODO: show bonus text to user!!!
        // TODO: style story-inventory its gonna look trash
        changeHtml('story-inventory', inv.txt);
      }

    } else {
      result = userScore - npcScore;
      changeHtml('result-text', `you beat the computer by ${result}`);
      changeHtml('proceed-btn', 'next level');
      userWonLevel = true;
    }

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
  userScore = 0 + userStartBonus;
  changeHtml('npcScore', npcScore);
  changeHtml('userScore', userScore);

  // reset level timer to 6 seconds
  levelTimer = 6;

  // start counter
  startLevel();
}
