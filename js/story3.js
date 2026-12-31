// Chapter three: Bartholomew. Every word of it. The same rules as story2.js.
// What it is about: one of the seven really did see something. The whole valley is leaving because of what it asked him to do.
// Nobody ever says what that was. They all know, and they all assume that the priest does.
export const NAMES = { farmer: 'A man with a trailer', mum: 'A woman, whispering', harold: 'An old man', elsie: 'His wife', pc: 'A constable' };
export const INTRO = [
  { shot: 'table', lines: ['The rest of us had to believe in angels. Bartholomew could see them.'] },
  { shot: 'corner', lines: ['He told us on the first night, over supper. There was one in the corner, he said, up by the ceiling. He thought we’d like to know.'] },
  { shot: 'wings', lines: ['The next evening I came down in a pair of wings. I’d made them out of two napkins and a coat hanger.'], fx: [[1.2, 'cloth', 0, 3]] },
  { shot: 'laugh', lines: ['He laughed as well. Then he looked up at the corner, and I think he was apologising to it.'] },
  { shot: 'plate', lines: ['He never mentioned the angels again. We all thought he’d got better.'], fx: [[1, 'metal', .2, .16, 1300]] },
  { shot: 'going', lines: ['Thomas had believed in God, and hated Him. Jacob didn’t believe in Him at all, and was doing His work for Him.', 'I wanted to talk to somebody who had actually **seen** something. So I went to find Bartholomew.'] },
];
// the second evening is yours to play: each press, and what it gets
export const JOKE = { press: ['Flap the wings', 'Again', 'Again', 'Again'], says: [INTRO[2].lines[0], 'Somebody laughed. So I did it again.', 'They were banging on the table.', 'I had never been so funny in my life.', ''] };
export const OFF = ['Mr Pell had lent me his car. He wrote it down in the book. It started, if you were polite to it.'];
// he crosses the road in front of the car. Whatever you do, it isn't you that he looks at
export const BARTH = {
  call: ['I shouted his name. He looked up. He didn’t look at me. He looked **up**.'],
  horn: ['I sounded the horn. He looked up, as if that was where it had come from.'],
  still: ['I didn’t move. I told myself it was a sheep. But a sheep doesn’t stop in your headlights and look **up**.'],
  after: ['When he’d gone, I locked the doors. I’ve told that story a good many times, and I’ve always left that out.'],
};
// the ends of the wrong turnings
export const LOST = [
  ['There were sheep, on the last dry bit of somebody’s field. I counted them. There were twenty-nine.', 'They all looked at me, as if I was the one they’d been waiting for.'],
  ['There was a house, with the front door open and every light on. The telephone was ringing.', 'I didn’t go in. I didn’t know who I would say I was.'],
  ['There was a tree, and somebody had put a rope over it. They’d set out four folding chairs, and a flask of tea.', 'There was nobody there. The tea was still hot.'],
];
export const BACK3 = ['There was nothing back that way but the hill, and the people I’d passed on it.'];
export const BRIDGE = ['The car died on the bridge. I would have to walk from there.'];
export const NARRATION = [
  { id: 'lights', zone: [15, 630, 28, 640], lines: ['Every light in the village was on, and all the doors were open. There was nobody there.'] },
  { id: 'singing', zone: [36.5, 630, 47, 642], lines: ['It was past midnight, and there were birds singing in every tree.'] },
];
export const TALK = {
  // He has lost a third of his sheep, and he can't make two things about one man fit together. What you need from him: the signs are wrong
  farmer: [
    { show: 'farmer' }, ['farmer', 'You’re going the wrong way! There’s nothing down there but water.'], ['priest', 'I’m trying to get to the church.'], ['farmer', 'Then don’t go by the **signs**. We turned them all round this morning, so that the police wouldn’t get to him before we did.'], ['priest', 'Before you did what?'], { wait: 2 },
    ['farmer', 'The river’s over the road, down by the mill. It comes in surges. You want to let one go by, and then drive straight through, and don’t stop for anything.'],
    { choices: [['How many sheep have you got in there?', 'a'], ['Do you know Father Bartholomew?', 'b']] },
    { label: 'a' }, ['farmer', 'Sixty-one. I had ninety this morning. I could hear the rest of them, and I couldn’t get to them.'], { goto: 'z' },
    { label: 'b' }, ['farmer', 'I thought I did. He buried my mother, and he did it beautifully. He cried more than I did.'], ['farmer', 'All day I’ve been trying to make that be the same man.'],
    { label: 'z' }, ['farmer', 'If you meet him on that road, don’t you get out of the car.'], ['priest', 'He’s a friend of mine.'], ['farmer', 'He was a friend of ours.'],
  ],
  // Two of them asleep in the back. What you need from her: everybody has dropped things, coming up the right road
  mum: [
    { show: 'mum' }, ['mum', 'Keep your voice down, please. They’ve only just gone off to sleep.'], ['mum', 'Oh, God. You’re another priest.'], ['priest', 'I’m looking for Father Bartholomew.'], ['mum', 'So’s every man in the village. They’re up on the hill with torches. I hope the river finds him first. It’d be kinder.'],
    { choices: [['What did he do?', 'a'], ['We have to forgive him.', 'b'], ['Are you all right?', 'c']] },
    { label: 'a' }, ['mum', 'You know what he did. I’m not saying it out loud with those two in the car.'], ['inner', 'I didn’t know. I nodded. I didn’t want to be the only person in that valley who had to be told.'], { goto: 'z' },
    { label: 'b' }, ['mum', 'Do we? Then you do it. You’re dressed for it. I’ve got to get two children up a hill.'], { goto: 'z' },
    { label: 'c' }, ['mum', 'There was a meeting before he came, about whether we wanted him. They told us he’d been ill. I said everybody deserves a second chance. I put my hand up.'], ['inner', 'She was looking at her hand, on the steering wheel.'],
    { label: 'z' }, ['mum', 'He never looked at you when he was talking to you. He’d look just over the top of your head. I thought he was **shy**. I used to feel sorry for him.'], ['mum', 'If you see a shoe in the road, it’s my daughter’s. A little red one. We’ve all been dropping things, the whole way up, and nobody dared to stop.'],
  ],
  // She took him his dinners. What you need from them: which way the birds went
  harold: [
    { show: 'harold' }, ['harold', 'You want to turn round, son.'], ['elsie', 'He can’t turn round here, Harold. There’s a ditch.'], ['harold', 'They’re going to hang that priest, if they find him.'], ['elsie', 'They’re not going to hang him. Nobody does that any more.'], ['harold', 'They took a rope with them.'], { wait: 1.6 },
    ['elsie', 'I used to do his dinners, Tuesdays and Fridays. He’d be up on his ladder, painting the walls. He always thanked me. And then he’d thank somebody who was standing behind me.'], ['harold', 'There was never anybody behind her. I was in the car.'],
    { choices: [['Was he ill?', 'a'], ['Were you frightened of him?', 'b'], ['Did he ever talk about his friends?', 'c']] },
    { label: 'a' }, ['elsie', 'He said he was tired. He said they never stopped talking to him, day or night. I told him he ought to put his foot down. I thought he meant **us**.'], { goto: 'z' },
    { label: 'b' }, ['harold', 'No.'], ['elsie', 'Yes.'], { wait: 2 }, ['elsie', 'I wasn’t frightened of him. I was frightened of whatever it was he kept looking at.'], { goto: 'z' },
    { label: 'c' }, ['elsie', 'He used to say he’d had six friends, and that you were the funniest people he’d ever met. He wrote to you all, every Christmas.'], ['inner', 'I had never had a letter from him. I told her we’d been very young.'],
    { label: 'z' }, ['elsie', 'We let our birds go before we left. It didn’t seem fair to leave them shut in.'], ['elsie', 'But they won’t go. They keep on flying back down to the village. It’s the lights, I think. They think it’s the morning.'],
  ],
  // Somebody in the headlights, thirty yards off. There is time to do one thing
  road: [
    { choices: [['Bartholomew!', 'a'], ['Sound the horn', 'b'], ['Stay still', 'c']] },
    { label: 'a' }, { tag: 'called' }, { goto: 'z' }, { label: 'b' }, { tag: 'honked' }, { goto: 'z' }, { label: 'c' }, { label: 'z' },
  ],
  // The same constable, an hour later, outside his mother's house, with the water coming up
  pc2: [
    { show: 'pcv' }, ['pc', 'Did you find him, sir?'], ['priest', 'No.'], ['pc', 'I said I’d go in a minute. And then I thought I’d just come down here first, and turn the light off.'], { wait: 1.6 }, ['pc', 'It’s still on. I couldn’t do it.'],
    { choices: [['Get in the car.', 'a'], ['Where’s your hat?', 'b']] },
    { label: 'b' }, ['pc', 'I left it in the church. I’m not going back in for it.'], { wait: 1.4 }, ['pc', 'Would you?'],
    { label: 'a' }, ['priest', 'Come on. Get in the car.'], ['pc', 'I’m supposed to stay until I’m relieved, sir.'], ['priest', 'I’m relieving you.'],
  ],
  // Twenty-two, and the only one who stayed
  pc: [
    { show: 'pc' }, ['pc', 'The road’s closed, sir. Are you family?'], ['priest', 'I’m a friend. We trained together.'], ['pc', 'Has he got any family? Only, somebody’s going to have to tell them.'], ['inner', 'I’d eaten breakfast with him every day for six years. I didn’t know if he had a brother.'],
    ['pc', 'They sent four of us to arrest him. The other three have got children, so I said they could go.'], ['pc', 'He’s gone up the hill. We could hear him for about an hour, shouting.'], ['priest', 'At you?'], ['pc', 'No, sir. At the sky.'],
    { choices: [['What was he shouting?', 'a'], ['Are you going after him?', 'b'], ['You should go home.', 'c']] },
    { label: 'a' }, ['pc', '“Ask somebody else.” He just kept on saying it. “Please. Ask somebody else.”'], { goto: 'z' },
    { label: 'b' }, ['pc', 'On my own? I’m twenty-two, sir. I’ve got a torch and a whistle.'], ['pc', 'I keep telling myself I’ll go in a minute.'], { goto: 'z' },
    { label: 'c' }, ['pc', 'I am at home. I live there, the one with the light on. My mum’s gone to my auntie’s. She left me a dinner in the oven.'],
    { label: 'z' }, ['pc', 'I went into the church, to see if he was in there.'], ['priest', 'And was he?'], ['pc', 'No. But he’s painted it. All of it.'], ['pc', 'I’m not religious, sir.'], { wait: 2 }, ['pc', 'I took my hat off. I don’t know where I put it.'], ['pc', 'I’ve got to write down what I saw. I’ve been sitting here for half an hour. So far I’ve put “painted”.'], ['inner', 'I had been about to turn the car round. After that, I couldn’t.'],
  ],
};
export const DARK = ['I couldn’t see anything. I could smell paint, and I could smell candles.'];
// He lights the first one. After that they light themselves, one at a time, further and further in, and the one behind him goes out
export const LIT = [
  ['I’ve been in cathedrals. I had never seen anything like it.'],
  ['They were all singing. It was only paint. I put my hand over my ear.'],
  ['This one wasn’t singing. It was looking up, at something in the corner.'],
  ['When I first came in, its eyes were shut.', 'My legs went. I would like to be able to say I knelt.', 'There was writing on every wall, as high as he could reach.'],
];
export const FURTHER = ['Another candle had lit, further in. I hadn’t touched it.'];
export const BACK = ['I put my hand on the door. Then I took it off again.'];
// looking up into the corner. There is never anything there
export const UP = {
  cottage: ['I lay down on it, and looked where he’d have been looking. There was nothing there.'],
  gold: ['There was nothing there. It was the only bit of the room that he hadn’t painted.', 'When I looked down again, the one in feathers wasn’t on the wall.'],
  room: ['I found a room for the night, and I looked up into the corner of it.', 'There was nothing there. I looked for quite a long time.'],
};
// what is written on the walls. Plain strings are the writing; { me } is the priest; a number is a silence.
// { names } is a list, with the player's own name at the bottom if Claude will tell the page what it is, and “and you” if it won't. { clock } is the real time
export const NAMED = ['Thomas', 'Jacob', 'Simon', 'Matthew', 'John'], ANYBODY = 'and you';
export const WALLS = [
  'There is an angel who is older than the light. When God made the light, He needed somebody to hold the dark, and He gave it to this one.',
  'Don’t hate him. He was given the work that nobody else wanted. He has never once complained.',
  'The others only sing. They have been singing since the first morning, and they have never looked down at us.', { me: 'It was beautiful. Nobody had warned me about that.' },
  'I asked them to help the woman at number six. I held her hand, and I asked them all night. They said, hush, listen, this is the best part.',
  'The dark one looks down. He is the only one who does.', 'He isn’t cruel. He told me he was sorry about her.', { me: 'I knew the handwriting. He used to do all our birthday cards.' },
  'He has come to me on forty nights. It hurts to hear him. He knows it does, and he tries to be quick.',
  'He says the water is coming, and that it can be stopped.', 'He has told me what I would have to do.',
  'I said, ask somebody braver. I said, there were seven of us.', { names: 'I gave him all your names.' }, { stay: 1 }, 3,
  'The singing is so loud now that I can’t hear what people say to me. I watch their mouths, and I smile.',
  'I have put gold on everything. I thought it would make it easier to look at.',
  { clock: 'He told me what time it would be when you read this. He said it would be ' }, { me: 'I looked at my watch.' }, 2,
  'There was one in the corner, over the bread. I told you. I thought you’d like to know.', 3,
  'You did the wings very well.', { behind: 'He is standing behind you while you read this.' }, 4,
  'If this is Your face, then please, look at somebody else.', 'Please.',
];
export const STOPPED = ['There was more. I didn’t read it.'];
// with the constable, or without him
export const CAR = ['The car started first time. I’ve never understood that.', 'Somebody had pushed a notebook in through the window, and it had landed on the seat. “Painted,” it said, at the top.', 'Underneath, he’d managed three more words. “Some people died.”', 'I put it in the glove box, and I shut it.', 'There was one light still on in the village. I told myself he’d have gone up the hill.'];
export const CAR2 = ['The car started first time. I’ve never understood that.', 'The constable sat in the back, like a child. He didn’t say anything until we got to the top.', '“Some people died, sir,” he said. “I’ll leave it at that, if you don’t mind.”', 'I said I didn’t mind. I could have asked him how many.', '“I’m going to put that I never went in,” he said. “Is that all right?”'];
export const ENDING = [
  { shot: 'leaving', lines: ['Suppose it was true, what he’d written up there. Then God had told it to the one man who couldn’t bear to hear it.', 'And suppose it wasn’t. Then Bartholomew had been shut up in there with it for ten years, all on his own.', 'I tried to work out which was worse.'] },
  { shot: 'still', lines: ['By the morning, the whole valley was under water. It was so beautiful that you’d have wanted to paint it.'], hold: 2 },
];
export const LOOK = {
  board: ['HARVEST SUPPER. BRING A PLATE. Somebody had brought one, and left it on the wall.'], pub: ['There were two pints on the bar, poured out and not touched. The money was there for one of them.'], cages: ['Nine or ten birdcages, with all the little doors open.'], word: ['Somebody had painted a word on his front door. The rain had nearly washed it off.'],
  table: ['There was only one chair. He’d laid the table for two.'], jar: ['A jar with FOOD written on it. It was full of gold leaf.'], bed: ['He’d nailed a blanket over the window, and pushed his bed round so that it faced the wall.'],
  drawer: ['There were six letters in the drawer, one for each of us, addressed to the old college. It was knocked down years ago. The post office had sent all of them back to him.', 'I opened mine. “I am much better now,” it said. “I hope you are all still laughing.”'],
};
export const GOAL = { dark: 'It’s too dark to see.', further: 'Something’s burning, further in.', corner: 'It’s looking up at something.', wall: 'There’s writing all over the walls.', drive: 'Down into the valley, to the church.', foot: 'On foot, to the church.', church: 'There’s something in the church.', out: 'Back to the bridge.' };
export const QUESTS = { find: 'Find Bartholomew', out: 'Get out' };
export const END = { sub: 'End of chapter three', text: 'This chapter follows “Terrible Majesty”, the third episode of Gospels of the Flood, in new words. The people on the road, the letters in the drawer and the writing on the walls are this game’s own. The painting is made out of pieces of van Eyck, Fouquet, Grünewald and Bruegel. Hear the real thing, for free, at ' };
