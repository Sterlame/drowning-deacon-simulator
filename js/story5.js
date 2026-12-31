// Chapter five: Matthew. Every word of it. The same rules as story2.js.
// In the memories the player is Matthew, so 'matty' is whoever is on the left. Mary is never seen from the front.
export const NAMES = { pryce: 'Mr Pryce', cook: 'A man with a ladle', lad: 'The lad next door', old: 'An old man, facing the wall', matt: 'Matthew', matty: 'Matthew', mary: 'Mary', pc2: 'A constable', b1: 'The man in number one', b2: 'The man in number two', b3: 'His brother', b5: 'The man in number five' };
export const INTRO = [
  { shot: 'tray', lines: ['The police asked me whether I’d killed him, and I said yes. I think they’d been expecting it to take all night.', 'They took my lamp, my collar and my scarf. A man wrote it all down. “One collar,” he wrote. “White. One scarf. Red.”'], fx: [[6.4, 'metal', 0, .3, 700]] },
  { shot: 'gaol', lines: ['They sent me to the prison. It was the only building on that side of the city that was still above the water. The prisoners all thought that was very funny.'] },
  { shot: 'bunk', lines: ['I had killed my friend, and I slept like a child. I’d like somebody to explain that to me.'], hold: 1 },
];
export const TALK = {
  // ---------- day one
  pryce1: [
    ['pryce', 'You’re the priest who killed a man.'], ['priest', 'Yes.'], ['pryce', 'We had a chaplain here. He left on Thursday. He told me that he’d been **called**.'], ['inner', 'I thought he was making a joke, so I laughed. He hadn’t been.'],
    { choices: [['How many of you are left?', 'a'], ['What happens if the water gets here?', 'b'], ['I won’t be any trouble.', 'c']] },
    { label: 'a' }, ['pryce', 'Nine officers, and sixty prisoners. I’ll let you do that sum on your own.'], { goto: 'z' }, { label: 'b' }, ['pryce', 'Then I’ve got sixty men behind locked doors, and nine of us with keys. I’m trying not to think about it.'], { goto: 'z' }, { label: 'c' }, ['pryce', 'No. It’s the ones who are no trouble that I have to keep an eye on.'],
    { label: 'z' }, ['pryce', 'My wife’s in a school hall, on a camp bed, and I’m in here, getting you your breakfast. I’d like you to think about that every now and then.'], ['pryce', 'You’re in number three, along there. Mind the old man. He doesn’t talk.'],
  ],
  old1: [
    ['priest', 'Hello.'], { wait: 1.5 }, ['old', 'The top bunk’s yours. It leaks.'], ['priest', 'They told me that you don’t talk.'], ['old', 'I don’t talk to **them**.'], ['old', 'What did you do, then?'],
    { choices: [['I killed a man.', 'a'], ['I’m a priest.', 'b'], ['What did you do?', 'c']] },
    { label: 'a' }, ['old', 'Did you?'], ['inner', 'He still didn’t turn round. But he moved his feet, so that I could get past.'], { goto: 'z' }, { label: 'b' }, ['old', 'They don’t lock you up for that. I’d have been in here years ago.'], { goto: 'z' }, { label: 'c' }, ['old', 'I went shopping.'], ['inner', 'I thought that he was making fun of me.'],
    { label: 'z' }, ['old', 'I’ve been wanting to ask somebody something. And you’re a professional.'], ['priest', 'Ask me.'], ['old', 'Praying. Does it **work**?'], { wait: 1.5 }, ['inner', 'Nobody had ever asked me that straight out. I opened my mouth to answer, and a bell rang, and I was let off.'], ['old', 'That’s the yard. You’d better follow the others.'],
  ],
  lad1: [
    ['lad', 'Hands behind your back. Don’t look at the tower.'],
    ['lad', 'You’re him! You’re the vicar who killed that fella!'], ['priest', 'I’m a priest.'], ['lad', 'And he was one as well, wasn’t he? The other one?'], ['priest', 'He was a friend of mine.'], ['lad', 'Nice one.'], ['inner', 'I don’t think that he meant it the way it came out.'],
    { choices: [['What are you in for?', 'a'], ['How long have you got left?', 'b'], ['Are you sorry for what you did?', 'c']] },
    { label: 'a' }, ['lad', 'I nicked a van.'], ['lad', 'It was a really **good** van.'], { goto: 'z' }, { label: 'b' }, ['lad', 'Eight months. I’ll be out in the spring.'], ['inner', 'We both looked at the wall. There was a tide mark on it already.'], { goto: 'z' }, { label: 'c' }, ['lad', 'It was only a van.'],
    { label: 'z' }, ['lad', 'They’re going to move us somewhere else. My brother told me. They’ve got to, it’s the law. They can’t just…'], { wait: 1.5 }, ['lad', 'They’ve **got** to.'],
  ],
  cook1: [['cook', 'It’s porridge, or it’s porridge.'], ['priest', 'I’ll have the porridge.'], ['cook', 'Good choice. That’s the last of the milk, so say when.'], ['cook', 'You’re in with the old man, aren’t you? Take one up to him. He’ll tell you that he’s already eaten. He hasn’t.']],
  matt1: [
    ['old', 'I’ve already eaten.'], ['inner', 'He ate it standing up. Then he washed the bowl, and he hummed while he was doing it.'], ['inner', 'I knew that tune. I’d stood next to it at a sink for six years.'], { wait: 2 }, ['priest', 'Matthew?'], { wait: 2 },
    ['matt', 'Oh, no.'], ['matt', 'Oh, it’s **you**. Oh, look at the state of you.'], ['inner', 'He got hold of me with both hands. They were still wet.'], ['priest', 'You left us. You went off to get married. We all put in for a present.'], ['matt', 'It was a toaster. It was a very good toaster.'],
    { choices: [['What was her name?', 'a'], ['Were you happy?', 'b'], ['We prayed for you.', 'c']] },
    { label: 'a' }, ['matt', 'Mary. I know. A priest who left to marry a Mary. We’d heard all of the jokes.'], { goto: 'z' }, { label: 'b' }, ['matt', 'Every day. I used to stop in the middle of things, and **check**.'], { goto: 'z' }, { label: 'c' }, ['matt', 'Did you? She’d have liked that. She’d have wanted to know exactly what you asked for.'],
    { label: 'z' }, ['priest', 'Tell me about her.'], ['matt', 'It isn’t a very long story.'], ['matt', 'There was a library on Harbour Street. I only went in to get out of the rain.'],
  ],
  after1: [['matt', 'We had nineteen years.'], ['matt', 'She never did let me off that fine.']],
  // ---------- the library, on Harbour Street
  mary1: [
    ['mary', 'You’ve got that one out again.'], ['matty', 'I’m sorry?'], ['mary', '“Bees and How to Keep Them.” That’s the fifth time. Nobody’s ever taken it out twice.'], ['inner', 'I looked round to see who it was. She was up a ladder with her back to me, putting away the encyclopaedias.'], ['mary', 'Your bookmark hasn’t moved since March.'],
    { choices: [['I came in to get out of the rain.', 'a'], ['I’m a very slow reader.', 'b'], ['I come in for the company.', 'c']] },
    { label: 'a' }, ['mary', 'It wasn’t raining the other four times.'], { goto: 'z' }, { label: 'b' }, ['mary', 'It’s mostly pictures.'], { goto: 'z' }, { label: 'c' }, ['mary', 'But there’s nobody in here. There’s only…'], { wait: 2 }, ['mary', '**Oh.**'],
    { label: 'z' }, ['mary', 'Well, go on, then. Go and find me something good. Something you’d read if you thought that nobody was looking.'], ['mary', 'And bring it here and show me. I’ll know if you’re fibbing.'],
  ],
  murder: [['mary', 'The vicar did it.'], ['matty', 'Have you read it?'], ['mary', 'No. It’s always the vicar.']],
  drowned: [['mary', 'Oh, that’s a sad one. They all drown.'], ['matty', 'You’ve told me the end!'], ['mary', 'It’s called “The Drowned”.']],
  romance: [['mary', 'That’s been put back in the wrong place. That’s a book about plumbing.'], ['matty', 'It was under Love.'], ['mary', 'Well, there is a chapter on it.']],
  mary2: [
    ['mary', 'Can I ask you something? What do you do with your collar, on your day off?'], ['matty', 'I don’t get a day off.'], ['mary', 'No. I didn’t think you did.'], { wait: 1.5 }, ['mary', 'We shut at five. I’m only mentioning it. I’m not doing anything, after five.'],
    ['inner', 'She still hadn’t turned round. The back of her neck had gone pink.'],
  ],
  collar: [['inner', 'I didn’t have anything to mark my place with. So I took off my collar, and I used that.'], { wait: 1.5 }, ['mary', 'You can’t leave that in a library book. You’ll get a **fine**.']],
  // ---------- day two
  pryce2: [
    ['pryce', 'There’s no use looking at me. The pumps need a new part. The part’s in a warehouse, and the warehouse is under the sea.'],
    { choices: [['Why do you stay?', 'a'], ['Let them out.', 'b'], ['Go home to your wife.', 'c']] },
    { label: 'a' }, ['pryce', 'There are four of us now. If I go, then there are three.'], { goto: 'z' }, { label: 'b' }, ['pryce', 'And where would they **go**? There’s water on every side of us. You’re on an island, Father.'], { goto: 'z' }, { label: 'c' }, ['pryce', 'I’ve carried these keys for twenty-two years. I wouldn’t know how to put them down.'],
    { label: 'z' }, ['pryce', 'They’re doing all right over there, in the good flats. You can see them from your window. They’ve got a man going round with drinks on a **tray**.'],
  ],
  cook2: [
    ['cook', 'It’s bread today. It’s got a bit of blue on it. Blue’s good for you.'], ['priest', 'Is there anything to go with it?'], ['cook', 'There’s the blue.'], ['cook', 'Do me a favour, would you? There’s some of them on your landing who won’t come down, now that the floor’s wet. Take theirs up to them.'],
    ['cook', 'That’s one, two, four and five. And one for the old man, and one for you. It’s six bits, and it’s one each. I’ve counted it twice.'],
  ],
  bread1: [['b1', 'Is it blue?'], ['priest', 'It is, a bit.'], ['b1', 'I’ll have it. Is there any tea?'], ['priest', 'No. I’m sorry.'], ['b1', 'I know there isn’t. I ask them every morning. I’d hate to have given up on the one day that there was some.']],
  bread2: [
    ['b2', 'There’s two of us in here now.'], ['b3', 'I was down on the ground floor. It started coming in under the door, so he budged up.'], ['inner', 'I’d been given one bit of bread for number two.'],
    { choices: [['Give them mine as well.', 'a'], ['Give them one to share.', 'b']] },
    { label: 'a' }, { tag: 'gave' }, ['b3', 'Isn’t that yours?'], ['priest', 'I’ve had mine.'], ['b3', 'He hasn’t, you know.'], ['b2', 'He says that he has. Don’t be rude.'], { goto: 'z' },
    { label: 'b' }, ['inner', 'They broke it in half, on top of a newspaper, so as to catch the crumbs. Then they each tried to give the other one the big half.'], { label: 'z' },
  ],
  bread5: [['b5', 'Leave it on the side, would you? I’m writing to my wife.'], ['priest', 'Is there still a post?'], { wait: 1.2 }, ['b5', 'No.'], ['b5', 'It’s a really good letter, though. I’ve never told her half of this.']],
  lad2: [
    ['lad', 'Ta. Vicar, they wouldn’t just **leave** us in here, would they?'],
    { choices: [['No, they wouldn’t.', 'a'], ['I don’t know.', 'b'], ['I won’t leave you.', 'c']] },
    { label: 'a' }, ['lad', 'You’re meant to be good at this, you lot. That was terrible.'], { goto: 'z' }, { label: 'b' }, ['lad', 'Right.'], ['inner', 'He thanked me for telling him. Then he went and sat down on his bed.'], { goto: 'z' }, { label: 'c' }, ['lad', 'What are you going to do, carry me?'], ['inner', 'He laughed at me. But he’d come a bit nearer.'], { label: 'z' },
  ],
  matt2: [
    { unless: 'gave', goto: 'own' }, ['matt', 'Where’s your bread?'], ['priest', 'I’ve had it.'], ['matt', 'You always were a terrible liar. Come here.'], ['inner', 'He broke his in half, and he gave me the big half, and he thought that I hadn’t noticed.'], { label: 'own' },
    ['matt', 'They’re all saying that you killed a man. I told them not to be so **daft**.'], ['priest', 'It was Simon.'], ['matt', 'What about Simon?'], ['priest', 'I killed Simon.'], { wait: 2.5 }, ['matt', '**Our** Simon? With the bicycle?'], ['inner', 'I told him all of it. It didn’t take as long as I’d thought it would.'],
    ['matt', 'No. No, you cried when we ran over that hedgehog.'], ['priest', 'I’d do it again.'], ['matt', 'Do you know how that sounds?'],
    { choices: [['I mean it.', 'a'], ['I feel perfectly all right.', 'b'], ['I keep waiting to be sorry.', 'c']] },
    { label: 'a' }, ['matt', 'I know you do. That’s a terrible thing to be able to say so **quietly**.'], { goto: 'z' }, { label: 'b' }, ['matt', 'Look at your hands.'], ['inner', 'I looked. They weren’t shaking at all. That was what he meant.'], { goto: 'z' }, { label: 'c' }, ['matt', 'It’ll come. When Mary died, mine took three weeks. It got me in a car park. It was about a lampshade.'],
    { label: 'z' }, { wait: 1.5 }, ['matt', 'Budge up.'], ['inner', 'He sat down next to me. He’d got hold of my sleeve, and I don’t think he’d noticed.'], ['matt', 'I’ll tell you about when I was on my own in that house, shall I? It isn’t the same as what you’ve got. But it’s about the same **size**.'],
  ],
  after2: [['matt', 'They all told me that I had to let go of her. They were very kind about it.'], ['matt', 'And I thought, **you** let go.']],
  // ---------- the house. She is in the next room
  glasses: [['mary', 'Have you seen my other glasses?'], ['matty', 'They’re on the side, love.'], { wait: 3.5 }],
  // ---------- day three
  pryce3: [
    ['pryce', 'Eighteen. Nineteen. No, I’ve already counted him.'], { wait: 1.5 }, ['pryce', 'The other officers have gone. There’s only me, and Norman in the kitchen. And Norman can’t swim.'], ['priest', 'You should go too.'], ['pryce', 'I’m not going to lock the doors tonight. I’ve given it a lot of thought. If anybody ever asks you, I **did** lock them.'], ['pryce', 'There’s a sack of bread on the counter downstairs. I’d be quick, if I were you.'],
  ],
  lad3: [
    ['lad', 'Has it got to the stairs yet?'], ['priest', 'It’s on the second step.'], ['lad', 'There’s eight. I counted them on the way in.'],
    { choices: [['Shall I sit with you?', 'a'], ['Is there anything you want to tell me?', 'b'], ['Eat your bread.', 'c']] },
    { label: 'a' }, ['lad', 'You’ve got to sit on that side, though. This is my side.'], ['inner', 'We sat there until it got dark. He told me everything that had been wrong with the van.'], { goto: 'z' }, { label: 'b' }, { wait: 1.5 }, ['lad', 'It was my mum’s van. She needed it for her work.'], { goto: 'z' }, { label: 'c' }, ['lad', 'It’s gone **blue**.'], ['priest', 'Blue’s good for you.'],
    { label: 'z' }, ['lad', 'If they do come and get us, and it’s in the night, will you bang on the wall? In case I’m asleep?'], ['priest', 'I’ll bang on the wall.'],
  ],
  matt3: [
    ['matt', 'Do you still say your prayers?'], ['priest', 'I’ve been meaning to.'], ['matt', 'I became a priest for the wrong reason, you know. My mum died, and I used to lie there at night, thinking about her down in the ground. I couldn’t stop thinking about what was happening to her.'], ['matt', 'So I’d say my prayers, to drown it out. That’s all that my vocation ever was. I was **humming**.'],
    { choices: [['That’s how it starts for most of us.', 'a'], ['Did it help?', 'b'], ['Do you think that she’s in heaven?', 'c']] },
    { label: 'a' }, ['matt', 'Is it? You might have **told** me.'], { goto: 'z' }, { label: 'b' }, ['matt', 'It did, yes. And then I met Mary, and I found that I didn’t need the noise any more.'], { goto: 'z' }, { label: 'c' }, ['matt', 'I think that she’s in Eastfield Cemetery. I’d love to be wrong about that.'],
    { label: 'z' }, ['priest', 'You still haven’t told me what they arrested you for.'], ['matt', 'Oh, God. The **tuna**.'], ['inner', 'He’d told me about his wife dying, and he’d hardly blinked. He went bright red about the tuna.'],
  ],
  after3: [['inner', 'I laughed until I had to hold on to the bunk. I hadn’t known that I still could.'], ['matt', 'Go on. Go on, laugh. She’d have **howled**.']],
  // ---------- the supermarket
  arrest: [
    ['pc2', 'Stand still! Put down the… Is that all you’ve taken?'], ['matty', 'It’s what was on the list.'], ['pc2', 'It’s four tins of tuna.'], ['matty', 'And the candles.'], ['pc2', 'Sir, we’ve had people in here walking off with **televisions**.'], { wait: 1.5 }, ['pc2', 'I’ve got to arrest somebody. They’ve given me a form to fill in. You’re the only one who hasn’t run away.'],
    { choices: [['I paid for them.', 'a'], ['They’re for my wife.', 'b'], ['All right.', 'c']] },
    { label: 'a' }, ['pc2', 'I can see that you did. There isn’t a box for that.'], { goto: 'z' }, { label: 'b' }, ['pc2', 'Is she at home?'], ['matty', 'Yes.'], ['inner', 'I said yes. I’ve often thought about that.'], { goto: 'z' }, { label: 'c' }, ['pc2', 'Thank you, sir. I’m really sorry. It’s been a horrible week.'],
    { label: 'z' }, ['pc2', 'I don’t know what to write down.'], ['matty', 'Put tuna.'],
  ],
  // ---------- day four
  matt4: [
    ['matt', 'Has Mr Pryce gone?'], ['priest', 'He’s left us the keys.'], ['matt', 'That was kind of him. Where would we go?'], ['inner', 'The water was coming up through the floor below. It hardly made a sound.'],
    ['matt', 'Do you know what I can’t stand? Everybody’s being so **calm** about it. “It’s only nature.” “It comes to all of us in the end.” You’d think it was a bus.'], ['matt', 'I’m not calm. I think that it’s a disgrace. I thought it was a disgrace when it was one woman on a side ward, and I think it’s a disgrace now that it’s everybody.'],
    { choices: [['What good does that do?', 'a'], ['You can’t stop it, Matthew.', 'b'], ['I think so too.', 'c']] },
    { label: 'a' }, ['matt', 'None. None at all. I’m not doing it because it does any **good**.'], { goto: 'z' }, { label: 'b' }, ['matt', 'I know I can’t. I couldn’t stop it the first time. But I’m not going to shake **hands** with it.'], { goto: 'z' }, { label: 'c' }, ['matt', 'Do you? Well, then. That’s two of us.'],
    { label: 'z' }, ['matt', 'If I once say that it’s all right, then I’ve left her there. I won’t do it.'], ['matt', 'So I get up, and I have a wash, and I have my breakfast, if there’s any breakfast. I keep everything just how she’d expect it. That’s me, holding the **door** open for her.'], ['priest', 'And if she never comes?'], ['matt', 'Then I’ll have been very polite.'],
    ['inner', 'Simon had worked all of it out. He’d had an answer for everything. Matthew hadn’t worked out any of it. He was picking the blue off a piece of bread.'], { wait: 2 }, ['matt', 'It’s her birthday today. At least, I think it is. I lost count of the days somewhere in the thirties.'],
  ],
};
export const AGAIN = { pryce1: 'Number three. It’s got a three on the door.', pryce2: 'I don’t know any more than you do.', lad1: 'It had a stereo and everything.', lad2: 'All right, vicar.', cook1: 'You’ve had yours.', cook2: 'It’s one each. I’ve counted it.', pryce3: 'Go on. Go and eat your bread.' };
// what he says to himself, a day at a time
export const COUNT = ['', '', ['Mr Pryce counted forty-one of us. It had been sixty, the day before. Nobody asked him where the others were.'], [], []];
export const YARD = ['They were walking round and round, with their hands behind their backs. There was a gap, next to a lad with red hair.'];
export const BURST = ['The yard door **went**. The whole sea came in behind it.', 'I ran for the stairs. I held the bread up over my head.'];
export const SAFE3 = ['I’d kept it dry. I was so proud of that.'];
export const NOTE3 = ['There was a sack of bread on the counter, and a note. “ONE EACH. PLEASE.”', 'I took three. I’d like it to be known who they were for.'];
export const DAY4 = ['Nobody rang the bell that morning.'];
export const WAKE = [['It was Simon again. I only ever see him from behind.'], ['It was Thomas, that time. I don’t know why it should be. I’d only **left** Thomas.'], ['I said his name, and they both turned round.']];
// the rest of the day, once they've stopped talking. Nobody does anything in it. That's what it's for
export const EVE = [null,
  { sit: ['Nobody tells you about the afternoons.'], queue: ['It was porridge. There wasn’t any milk.'], table: [], again: ['It was porridge again.'], sleep: ['They turned the lights off at nine o’clock. I could hear Matthew humming.'], dream: ['I dreamed about a church. It was at the bottom of the sea, and I was late for it.'] },
  { sit: ['By about four o’clock we’d run out of things to say. It was nice.'], queue: ['Supper was the crusts.'], sleep: ['I could hear the water moving about downstairs. It sounded like somebody looking for something.'], dream: ['I had the dream again. This time I was going the other way.'] },
  { sit: ['There wasn’t any supper. We sat there at supper time anyway, to be polite.'], sleep: ['I’d said that I would stay awake, in case anybody came. I was asleep in about a minute.'], dream: ['I had the dream again. They’d waited for me.'] }];
export const DREAM = { stop: 'Stop him', name: 'Say his name' };
// the memories. Matthew is telling these, so they are in his own voice, with the marks round them
export const LIBRARY = { off: ['“I was forty-four,” Matthew said. “I’d never been late with a library book in my life.”'], shelves: { murder: ['The shelf was marked “Murder”. It was the longest one in the place.'], drowned: ['It was a big blue book with a ship on the front. It weighed about as much as the ship.'], romance: ['It was under L, for Love. I looked round to make sure that nobody was watching me.'] }, again: ['No. Go and try again.', 'You’re getting warmer.'], end: ['“I never went back for that collar,” he said.'] };
export const HOUSE = {
  off: ['“It was a Tuesday,” Matthew said. “They sent me home from the hospital with her shoes in a bag.”'],
  things: { coat: ['Her coat. The bus fare was still in the pocket.'], glasses: ['Her other glasses. She’d been looking for those everywhere.'], tea: ['Half a cup of tea. It was hers. I’d been walking round it for nine days.'], book: ['She used to write in the margins. “No, he didn’t.” “Oh, for God’s sake, Gerald.”'], list: ['A shopping list. BREAD. CANDLES. TUNA. SOMETHING NICE.', 'I put that one in my pocket.'] },
  packed: ['All of it went into two boxes. I’d thought there would be more of her than that.'], bell: ['It was her sister, come for the boxes. I sat on the stairs and kept quiet until she’d gone away.'], back: ['Then I unpacked the lot. I put every single thing back where she’d left it. I put the **tea** back.'], end: ['“I know what you’re thinking,” he said. “I heard her, and I answered her. It’d have been rude not to.”'],
};
export const SHOP = {
  off: ['“I’d still got her list,” Matthew said. “I thought, well, I’ll go and do the shopping.”', '“The front doors were still working. Every time that they opened, the sea came in down one of the aisles. So I waited in the gaps.”'], bread: ['There wasn’t any bread left.'], candles: ['There was one box left. They were birthday candles, pink ones.'], tuna: ['There were eleven tins. I only took four. I didn’t want to be greedy.'], nice: ['I went up and down the aisles for half an hour. There wasn’t anything nice.'], till: ['I left the money on the till. Nobody ever mentions that.'],
  names: { bread: 'the bread', candles: 'the candles', tuna: 'the tuna', nice: 'something nice' },
};
export const LOOK = {
  board: ['WHAT’S ON THIS WEEK. MONDAY, CHOIR. TUESDAY, ANGER MANAGEMENT. Somebody had crossed out the choir.'], keys: ['Mr Pryce had hung up his keys. He’d put them in order, with a label on each of them.'], blanket: ['The lad had gone in the night. He’d folded up his blanket, and he’d left me half of his bread.'], hall: ['You couldn’t see the tables any more. Somebody had still laid them for breakfast.'], line: ['It was only a yellow line. I stood on it anyway.'], tower: ['There was a tower, for the man with the gun. He’d gone home. He’d left his sandwiches.'],
  window1: ['On the other side of the water, they’d got the whole of the top floor lit up. They were all down on their knees, praying. There was a man going round with a **tray**.'], window2: ['The water had come up by a floor. So had the party.'],
  bees: ['It was mostly pictures.'], phone: ['It had been ringing all week. It was people being sorry. I’d put a cushion on top of it.'], tellies: ['There’d been a whole wall of televisions. You could see the shape of where each one had been.'],
};
export const CANDLE = 'Light it';
export const ENDING = [
  { shot: 'candle', lines: ['They’d let him keep one of the candles. It was written down in the book, under his name. “One candle,” it said. “Pink.”', '“Happy birthday, love,” he said.'], hold: 1.5, fx: [[.5, 'match', 0, .8]] },
  { shot: 'landing', lines: ['The water came up another step.'], hold: 2 },
  { shot: 'two', lines: ['“I do love her, you know,” he said. He said it to the water, as though somebody ought to tell it.', 'It didn’t make any difference. I want to be clear about that. So he said it **again**.'], hold: 5 },
];
export const DAYS = ['', 'Day one', 'Day two', 'Day three', 'Day four'];
export const GOAL = {
  warder: 'Speak to Mr Pryce. He’s the one with the list.', cell: 'Go to your cell. It’s number three.', yard: 'Follow the others down to the yard.', fall: 'Fall in next to the lad with red hair.', inside: 'Go back in for breakfast.', food: 'Join the queue for breakfast.', take: 'Take a bowl up to the old man in number three.',
  line: 'Stand on the line to be counted.', fetch: 'Go down and get the bread.', round: 'Give out the bread. Cell', left: 'Bits left:', back: 'Go back to Matthew, in number three.', pryce: 'Speak to Mr Pryce.', sack: 'Get the bread from the counter downstairs.', up: 'Take it back upstairs.', run: 'Get to the stairs!', share: 'Take some to the lad in number four.', last: 'Everybody’s gone. Matthew’s still in number three.',
  pick: 'Find her a good book. There’s murder, the sea, and love.', bring: 'Show it to her. She’s up the ladder.', mark: 'It’s nearly five. Mark your place in the bee book. It’s on the table.', pack: 'Pack up', box: 'Put it in the boxes.', t_coat: 'her coat', t_glasses: 'her glasses', t_tea: 'her tea', t_book: 'her book', t_list: 'her list', door: 'It’s her sister at the door.', unpack: 'Take something out of the boxes.', back_coat: 'Her coat goes on the hook, by the back door.', back_glasses: 'Her glasses go on the side, by the window.', back_tea: 'Her tea goes on the little table.', back_book: 'Her book goes on top of the bookcase.',
  shop: 'Get', till: 'Pay for it. The till’s at the front, by the doors.', dream1: 'Follow him.', dream2: 'Follow him.', dream3: 'Say his name.',
};
export const QUESTS = { library: 'Harbour Street', house: 'Her things', shop: 'Do the shop', dream: 'Asleep' };
export const END = { sub: 'End of chapter five', text: 'This chapter follows “That Sinking Feeling”, the fifth episode of Gospels of the Flood, in new words. Mr Pryce, the lad next door, the books, the boxes and the shopping list are this game’s own. Hear the real thing, for free, at ' };
export const NARRATION = [], OFF = [];
