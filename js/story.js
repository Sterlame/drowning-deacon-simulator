// Chapter one. It keeps to the first episode of the audio drama: the same events, in the same order, making the same argument.
// The wording is this game's own; none of it is quoted from the show.
// To change a line, change it here. Nothing else depends on the wording, except a few sounds timed to a word (CUES in foley.js).
// A recorded reading can be attached to any line: write { t: 'the line', v: 'file.mp3' } and put the file in /audio.
// A number in place of a line is a silence, in seconds. In a film, lines: [] is a picture with no words, hold = how long.
// fx = its sounds: [seconds in, which, left or right, how loud]

// He loses his faith on the day the land begins to go under. Nothing is taken. It just isn't there.
export const INTRO = [
  { shot: 'edge', lines: ['On the first day we lost a pier, and a car park.'] },
  { shot: 'drowned', lines: [], hold: 4.6, fx: [[1, 'crash', .3, .3], [1.6, 'groan', -.3, .6]] },
  { shot: 'square', lines: ['And somewhere in the middle of that same day, I noticed I had lost my faith in God.'] },
  { shot: 'nave', lines: ['I’d like to tell you there was a struggle. Some great battle. That’s what people expect.'] },
  { shot: 'pews', lines: ['But it was much quieter than that. It was like patting your coat for your keys, and realizing they’ve been gone for a long while.'] },
  { shot: 'above', lines: [], hold: 5 },
];

// What he is doing, and why. The title sits at the top of the screen; he gives the reason once, in passing, when it begins.
export const QUESTS = {
  door: ['A knock at the door'],
  goodbye: ['Say goodbye'],
  voice: ['Turn off the voice', 'There was somebody talking in the vestry. I’d left the sets on. I’d left them on for the company.'],
  leave: ['Walk out', 'It was very quiet, after that.'],
  sea: ['Go down to the sea', 'I felt that I had to go, and I didn’t know where. Down to the sea seemed the most honest direction.'],
  thomas: ['Bring Thomas down'],
};

// The church. at = [x, z], r = reach, quest = the part it belongs to, todo = how the goal names it, up = marker height
// { do: 'candles' } is something he does, between two thoughts. A beat with no quest can be left alone
export const BEATS = [
  { id: 'door', quest: 'door', at: [30.4, 133.6], label: 'Go to the door', todo: 'Go to the church door.', lines: [
    'They’d been coming all week, in wet shoes, wanting to be told that the sea was going to stop.',
    { film: [
      { shot: 'parted', lines: ['They’d remind me that God had spoken to a sea once before, and it had listened.'] },
      { shot: 'street', lines: ['And couldn’t I ask Him to do it again?', 'By Friday, if possible. On their street.'] }] },
    'I had always answered that door. That night I sat in the dark and kept still, until whoever it was had gone away.',
    'I thought I would go down and look at the sea for myself. But I would say goodbye to the church first.'] },
  { id: 'candles', quest: 'goodbye', at: [28.6, 130], label: 'Candles', todo: 'The candles.', up: 2, lines: [
    'They’d lit these candles on the Sunday, and waited for me. I never came out to them.',
    'You light a candle so that something goes on praying after you’ve gone home. I used to say that to the children.',
    'I stood there for a good while. They were only burning.',
    { do: 'candles' },
    'I’m sorry, I said... I don’t know who to.'] },
  { id: 'pew', quest: 'goodbye', at: [20.9, 138.6], r: 2, label: 'Grandmother’s pew', todo: 'My grandmother’s pew.', up: 2, lines: [
    'My grandmother sat here every Sunday of her life, at this end, where she could keep an eye on the priest.',
    'She could forgive a thief. She could forgive a drunk, and in our family she got the practice.', 'What she couldn’t forgive was a man who said his prayers and didn’t mean them.',
    'I don’t know when I stopped meaning mine. She’d have wanted to know the day.'] },
  { id: 'box', quest: 'goodbye', at: [22.5, 129.7], label: 'The confessional', todo: 'The confessional.', up: 3.6, lines: [
    'They sat on that side and I sat on this, in the dark, and they believed there was somebody else in here with us.',
    'So did I, for years. I’d say the words over them, and I could feel Him listening.',
    'And then there was a day when it was only me, and the smell of the polish. I said the words anyway. They went home forgiven.',
    'I would like to know who by.'] },
  { id: 'radio', quest: 'voice', at: [9.4, 122.6], label: 'Turn off the radio', todo: 'the radio', up: 2.2, lines: [
    'There was a man on the radio every hour. The water was going to stop, he said. Over and over, he promised us it was only temporary.',
    'I wondered if he believed any of it. Or if he and I were just good at the same thing, and both went home afterwards and sat in the dark.'] },
  { id: 'tv', quest: 'voice', at: [9.4, 125.2], label: 'Turn off the television', todo: 'the television', up: 2.4, lines: [
    'Some years ago I sat in this chair and watched the news, and there was a wedding on it.',
    { film: [
      { shot: 'wedding', lines: ['It was a village, on the other side of the world. They were dancing in the yard.', 'Somebody was watching them from the air. He took the wedding for something else, and he pressed a button.', 'And it was over, that quickly.'] },
      { shot: 'bride', lines: ['They showed the bride. She was standing where the dancing had been. Everybody she loved had come to that wedding.', 'Now it was only her, in a wedding dress gone red. And she had never even seen what did it.'] },
      { shot: 'prayed', lines: ['I prayed for her, and I prayed for the man who’d pressed the button.', 'I didn’t choose to. It was just what I did, when I was faced with a thing like that. And it had always helped.'] }] },
    'Tonight it was our own coast. Our own people, on their own roofs.',
    'I sat in the same chair, and I prayed, and I waited for that familiar relief to wash over me.',
    3,
    'Nobody answered.'] },
  { id: 'desk', quest: '', at: [14.4, 123.6], label: 'Old sermons', up: 2.2, lines: [
    'Thirty years of sermons, boxed by season. I read one. It was good.',
    'It was an argument, all the way through, from the first line to the amen.',
    'You don’t argue for a thing you can see.'] },
  { id: 'altar', quest: 'leave', at: [10.6, 133.6], label: 'The altar', todo: 'The altar. Then the door.', up: 2.4, lines: [
    'I stood where I’d always stood. I thought there might be somebody to say goodbye to.',
    'It was a table, and a cloth that needed washing. The sea would see to that soon enough.'] },
  { id: 'leave', quest: 'leave', at: [30.4, 133.6], label: 'Open the door', todo: 'The door.', lines: [] },
];
export const NOTYET = ['Not yet. I owed myself a proper goodbye to this place.'];

// Spoken over play on entering a zone. zone = [x0, z0, x1, z1].
// Other people do the talking in the town. On his own, from the harbour gate to the top of the light, he says three things.
export const NARRATION = [
  { id: 'square', zone: [15.5, 85, 25, 93], lines: ['It was still raining. I don’t know why I’d thought it wouldn’t be.'] },
  { id: 'tanks', zone: [29, 88, 34, 94], lines: ['There were tanks in the road. I wondered what they were planning to do to it.'] },
  { id: 'riot', zone: [42, 70, 48, 73.5], lines: [{ t: 'Keep moving, Father.', who: 'riot' }] },
  { id: 'quay2', zone: [35, 45, 43, 49], lines: ['I was waiting for somebody to ask me why God had let this happen. I dreaded it, and nobody did.'] },
  { id: 'm2', zone: [44, 272, 48, 275], lines: ['The sea went back and showed me the road. I’ve preached on that.'] },
  { id: 'm6', zone: [7, 226, 10, 227], lines: ['Some part of me, much older than prayers, had taken a look at that water and made up its mind.'] },
  { id: 't2', zone: [44, 157, 56, 169], lines: ['He’d been living here. He’d swept.'] },
];

// Seen from the railing, the first sight of the harbour
export const VISTA = {
  crowd: ['And at the bottom of the town, people had come down to watch the sea come in.', 'They’d brought flasks, and some folding chairs.'],
  waves: ['You can’t really think about a wave that size. You look at it, and your mind very politely hands it back.'],
  cliff: ['On the eastern side the cliffs had begun to lean. They’d got the families out the day before.'],
  fall: [],
  light: ['And in the lighthouse, where there was supposed to be no one, someone had lit the lamp.'],
};
export const SEVEN = [
  { shot: 'seven', lines: ['There were seven of us once, in one cold building, learning to be sure.'] },
  { shot: 'line', lines: ['The rest of us had come to God by some road or other. Thomas had been born there. God was in that house like the good chairs.'] },
  { shot: 'thomas', lines: ['It made him light. He’d give you a thing before you had finished admiring it, and he never seemed to feel the cost.'] },
  { shot: 'envy', lines: ['I envied him that. He looked at the world and it was simply clear. I envied him, and I never entirely trusted it.'] },
  { shot: 'glass', lines: ['If they hand you every answer before you’ve met the question, have you found God? Or have you only picked up the accent?'] },
];

export const LOOK = {
  gate: ['An iron gate in the harbour wall, chained. DANGER, it said. It had been put there by people who meant it.'],
  keepout: ['NO PERSONS BEYOND THIS POINT. Under it, in pencil, a child had written: what about dogs.'],
  notes: ['Notes, pushed under the door and pinned to it. Most of them were only names.'],
  angel: ['Saint somebody. The hands went in the first tremor. He was still blessing us with the wrists.'],
  martin: ['Martin. He’d taken his boots off, and put them side by side.'],
  bench: ['A child’s shoe, set down very neatly, as if for the night.'],
  van: ['Police vans, nose to tail. In the last one a man was asleep with his hat on his knees.'],
  screens: ['A shop full of televisions, all left on. The same man was on every one of them, promising.'],
  chair: ['He offered me his flask. He told me that you got a better view from the left.'],
  stall: ['Mackerel, laid out in rows, very straight. There was a price on them.'],
  trawler: ['The Good Intent. Her nets were still wet. There was a mug on the shelf in the wheelhouse, and it hadn’t spilled.'],
  scope: ['A coin telescope, pointed at the lighthouse. I didn’t have a coin. Somebody had left it running.', 'There was a man up there, in the lamp room. He was cleaning the glass.'],
  boat: ['No oars, and a hole in it the size of a fist. HOPE, it said on the stern. I think that was just what it was called.'],
  nets: ['Nets, folded properly. Somebody expected to be back at work.'],
  horn: ['I got as far as lifting it.', 'Then I thought of him up there with the whole sea bellowing, and some fool on the ground joining in.', 'You don’t call a man down like a cat. I left it on the wall, and went to fetch him.'],
  cups: ['Two cups on the table. One of them hadn’t been used.', 'I had a feeling it was mine.'],
  photo: ['The seven of us on the seminary steps, squinting. He’d kept it. I had no idea where mine was.'],
  log: ['The keeper’s log, carried on in Thomas’s round hand. Wind south-west and rising. Lamp lit. Lamp lit. Lamp lit.'],
  bed: ['The bed was made. He always made his bed. We used to hate him for it.'],
  window: ['From here you could see all of it at once: the harbour, the town, the little lights going out from the bottom up.', 'My heart was going like a rabbit’s. I put my hand flat on the wall, and the wall was shaking too.'],
};

// Under the quest title: what he wants, never how to get it.
export const GOAL = {
  door: 'Someone is at the door.', voice: 'Somebody is still talking in the vestry.', voice_tv: 'The television is still on.', voice_radio: 'The radio is still on.',
  square: 'The road runs down to the harbour.', tank: 'They’ve closed the road.', tow: 'The old towpath, under the wall.', city: 'The road runs down to the harbour.', cart: 'They’ve closed this one as well.',
  harbour: 'Down to the harbour.', quay: 'There’s a boat in the street.', officer: 'Someone at the barrier has seen the collar.', gap: 'He’s in the lighthouse.', dock: 'He’s in the lighthouse.', cause: 'The old breakwater’s still there. It’s through the gate.', mole: 'Out to the light.', rock: 'He’s at the top.',
  t0: 'There’s a ladder, up on that ledge.', t1: 'Up.', t1b: 'Up. And a handle that must fit something.', t2: 'Up.', t3: 'Up. Keep out of the light.', t4: '', tw: 'Up.', t5: 'Up. There are two of them in here.',
};

// Talking heads. [who, line]. who 'inner' is the priest, to himself. In choices, 'a' marks a stock answer and 'h' an honest one.
// The people on the way down are the game's own. What Thomas says follows the episode, step by step.
export const NAMES = { priest: 'The priest', officer: 'The officer', thomas: 'Thomas', visitor: 'A woman', soldier: 'A soldier', beggar: 'A man on the steps', protester: 'A protester', riot: 'Riot police officer', inner: '' };
export const TALK = {
  // She knocked. Her husband is buried by the wall, and the water is at the gate
  visitor: [
    ['visitor', 'Father. I knocked.'], ['visitor', 'I knocked for ages. I thought, he’s asleep. Then I thought, no, nobody’s asleep.'],
    { choices: [['I was at prayer.', 'pray', 'a'], ['I heard you.', 'heard', 'h']] },
    { label: 'pray' }, ['visitor', 'That’s what I told my sister. She said there wasn’t a light on, and I said, well, he doesn’t need a light for it.'], ['inner', 'She was proud of me. I let her be.'], { goto: 'on' },
    { label: 'heard' }, ['visitor', 'Oh.'], ['visitor', 'Well. I’ve done that to the landlord.'], ['priest', 'I don’t have anything for you.'], ['visitor', 'I think I knew that. I’d have liked the company.'],
    { label: 'on' }, ['visitor', 'It’s Dennis. He’s in the bottom row, by the wall, and the water’s at the gate.'],
    ['visitor', 'There was a man from the city. He said they can’t be moved now, it’s too late for that. He had a clipboard. He said it as if I’d asked about a parking permit.'],
    ['visitor', 'What I want to know is, does it still count? You said the words over that ground. I was there. Is it still holy if it’s the bottom of the sea?'],
    { choices: [['Dennis isn’t in the ground. He’s with God.', 'god', 'a'], ['It counts.', 'counts'], ['I don’t know any more.', 'dont', 'h']] },
    { label: 'god' }, ['visitor', 'Yes.'], ['visitor', 'Yes, you said that at the funeral.'], ['inner', 'I had. I’d said it in the same voice.'], { goto: 'end' },
    { label: 'counts' }, ['visitor', 'You’re sure.'], ['priest', 'I said it over him. I don’t know who else there is that could unsay it.'], ['visitor', 'No.'], ['visitor', 'No, that’s right. Nobody’s unsaid it.'], { goto: 'end' },
    { label: 'dont' }, ['visitor', 'You always used to know.'], ['priest', 'I always used to say so.'], ['visitor', 'He had every jar in that shed labelled. Thirty-one years. He couldn’t stand not knowing what a thing was.'], ['visitor', 'Thank you for not telling me a story, Father. I’ve heard enough of those this week.'],
    { label: 'end' }, ['visitor', 'Would it be all right if I went in and sat down?'], ['priest', 'It’s dark in there. I’ve put the candles out.'],
    ['visitor', 'That’s all right. I don’t need you to say anything. I’d just like to sit where I sat when we buried him.'], ['inner', 'I told her it was open. It had always been open. That was the only part I’d never had to work at.'],
  ],
  // Nineteen, holding a road, against what they haven't said
  soldier: [
    ['soldier', 'Road’s closed, Father.'], ['priest', 'Who are you holding it against?'], ['soldier', 'It doesn’t say. Hold the road. That’s the whole order. I’ve looked on the back.'],
    { choices: [['Is it loaded?', 'gun'], ['Where are you from?', 'from']] },
    { label: 'gun' }, ['soldier', 'There’s one shell in there. I worked it out, I had nothing else to do. If I fired it at the sea, I’d hold it back for about a second.'], ['priest', 'And then?'], ['soldier', 'And then I’d be out of shells.'], { goto: 'nan' },
    { label: 'from' }, ['soldier', 'Up the coast. You wouldn’t know it.'], ['soldier', 'Nobody will, now. They read it out on Tuesday. They do the names at breakfast, between the duty list and the weather.'], ['priest', 'I’m sorry.'], ['soldier', 'I just carried on with my toast. I keep thinking about that.'],
    { label: 'nan' }, ['soldier', 'Here. My nan’d kill me if I let a priest walk past. Would you do the thing? With the hand.'],
    { choices: [['Bless him.', 'bless', 'a'], ['I’m not sure it works any more.', 'hand', 'h']] },
    { label: 'bless' }, ['inner', 'He took his helmet off for it. It had left a line right across his forehead.'], ['inner', 'My arm knew the way. It had done it ten thousand times, and it didn’t ask me.'], ['soldier', 'Thank you, Father. Do you get anything back from it, or does it only go one way?'], ['priest', 'Only one way.'], { goto: 'end' },
    { label: 'hand' }, ['soldier', 'Nor does this.'], ['inner', 'He gave the tank a pat, as if it were a cow.'], ['soldier', 'Do it anyway. I won’t tell if you don’t.'], ['inner', 'So I did it, and neither of us believed in it, and he stood up a bit straighter.'],
    { label: 'end' }, ['soldier', 'Listen. I can’t let you through on the road. But there are steps back there, under the wall. They go down to the old towpath.'], ['soldier', 'I’ve been told to hold a road. Nobody’s said a word to me about a path.'],
  ],
  // He used to survey the coast. He told them
  beggar: [
    ['beggar', 'If that’s a leaflet I’ll need something dry to read it on.'], ['priest', 'I don’t have any left.'], ['beggar', 'Then sit down, you’re in my light.'],
    ['beggar', 'Nine years I’ve had these steps. This morning a man in a very good coat sat down next to me and asked how you start.'], ['beggar', 'I said, well, first you lose the house. He said, done that. He was almost proud. I think he’d expected it to be harder.'],
    { choices: [['God hasn’t forgotten you.', 'myst', 'a'], ['What did you do, before?', 'before'], ['I’ve stopped believing in Him.', 'stop', 'h']] },
    { label: 'myst' }, ['beggar', 'Oh, I know He hasn’t. Perfect memory. It’s all written down, isn’t it?'], ['beggar', 'No, what I wonder about is whether He’s sorry.'], ['inner', 'I had a line for most things. I went looking for one for that, and there was nothing there.'], { goto: 'end' },
    { label: 'before' }, ['beggar', 'I was a surveyor.'], ['beggar', 'Coastal.'], ['beggar', 'I wrote them a report about it. It was a good report. It had a map, with the wet part coloured in.'], ['priest', 'What did they say?'], ['beggar', 'They said the blue was too much.'], ['inner', 'He wasn’t bitter. He might have been telling me about a horse that lost.'], { goto: 'end' },
    { label: 'stop' }, ['beggar', 'When was this?'], ['priest', 'Monday.'], ['beggar', 'Monday. And you’ve still got the collar on.'], ['priest', 'I don’t have another shirt.'], ['inner', 'He had a very big laugh. People turned round. Then he moved his blanket up, and I sat down.'], ['beggar', 'You’ll be all right. It’s not so bad, down here. People stop asking you things.'],
    { label: 'end' }, ['beggar', 'Go on, if you’re going. It’s all downhill from here.'],
  ],
  // He wants somebody to be sorry
  protester: [
    ['protester', 'You with them, or with us?'], ['priest', 'I’m on my way down to the sea.'], ['protester', 'So’s everybody, mate. That’s what we’re protesting.'],
    ['priest', 'What does your sign say?'], ['protester', 'It said SHAME ON YOU. The bottom half’s run.'], ['protester', 'It just says SHAME now. I’ve had a lot more people stop and talk to me since.'],
    { choices: [['Shouting won’t turn it back.', 'anger', 'a'], ['What do you want them to do?', 'list'], ['Are you frightened?', 'fear', 'h']] },
    { label: 'anger' }, ['protester', 'No. What’ve you been doing about it? Praying?'], ['protester', 'And how’s that going?'], ['inner', 'I thought about it. I must have thought about it for some time, because he gave me half of his sandwich.'], { goto: 'end' },
    { label: 'list' }, ['protester', 'Own up. That’s all. One of them, out on those steps, in the rain, saying: we knew.'], ['protester', 'Somebody wrote it all down for them, years back. Which streets. What year. They put it in a drawer and built apartments.'], ['protester', 'It won’t bring back a brick. I’m not stupid. I’d just like to be drowned by somebody who’s sorry.'], { goto: 'end' },
    { label: 'fear' }, ['protester', 'I was. Then I made a sign.'], ['protester', 'You’re up in that church on your own, aren’t you? In that great big building. I couldn’t do that. I’d lose my mind.'], ['inner', 'He offered me a corner of the banner to hold. I held it for a minute. It was heavier than it looked.'],
    { label: 'end' }, ['protester', 'If you want to get past, one of those crates still moves. The right-hand one.'], ['protester', 'Not the left. Martin’s asleep on it.'],
  ],
  // Eleven hours in a helmet
  riot: [
    ['riot', 'I said keep moving, Father.'], ['priest', 'Where to?'], ['riot', 'Just moving. That’s all they’ve given us.'],
    { choices: [['What are you guarding?', 'hall'], ['They’re your own people.', 'own', 'h'], ['God be with you.', 'bless', 'a']] },
    { label: 'hall' }, ['riot', 'Town hall.'], ['priest', 'Who’s in it?'], ['riot', 'Nobody. They all went up to the reservoir on Sunday, in a minibus.'], ['riot', 'They don’t know that. And we’re not supposed to.'], { goto: 'end' },
    { label: 'own' }, ['riot', 'My brother’s over there. Blue jacket. The loud one.'], ['riot', 'He keeps looking along the line, trying to work out which one’s me.'], ['priest', 'You could lift the visor.'], ['riot', 'And then what do I do?'], { goto: 'end' },
    { label: 'bless' }, ['riot', 'What, just me?'], ['inner', 'I looked along the line. They were all looking straight ahead, and they were all listening.'], ['riot', 'Better not, Father. Then they’d all want it.'],
    { label: 'end' }, ['riot', 'Eleven hours I’ve been in this. You can’t hear a thing in here but yourself breathing.'], ['riot', 'Go on. You can’t stop here. None of us can.'],
  ],
  // Decent, and out of his depth
  officer: [
    ['officer', 'Father! Is that real? The collar? I’ve already had two today who turned out to be on their way to a party.'], ['officer', 'Oh, thank God. Sorry. There’s a man up the lighthouse.'],
    ['officer', 'He went round the cordon in the night. The first we knew of it was the lamp coming on, and that hasn’t been lit since my dad was a boy.'], ['officer', 'I shouted up. He was very polite. He said not to go to any trouble. He’s one of yours. Thomas something.'],
    ['priest', 'I trained with him.'], ['officer', 'Then you’ll know what to say to him.'], ['officer', 'I took the course. They give you a card. You say your name, and you ask him his, and you keep him talking.'], ['officer', 'I’ve told him my name four times.'], ['officer', 'He wants somebody who can talk to him about God. I do traffic.'],
    { choices: [['I’ll go up.', 'yes'], ['I’m not the man you want.', 'sure', 'h'], ['He’s in God’s hands.', 'hands', 'a']] },
    { label: 'sure' }, ['officer', 'No. Well. I’m not either.'], ['officer', 'But you’re the one with the collar, and I’m the one with the whistle, and that’s everybody.'], { goto: 'yes' },
    { label: 'hands' }, ['officer', 'Right. But God doesn’t have a boat out there, and neither do I.'],
    { label: 'yes' }, ['inner', 'I’d lost my faith, and I was going up there anyway. I didn’t have a word for whatever that was.'],
    ['officer', 'When that cliff goes, the tower goes after it. The engineer said an hour.'], ['officer', 'Then he got in his car.'], ['officer', 'The causeway went at four this morning. There’s only the old breakwater left, out past the fish dock, and that’s shut. It’s been shut thirty years.'], ['officer', 'I’m not telling you to use it, Father. I’m telling you it’s shut.'],
    ['officer', 'There’s a megaphone on the harbour wall, if you’d rather. And if he does ask, it’s Colin.'],
  ],
  // The episode's argument, in this game's own telling. The priest never answers him.
  thomas: [
    ['thomas', 'Oh. You came up. Mind the glass, it’s hotter than it looks.'], ['inner', 'He didn’t turn round. He was watching the horizon, the way you’d watch a kettle.'], ['inner', 'I had a sentence ready. I’d carried it up all those stairs. I looked at the back of his head, and I put it down again.'],
    ['thomas', 'I’ve been doing a sum. I wanted somebody to tell me I’d got it wrong.'], ['thomas', 'You remember the plane.'],
    { show: 'plane' }, ['thomas', 'Three hundred and twelve people. Lightning, a long way out, at night. It came down in the sea, and the sea swallowed it up.'],
    { show: 'hall' }, ['thomas', 'There should have been four more. Mother, father, two little ones. They’d eaten something, and they were so ill they gave up their seats.'], ['thomas', 'They went home in a taxi, **furious**. And in the morning they put the radio on.'],
    { show: null }, ['thomas', 'They were mine. My parish. They sat at the front, and people lined up to touch the children. Miracles, in the flesh.'],
    ['thomas', 'And I stood up there and I said it. God put out His hand, and He **saved** them. I said it three times. I had them on their feet.'], ['thomas', 'Nobody mentioned the other three hundred and twelve. **No one dared to ask.**'],
    { show: 'road' }, ['thomas', 'On the Friday they were driving home. A road they drove every day. And somebody came the other way.'], { show: 'verge' }, ['thomas', '**All four.**'],
    ['thomas', 'Same church. Same flowers. Nobody had thought to change them.'], ['thomas', 'The little one had got hold of my ear, on the Sunday. She wouldn’t let go. We’d all laughed.'], ['thomas', 'And their mother would have had a second, with the lights coming. Long enough to think: **but He saved us.**'],
    { show: null }, ['thomas', 'So I stood up there again, and I had **nothing**. Because if that was God on the Sunday, then that was God on the Friday.'],
    ['thomas', 'You can’t have Him for the one and not the other. You can’t say **this** was His hand, and **that** was only a lorry.'],
    ['thomas', 'So I turned it the other way. Suppose He wanted **all** of them. All three hundred and sixteen. And four of them got away, because of a bad supper.'], ['thomas', 'Then He never saved them.'], ['thomas', 'He **missed**.'], ['thomas', 'And He went **back** for them.'],
    ['inner', 'He folded the cloth, and hung it up to dry. Then he went past me to the door.'], { leave: true },
    { show: 'shut' }, ['inner', 'I couldn’t see him any more. The lamp had blinded me. I could only hear him. He sounded just like himself.'],
    { show: 'hill' }, ['thomas', 'I used to do the Ark with the children. There was always one who’d ask about the people outside. The ones **knocking**.'], ['thomas', 'And I’d say, but look who was saved! Look at the giraffes!'], ['thomas', 'He drowned the **world**, and we put it on nursery wallpaper.'],
    { show: 'flock' }, ['thomas', 'Look at a bird. Look at the **work** in it. Nobody takes that much trouble over a thing he doesn’t love.'], ['thomas', 'And He kills it. Every bird. Every dog. Every child that was ever born. He has never **once** let one off.'], ['thomas', 'If a man did that, we’d know what to call him.'],
    { show: 'tree' }, ['thomas', 'And we go through what’s left with a lamp, looking for the one He spared. So that we can say **thank you**.'],
    { show: 'shut' }, { slow: true }, ['thomas', 'God isn’t angry with us.'], ['thomas', 'We didn’t **do** anything.'], ['thomas', 'I think He just **likes** it.'],
  ],
};
// If you go back to them. They say it themselves.
export const AGAIN = {
  soldier: 'The steps, Father. Under the wall. Careful, they’re slippery.', beggar: 'You again. I’ve still got the steps, look.', protester: 'Right-hand crate. Don’t wake Martin.', riot: 'Keep moving, Father.', officer: 'It’s still lit, look. Go on, Father. Please.',
  onlooker: 'That’s Father, from the church on the hill. I said you’d come down.',
};
// On the way up he keeps it to himself. The places are here in case that changes: a line in any of these is said at that point
export const TOWER = {
  wheel: [], up0: [], handle: [], nohandle: ['There’s a socket here for a handle, and no handle.'], upw: [], up5: [], up1: [], up2: [], up3: [], dazzle: [], gate: [], washed: [], lost: [], dockw: [], well: [],
};
// The show stops at Thomas's last line. These few moments carry it to where the next episode begins, with the priest alone at the harbour.
// What happens to Thomas is never shown or described.
export const AFTER = {
  shut: [],
  first: [1.5, 'I called out to him.', 3],
  out: [],
  rail: [2.4, 'He wasn’t there.', 4, 'There was the whole town, with its lights on, and the sea at the bottom step.', 3, 'Thirty years I’d been talking. I stood there, and not one word came.'],
  wind: ['The lamp was running down. It wants winding every few hours. He’d written that on a card, and drawn a little picture of the handle.', 'So I wound it.'],
  shake: ['Then the stairs moved, and I was already running.'],
};
export const ENDING = [
  { shot: 'sinks', lines: ['I don’t remember how I got back. There wasn’t a way to.'], fx: [[.6, 'rumble', .3, .7], [3, 'groan', .2, .6]] },
  { shot: 'lean', lines: ['And the lighthouse, leaning out over the water, like someone trying to catch what you said. It was still lit.'], fx: [[.6, 'rumble', .3, .7], [-3.1, 'collapse', .25, 1.1, .88]] },
  { shot: 'under', lines: ['It went on shining for a while after it went down. It lit the sea from underneath.', 'Then I couldn’t see it any more. Some part of me would like to believe it’s still lit.'], fx: [[.4, 'rumble', 0, .45]] },
];
