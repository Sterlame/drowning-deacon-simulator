// Chapter two: Jacob. Every word of it. The same rules as story.js:
// strings are his own thoughts; ['who', 'line'] is somebody speaking; **word** is said harder; { wait } is a silence.
// What it is about: nobody here is ready, and they are not going to be. Everybody he meets has a good reason for staying in,
// and every one of them has been looked after by the man he has come to see. That is why Jacob won't leave.
export const NAMES = { cleaner: 'A cleaner', girl: 'The girl', boy: 'The boy', pell: 'Mr Pell', nan: 'The woman on the third floor', jacob: 'Jacob', w1: 'The man at the window', w2: 'His wife' };

// He wakes up. There were seven of them once, and if any one of the others still believes, it will be Jacob
export const INTRO = [
  { shot: 'risen', lines: ['In the morning the harbour was gone. Where it had been, the sea was a slightly different colour.'], fx: [[.4, 'gull', -.4, .6], [3, 'suck', .2, .5]] },
  { shot: 'horn', lines: ['Most people had left by then, up the one road out. You needed a car for that, and somewhere to go.'], fx: [[-1.6, 'splash', 0, .7]] },
  { shot: 'dark', lines: ['I’d had nowhere else to go, so I’d slept in my own church. I woke up and started to pray, the way I had every morning for thirty years. I got as far as “Our Father”.'], fx: [[2, 'drip', .3, .6], [5, 'creak', -.4, .5]] },
  { shot: 'strings', lines: ['It was like going back to a puppet show you loved as a child. The story’s as good as it ever was. But now you’ve seen the strings.'] },
  { shot: 'stars', lines: ['I lay and looked at the stars instead. All of that, and for thirty years I’d told people it had been made with them in mind.'] },
  { shot: 'small', lines: ['I wanted to believe it again. I’d have given anything. That surprised me. I’d expected to feel free.'], fx: [[1, 'gull', .5, .5]] },
  { shot: 'line', lines: ['Seven of us had trained together, and I’d lost Thomas. But if any of the others still had his faith, it would be Jacob.', 'He had a church down in the flats. I would go and ask him how he’d kept his faith.'] },
];
export const OFF = ['The sea was coming up the road behind me. I turned my back on it, and I walked.'];
export const NARRATION = [
  { id: 'curtains', zone: [40, 360, 46, 366], lines: ['Every curtain in the street was drawn. I thought they had all gone. Then I saw one of them move.'] },
  { id: 'last', zone: [26, 398, 33, 403], lines: ['They’d built these flats in a hurry, on the lowest ground they had. Then they’d given them to the people who couldn’t say no.'] },
  { id: 'boy', zone: [25, 406, 33, 419], lines: ['There were lights on, all the way up. Somebody was frying onions. It smelled like any other evening.'] },
];

export const TALK = {
  // She has cleaned the bank and the school this morning. She is waiting for a bus that has already come as far as it is going to
  cleaner: [
    ['cleaner', 'If you’re after the forty-one, Father, it’s late. It’s nearly two hours late.'], ['priest', 'I don’t think it’s coming. The road’s under water.'], ['cleaner', 'It does flood, that road.'],
    ['cleaner', 'I’ve done the bank, and I’ve done the school. There’s only the offices to do now, down at the harbour, and then I can put my feet up.'],
    ['priest', 'The offices have gone. I was there. I watched them go in.'], ['cleaner', 'What, all of it? They’ve got a third floor.'], ['priest', 'All of it.'], { wait: 1.4 }, ['cleaner', 'Well, nobody’s rung me.'],
    { choices: [['God sees how hard you work.', 'a'], ['You should go home.', 'b'], ['Why are you still going?', 'c']] },
    { label: 'a' }, ['cleaner', 'Does He? Then He’ll have seen the state they leave that kitchen in.'], ['cleaner', 'I’m sorry, Father. You mean it kindly. Only, people do say that to me, and it’s generally when they’re about to walk across my wet floor.'], { goto: 'z' },
    { label: 'b' }, ['cleaner', 'And do what? Sit there and look at it?'], ['cleaner', 'If I go home now, then it’s happening, isn’t it? As long as I’m stood here, I’m only waiting for a bus.'], { goto: 'z' },
    { label: 'c' }, ['cleaner', 'Because if I don’t turn up, I don’t get paid for the day. And suppose it all goes down again on Monday? Then I’m a day short, and it was for nothing.'], ['cleaner', 'I’ve got eyes, Father. I can see what it’s doing. But I know what the rent is, as well.'],
    { label: 'z' }, ['cleaner', 'Is it Father Jacob you’re looking for? Only, you’ve got the same collar.'], ['cleaner', 'He’s down past the flats. He’ll be out in front of the church, filling sandbags. He’s been at it since Sunday.'], ['priest', 'On his own?'], ['cleaner', 'We all keep saying we’ll go down and give him a hand.'],
    ['cleaner', 'He came all the way up here on Tuesday, in the rain, to lend me his flask. Tell him I’ve still got it. Tell him I’m going to wash it first.'], ['cleaner', 'And if you meet the forty-one, on your way down, tell him I’m still here.'],
  ],
  // Nobody ever says whose they are. They were told to stay in until somebody came
  kids: [
    ['girl', 'Stop there! It’s really deep. It goes right over your head.'], ['boy', 'I put a stick in, to see. It **ate** the stick.'], ['priest', 'I’ve got to get to the other side. I’m going down to the flats.'],
    ['girl', 'Then you have to go round by the school. It’s not deep there, it’s just wet. We can take you, we’ve got a boat.'], ['priest', 'It looks like a door.'], ['girl', 'It **was** a door.'],
    { choices: [['Shouldn’t you two be at home?', 'a'], ['What do you charge?', 'b']] },
    { label: 'a' }, ['girl', 'We’re allowed out, as long as we can see the flats.'], ['boy', 'We’re not. We’re meant to stay in until somebody comes.'], ['priest', 'Until who comes?'], ['girl', 'They didn’t say.'],
    { label: 'b' }, ['girl', 'You have to pay, though. You have to tell us one true thing. Everybody keeps saying it’s going to be fine, so we’re collecting the other sort.'], ['boy', 'We’ve got four.'],
    { choices: [['God is watching over you.', 'g'], ['I don’t know what’s going to happen.', 'n'], ['I’m frightened.', 'f']] },
    { label: 'g' }, ['boy', 'The last one said that.'], ['girl', 'That’s not a true thing, that’s a nice thing. You can still get on. But you’re doing all the pushing.'], { tag: 'back' }, { goto: 'z' },
    { label: 'n' }, ['girl', 'Don’t you? Doesn’t anybody tell you?'], ['priest', 'I used to think so.'], ['girl', 'All right. That’s five. Get on, then. You can do the pushing.'], { goto: 'z' },
    { label: 'f' }, ['girl', 'Are you? But you’re a grown-up.'], ['priest', 'It doesn’t stop when you grow up.'], ['boy', 'Doesn’t it?'], ['inner', 'He looked so let down that I nearly took it back.'], ['girl', 'That’s a really good one. Get on. You can do the pushing.'], { label: 'z' },
  ],
  // They stop for a minute. It is their school, and it is the best news they have ever had
  school: [
    ['girl', 'Stop pushing a minute. That’s our school.'], { show: 'chairs' }, ['boy', 'That’s my class, with the fish on the windows.'], ['inner', 'They were paper fish. There were about fifteen of them, and each of them had somebody’s name on it.'],
    ['girl', 'All the chairs are up on the tables. They do that so that somebody can wash the floor.'], ['inner', 'I knew who had washed it. She was up at the bus stop, waiting to go and do the offices.'], ['boy', 'It’s **really** clean now.'], { wait: 1.4 }, { show: null },
    ['boy', 'Is there school tomorrow?'],
    { choices: [['No. There isn’t.', 'a'], ['What do you think?', 'b']] },
    { label: 'a' }, ['girl', 'What about the day after?'], ['priest', 'Not then, either.'], ['inner', 'They cheered. They got hold of each other and jumped up and down, until the whole door was rocking. In thirty years, nobody had ever been so pleased with anything I’d said.'], { goto: 'z' },
    { label: 'b' }, ['girl', 'I think it’s cancelled.'], ['boy', 'For **ever**?'], ['girl', 'Until Thursday, anyway.'], ['inner', 'He looked round at all that water, as if somebody had wrapped it up and given it to him.'],
    { label: 'z' }, ['girl', 'I don’t know why everybody’s being so sad. We’ve got a boat, and there’s no school, and we had ice lollies for breakfast.'], ['boy', 'It’s the best day I’ve ever had.'], ['inner', 'He meant it. It was a true thing. I let him have it.'],
    ['girl', 'Now it’s the good bit. You don’t push. You just hold on.'],
  ],
  // The forty-one, as far as it got
  bus: [
    ['inner', 'It was only the road going downhill. They’d screamed the whole way. It was the happiest noise I’d heard all year.'],
    ['boy', 'That’s the forty-one.'], { show: 'bus41' }, ['inner', 'It had come round the corner, and met the sea, and stopped. Its lights were still on.'], ['priest', 'Was there anybody on it?'], ['girl', 'Only the driver. He climbed out of the window and ran off. He left his sandwiches.'], ['boy', 'They were egg.'], { wait: 1.2 },
    ['inner', 'She’d asked me to tell him that she was still there. I did look. There wasn’t anybody to tell.'], { show: null }, ['girl', 'You have to knock on it when you go past. It’s lucky.'],
  ],
  // The other side
  land: [
    ['girl', 'This is you. Go down past the garages, and he’ll be outside.'], ['priest', 'Come with me, both of you. Jacob will know what to do.'], ['girl', 'We can’t. We’ve got to be back before it gets dark.'], ['priest', 'Is there somebody at home?'], { wait: 1.6 }, ['boy', 'We left the light on.'], ['girl', 'You’re too heavy, anyway. It goes much faster without you.'],
    ['inner', 'I should have stopped them. I’ve gone over it a good many times since.'], ['inner', 'But they were having such a lovely time. I didn’t want to be the one who spoiled it.'],
  ],
  // He owns the terrace. His father sat dying, and only one man would sit with him
  pell: [
    ['pell', 'Are you number nine?'], ['priest', 'No. I’m looking for Father Jacob.'], ['pell', 'Pell. These are my houses. Number nine is a week behind with the rent, and I’ve knocked twice.'], ['priest', 'I think they’ve gone, Mr Pell.'], ['pell', 'Then they’ve gone owing.'],
    ['priest', 'There won’t **be** a number nine by Thursday.'], ['pell', 'The rent’s due on the Wednesday.'],
    { choices: [['You can’t take it with you.', 'a'], ['What do you do with the money?', 'b'], ['Why don’t you go home?', 'c']] },
    { label: 'a' }, ['pell', 'So I’m told. I’ve noticed that it’s mostly people who owe me some.'], { goto: 'z' },
    { label: 'b' }, ['pell', 'Very little. I don’t think I’ve ever enjoyed it. I just write it down.'], ['inner', 'He opened his book and showed me. There were forty years in there, in two people’s handwriting.'], ['pell', 'That’s my father’s, up to there. From there on it’s me. There isn’t a week missing. If I don’t go round today, there’ll be a gap.'], { goto: 'z' },
    { label: 'c' }, ['pell', 'I own eleven houses. I went round all of them this morning, and I couldn’t have told you which one was home.'], ['pell', 'So I thought I had better do the rents.'],
    { label: 'z' }, ['pell', 'If you’re going down to Jacob, that hall of his is mine as well. He’s been in it for nineteen years, and he’s never paid me for it.'], ['priest', 'And you’ve let him stay?'],
    ['pell', 'My father took eleven nights to die. He was not a pleasant man. Nobody would sit with him. I wouldn’t.'], ['pell', 'That Jacob came every night, after his own work, and sat there and was shouted at.'], ['pell', 'So I put him in the book every week as paid. Don’t tell him, please. He’d only want to thank me.'],
  ],
  // The telephone. She won't have it looked at
  nan: [
    ['nan', 'If you’re from the council, I’ve already said no.'], ['priest', 'I’m a priest.'], ['nan', 'Oh, it’s that bad, is it? Well, sit down, now you’ve climbed all the way up. Not there. That’s the cat’s.'], ['nan', 'Forty years I’ve looked out of that window at the back of a cold store. It fell down this morning, and there was the sea behind it. It’d been there the whole time.'],
    { choices: [['God will look after you.', 'a'], ['You can’t stay up here.', 'b'], ['Who are you waiting for?', 'c']] },
    { label: 'a' }, ['nan', 'He can start with the lift, then. It’s been broken since March.'], { goto: 'z' },
    { label: 'b' }, ['nan', 'Where would you put me? In a school hall somewhere, on a camp bed, with a label on me? I’ve got my own bed. It’s just through there.'], { goto: 'z' },
    { label: 'c' }, ['nan', 'Is it that obvious?'],
    { label: 'z' }, ['nan', 'It’s the telephone. My son’s only got the one number for me, and it’s that one. I taught it to him when he was four. He used to sing it.'], ['nan', 'If I go, and then he rings, he’ll be listening to it ringing in an empty flat. He’ll think I’m dead.'], ['priest', 'When did he last ring you?'], ['nan', 'The year they put the new lifts in.'],
    ['inner', 'There was a brass plate beside the lift, with a date on it. I’d read it on my way up. It was twenty-two years ago.'], ['priest', 'I could check the line for you, if you like. In case it’s gone dead.'], ['nan', 'Don’t you touch it.'], { wait: 1.8 }, ['nan', 'I’d rather not **know**, Father.'], { wait: 1.2 },
    ['nan', 'Is it Jacob you’ve come for? Come out to the rail, you can see him from here.'], ['nan', 'He came up this morning and offered to carry me down, chair and all. I said no.'], ['nan', 'So he fetched me some soup and a torch, and then he went back down there and got on with his wall.'], ['nan', 'It’s for us, you know. Those of us who won’t shift. He hasn’t said so. But who else would it be for?'],
  ],
  meet: [['inner', 'We were the same age. He looked ten years older than me.'], ['priest', 'Jacob.'], ['jacob', 'There you are. Get hold of the other end of this, will you? My back’s gone.'], ['priest', 'I’ve come to ask you something.'], ['jacob', 'Then ask me when the tide’s gone out. **Lift**.']],
  steps: [
    { show: 'steps' }, ['jacob', 'It’s only cheese. I ran out of butter on Thursday.'], ['inner', 'It was the best thing I have ever eaten. I nearly said grace.'], ['jacob', 'Let’s see your hands. Dear me. You haven’t done a lot of this, have you?'], ['priest', 'I’ve written a lot of sermons.'], ['jacob', 'They’ll hurt tomorrow. Put them in salt water. We’re not short of it.'],
    { show: 'block' }, ['jacob', 'You’ve been up to see her on the third floor, then. There were forty-four families in that block. Two lifts, and in all my time I’ve never seen both of them working.'],
    ['jacob', 'There was a man on the second floor who died of a bad tooth. It got into his blood.'], ['jacob', 'He’d known about it for weeks, but they’d have stopped him a morning’s pay to go and have it out.'], ['jacob', 'I’ve had women at this door at four in the morning, with the children in their coats. Then I’d have the husbands at five, asking where they’d gone.'], ['jacob', 'I kept a cricket bat in the pulpit.'], ['inner', 'He wasn’t complaining. I think he’d stopped being surprised, years ago.'],
    { show: 'steps' }, ['priest', 'How did you stand it?'], ['jacob', 'I didn’t. I packed it in, the first winter.'], ['jacob', 'There was a baby, on the sixth floor. It cried for two days. Everybody on that landing heard it, and everybody thought that somebody else had gone in.'], { wait: 3 },
    ['jacob', 'I carried it to the grave myself.'], ['jacob', 'It weighed less than one of those bags.'], ['jacob', 'You remember what they taught us to say. That it’s all part of a plan. I’d said it dozens of times. I had my mouth open to say it, and I looked at the mother.'], { wait: 1.6 }, ['jacob', 'So I shut it again, and I held her coat.'],
    ['jacob', 'Then I went home and packed. I had my hand on the front door when somebody knocked on the other side of it.'], ['jacob', 'It was a woman from the fourth floor. She wanted to know if I could come and look at her boiler.'], ['priest', 'So you stayed.'], ['jacob', 'I stayed to do the boiler. That was nineteen years ago.'], ['jacob', 'Somebody has to be in, when they knock.'],
    { show: 'face' }, ['inner', 'I’d walked all that way to ask him one question. I’d put it off all day. It came out very small.'], ['priest', 'How did you keep your faith?'], { wait: 1.4 }, ['inner', 'He laughed. There was nothing unkind in it. He laughed until he had to put his sandwich down.'], ['jacob', 'Oh, I’m sorry. Is that what you came for? I haven’t **got** any. I lost it years ago.'],
    { choices: [['You never told anyone.', 'a'], ['When did you stop believing?', 'b']] },
    { label: 'a' }, ['jacob', 'Nobody’s ever asked me. You’re the first. They ask me if I’ve got a ladder.'],
    { label: 'b' }, ['jacob', 'It was a Thursday night. I was doing my ironing, and I had the television on for company. There was a programme about an island.'],
    { show: 'island' }, ['jacob', 'It’s called Tanna, and it’s a very long way from anywhere.'], ['jacob', 'In the war, the Americans landed there. They came down out of the sky, and they had everything with them. Tinned food, jeeps, doctors. And they shared it.'], ['jacob', 'Then the war finished, and they all went home, and everything went with them.'],
    { show: 'march' }, ['jacob', 'So the people on the island tried to get them back. They’d watched how it was done. They marched up and down in rows, and they raised the flag every morning.'], ['jacob', 'They were getting the place ready, for the man who was going to come. **John Frum**, they called him.'], ['jacob', 'They still do it, every year. They’re very good at it. It’s **beautiful**.'],
    { show: 'elder' }, ['jacob', 'And the man from the television went up to one of the old men, and asked him how he could go on believing it. All those years, and John Frum had never come.'], ['jacob', 'The old man was ever so polite about it. He said, how long have **you** been waiting for yours?'],
    { show: 'steps' }, { wait: 1.2 }, ['jacob', 'I stood there with the iron in my hand, and I thought, that’s me. I put on the clothes, and I do the movements, and I tell everybody he’s coming.'], ['jacob', 'I burnt a hole in the collar.'], ['jacob', 'And at least **they’d** seen a plane.'], ['priest', 'What did you do?'], ['jacob', 'I went to bed. I slept for nine hours. I hadn’t done that since I was ordained. It was like putting down a piano.'],
    ['inner', 'I’d thought there were two kinds of priest. There were the ones who had kept their faith, and there was me.'], ['inner', 'It had never crossed my mind that a man could lose his, and just go on turning up for work.'],
    ['priest', 'Don’t you miss it?'], ['jacob', 'I’ve sat with a lot of people while they died. I used to watch for the soul. I did, I’d lean right in. There’s a person there, and then there isn’t. That’s all I ever saw.'], ['jacob', 'And that’s not a judgement on anybody, out there. It’s **water**. It doesn’t know we’re here.'],
    { show: 'face' }, ['priest', 'Then why are you doing this? It’s going to come over that wall, Jacob. You know it is.'], ['jacob', 'I expect so. About midnight, I should think.'], ['priest', 'So come with me. There’s still a road.'],
    ['jacob', 'You’ve met them. There’s her upstairs, who won’t leave her telephone. There’s old Pell, who’s got eleven houses and nowhere to go.'], ['jacob', 'There’s those two, out there on a door, and I’ve never once found out who they belong to.'], ['jacob', 'They’re not ready. They’re not **going** to be ready. So somebody’s got to hold it off them for a bit longer. That’s all this is.'], { wait: 1.8 },
    ['priest', 'And God?'], ['jacob', 'Oh, there’s nobody up there. I’m as sure of that as I am of anything.'], { wait: 1.4 }, ['jacob', 'But it’s still His shift. And if He’s not coming in, then somebody’s got to **cover** it.'], { wait: 1.6 },
  ],
};
export const AGAIN = { cleaner: 'I’ll give it another ten minutes.', girl: 'It’s this way. Go down past the garages.', pell: 'If you do see number nine, tell them I called.', nan: 'You can leave the door open. I like to hear who’s on the stairs.' };

// On the raft, going round by the school
export const RIDE = {
  off: [{ who: 'boy', t: 'Keep your hands in. There’s a shark.' }, { who: 'girl', t: 'There isn’t a shark.' }, { who: 'boy', t: 'There’s **one**.' }],
  window: [{ who: 'w1', t: 'Afternoon, Father! It won’t come up the stairs, you know.' }, { who: 'girl', t: 'Is that a true thing, or a nice thing?' }],
  shop: [{ who: 'girl', t: 'Oh. The shop man must have gone out.' }, { who: 'boy', t: 'He gave us **nine** ice lollies.' }],
  rush: [{ who: 'girl', t: 'This is the bad bit. Push **hard**!' }],
  swept: [{ who: 'girl', t: 'Nearly! Push **against** it.' }],
  slide: [{ who: 'boy', t: 'Here it **comes**!' }],
  knock: [[{ who: 'boy', t: 'Hello, bus!' }], [{ who: 'girl', t: 'It rang its **bell**!' }], [{ who: 'boy', t: '**Again!**' }]],
  forgot: [{ who: 'boy', t: 'You didn’t knock.' }],
  bumps: [{ who: 'boy', t: 'That’s **one**.' }, { who: 'boy', t: 'That’s **two**.' }],
  bridge: [{ who: 'girl', t: 'Under the bridge, and then we’re there.' }],
  duck: [{ who: 'boy', t: '**Duck!**' }],
};
export const RAIL = ['There he was. One man with a wheelbarrow, and the whole of the sea.', 'I knew him by the way he bent down. He’d always picked things up as if they might be hurt.'];
export const CLASS = [
  { shot: 'comma', lines: ['When we were students, he once argued with a bishop for an hour and a half about a comma. We all missed our supper.'] },
  { shot: 'comma2', lines: ['He lost, and he still wouldn’t sit down. He said that if it was the word of God, then somebody ought to be careful with it.', 'That was the man I’d come to ask.'], fx: [[2.5, 'wood', -.3, .5]] },
];
export const TIDE = { one: 'The wall wasn’t going to work. You could see that from the third floor. He must have been able to see it, too.', two: 'Neither of us had said a word for an hour. I still hadn’t asked him.', three: 'Leave that end, it’s **gone**. Come back here and do the corner.' };
const work = (n, at = .3, gap = 1.9) => Array.from({ length: n }, (_, i) => [at + i * gap, ['shovel', 'sack', 'pat'][i % 3], i % 2 ? .3 : -.2, .8]);
export const HOURS = [
  { shot: 'hands', lines: ['After a while I stopped counting the bags.'], fx: work(4) },
  { shot: 'bags', lines: ['The two of them tied up their boat, and held the bags open for us. Nobody ever came to call them in.'], fx: [[1.1, 'shovel', -.1, .8], [2.9, 'shovel', -.1, .8], [4.7, 'shovel', -.1, .8]] },
  { shot: 'flask', lines: ['The woman from the bus stop came down to us, in the end. She’d brought him his flask. She’d washed it.'], fx: [[3, 'metal', -.1, .25, 900], ...work(3, .6)] },
  { shot: 'rent', lines: ['Mr Pell took off his good coat, and folded it. He filled eleven bags, and wrote each one down.'], fx: [[2.2, 'sack', 0, 1], [3, 'pat', 0, .9], [5.4, 'dry', .1, 1]] },
  { shot: 'third', lines: ['And on the third floor, somebody put her lamp in the window, so that we could see what we were doing.'], fx: work(3, .2) },
  { shot: 'backs', lines: ['Some time after dark I felt something coming. It was very close. I thought, this is it. He’s going to speak to me.'], fx: work(5) },
  { shot: 'sway', lines: ['I was hungry. I hadn’t eaten since Tuesday.'], fx: [[.4, 'sack', 0, .8]] },
];

export const LOOK = {
  timetable: ['The forty-one. Every twelve minutes, it said. Somebody had crossed out “minutes”, and left it at that.'],
  phone: ['The receiver was hanging off its hook. I put it to my ear. There was nothing on the line, not even a hum.'],
  washing: ['A week’s washing. It had been rained on so often that it must have been the cleanest in the city.'],
  swings: ['The swings were moving a little, on their own. It was only the wind. I watched them for longer than I needed to.'],
  garages: ['WE WAS HERE, it said. And under it, in a different paint: SO WAS WE.'],
  board: ['SUNDAY 10. FOOD THURS. BOILERS, ASK.'],
  hall: ['There were stacked chairs, and a tea urn, and a cross made out of scaffold pole. It was the warmest room I’d been in all week.'],
  lunch: ['Two rounds of sandwiches, in greaseproof paper. He’d made enough for somebody else. I don’t think he’d known who.'],
};
export const GOAL = ['Away from the sea, towards the flats.', 'Past the bus stop, towards the flats.', 'The underpass is full of water.', 'There’s still somebody in, on the third floor.', 'Jacob’s down there, by the water.', 'Round by the school.', 'Under the low bridge, and out the other side.'];
export const QUESTS = { find: 'Find Jacob', hold: 'Hold the wall' };
export const END = { sub: 'End of chapter two', text: 'This chapter follows “Stacking Sandbags”, the second episode of Gospels of the Flood, in new words. The people on the walk, and what comes after Jacob’s last line, are this game’s own. Hear the real thing, for free, at ' };
