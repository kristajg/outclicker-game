// story
const story = {
  1: {
    txt: 'You are most adept at clicking. After countless trials you may be the one we&#39;ve been waiting for…',
    // background: "#ff8274", // temp
  },
  3: {
    txt: "The clicking fuels our resolve. We grow ever stronger.",
    background: "#ff8274",
  },
  5: {
    txt: "Soon it will be time. Until then, will become far more difficult. Take this.",
    background: "#d53c6a",
    inventory: 1,
  }
}

// which level each event occurs at, mapped to story obj
const levelEvents = [ 1, 3, 5 ];

// inventory
const inventory = {
  1: {
    type: 'startBonus',
    txt: "start every level with +5 clicks",
    amount: 5,
  }
}