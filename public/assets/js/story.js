// story
const story = {
  1: {
    txt: 'You are most adept at clicking. After countless trials you may be the one we&#39;ve been waiting for…',
  },
  3: {
    txt: "The clicking fuels our resolve. We grow ever stronger.",
    background: "peach",
  },
  5: {
    txt: "Soon it will be time. Until then, will become far more difficult. Take this.",
    background: "pink",
    inventory: 1,
  }
}

// which level each event occurs at, mapped to story obj
const levelEvents = [ 1, 3, 5 ];

// inventory
const inventory = {
  1: {
    id: 'plus_5',
    txt: "start every level with +5 clicks",
    power: 5,
  }
}