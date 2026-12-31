// Chapter seven: everybody. Every word of it. A week's work. Somebody asks him for something every day of it.
export const NAMES = { daniel: 'Danny', walter: 'Walter', ma: 'The boy’s mother', duffel: 'The boy in the duffel coat', nurse: 'The nurse', tom: 'Tom', priya: 'Priya', fiddle: 'The fiddle player', suit: 'The woman with the pencil', joan: 'A woman in two coats', josie: 'Josie', terry: 'Terry', posh: 'A woman choosing a carpet', mum7: 'A woman with two children', barth: 'Bartholomew', voice7: 'The loudspeaker', crowd7: 'Everybody' };
export const INTRO = [
  { shot: 'saw7', lines: ['I’d been there for a month. I was a good carpenter by then.', 'You didn’t have to think about anything. You picked up the next piece of wood.'], fx: [[.6, 'mallet', .2, .8], [1.7, 'mallet', .2, .8], [2.8, 'mallet', .2, .8], [3.9, 'mallet', .2, .8]] },
  { shot: 'tents7', lines: ['People came up out of the water every day. They were each given a tent and a hammer.', 'There were four thousand of us now. The ship was nearly finished. It was going to be ready by **Friday**.'] },
];
export const OFF = [];
export const KEEP = 'Keep working';
export const TANNOY = { mon: 'Good morning, everybody. It’s Monday. It’s going to rain.', tue: 'Good morning, everybody. It’s Tuesday. It’s going to rain, and there’s porridge.', wed: 'Good morning, everybody. It’s Wednesday. It’s going to rain. Would whoever has got the long ladder please bring it back?', thu: 'Good morning, everybody. It’s Thursday. It’s going to rain. There’ll be a fence going up along the front today. It’s for your own safety.', fri: 'Good morning, everybody. It’s Friday.' };
export const DAYS = { mon: ['Everybody cheered. She said it every morning, and we cheered every morning.'], fri: ['She stopped there. We could all hear her breathing. Then she turned the microphone off.'] };
export const TALK = {
  // ================= MONDAY
  mon7: [
    ['clip', 'Good morning! There’s a hole in the side here, and I can see daylight through it. Can you close it up for me by tonight?'], ['priest', 'What with?'], ['clip', 'There are three planks left. They’re all different lengths, and so are the gaps, so measure everything before you cut it. I really can’t give you any more wood.'], ['priest', 'I’ll make it fit.'], ['clip', 'I know you will. You’re the only one I never have to check.'],
  ],
  bags7: [['inner', 'x']], pile7: [['inner', 'x']], saw7: [['inner', 'x']],
  terry1: [
    ['terry', 'You’re the priest, aren’t you? Matthew said.'], ['priest', 'I used to be.'], ['terry', 'I’m Terry. I’m in your row, at the far end. Would you put your name on this for me? It’s for **blankets**. We’ve only got one between three of us, and Kit’s been coughing since Thursday.'], ['priest', 'Has the nurse seen him?'], ['terry', 'She’s the one who said blankets. I’ve been up to the stores twice, and they say that it’s up to John, and I can’t get near John. But if there’s a priest standing next to me, they’ll have to listen.'],
    ['priest', 'You want me to come with you? Now?'], ['terry', 'They shut at five.'], ['priest', 'I’ve got to have this wall done by tonight.'], ['terry', 'I know. I wouldn’t ask, only he’s really not well.'],
    { choices: [['Go with him.', 'go'], ['Keep working.', 'stay']] },
    { label: 'go' }, { tag: 'w_terry' }, ['terry', 'Thank you. Honestly. I didn’t think that you would.'], { goto: 'z' },
    { label: 'stay' }, ['priest', 'Let me get this wall done first. Ask me tomorrow.'], ['terry', 'All right. I’ll come and find you tomorrow.'], { label: 'z' },
  ],
  // ================= TUESDAY
  tue7: [
    ['tiny', 'Are you on the crane with me? Oh, good.'], ['priest', 'I’ve never used one.'], ['tiny', 'It’s easy. The rib goes on this end, and you put sandbags in the basket at the other end, until they weigh the **same**. Then I can lift it up with one hand.'], ['priest', 'What if they don’t weigh the same?'], ['tiny', 'Then it comes down again. So get it right, because I’m the one who stands underneath.'],
    ['tiny', 'There’s a man down at the gate with a sandbag of his own. He’s walked all the way up here with it. They won’t let him in.'], ['priest', 'What does he want?'], ['tiny', 'He keeps asking people how many beds there are.'],
  ],
  kit1: [
    ['nurse', 'Are you strong? I need somebody strong, right now.'], ['priest', 'What’s happened?'], ['nurse', 'It’s Kit, in your row. He can’t get his breath. There’s a doctor up in the bungalows, and she won’t come down to the tents. So I’ve got to get him up to her, and I can’t carry him by myself.'], ['tiny', 'You won’t let go of that rope, will you?'], ['priest', 'Can’t somebody else do it?'], ['nurse', 'I’ve asked six people. They’re all busy.'],
    { choices: [['Tie the rope off, and go.', 'go'], ['Keep working.', 'stay']] },
    { label: 'go' }, { tag: 'w_kit' }, ['priest', 'Tiny, I’ll be ten minutes. I’ve tied it. Don’t stand under it.'], ['tiny', 'All right.'], { goto: 'z' },
    { label: 'stay' }, ['priest', 'I can’t let go of this. Give me an hour.'], { wait: 1.4 }, ['nurse', 'He hasn’t got an hour.'], ['inner', 'She didn’t shout at me. She just went and asked the next man.'], { label: 'z' },
  ],
  // ================= WEDNESDAY
  posh1: [
    ['posh', 'Are you the man with the numbers? Thank goodness. I’ve got four lots of people to put into these four cabins, and they’re all being impossible.'], ['priest', 'What’s the matter with them?'],
    ['posh', 'Well, the Ashworths have paid for the window, and there’s only the one window. The judge won’t sleep next to the bar, because of the noise.'], ['posh', 'And Mrs Vane won’t have the cabin next door to the judge. He sent her brother to prison.'], ['priest', 'Who’s the fourth?'], ['posh', 'That’s the Colonel. He doesn’t mind where he goes. He’s a **labrador**.'], { wait: 2 }, ['priest', 'The dog’s got a cabin?'], ['posh', 'He’s got a basket in it, as well. He’s very old.'],
    ['posh', 'You work it out. Put the names up, and then you can do the numbers.'],
  ],
  door7: [['inner', 'x']],
  names7: [['posh', 'Oh, you **clever** man. Nobody’s cross with anybody.'], ['priest', 'I’ll do the numbers.']],
  box7: [
    ['clip', 'Is that all of them? You are quick.'], ['priest', 'I’ve run out of numbers. That was the last one in the box.'], ['clip', 'No, that’s right. It’s four hundred.'], ['priest', 'Four hundred on this deck.'], { wait: 1.6 }, ['clip', 'Four hundred on the ship.'], ['priest', 'There are four thousand people in those tents.'], ['clip', 'I know how many there are. I’m the one who counts them.'],
    { choices: [['Does John know?', 'a'], ['Do they know?', 'b'], ['What happens to the rest of them?', 'c']] },
    { label: 'a' }, ['clip', 'He drew it.'], { goto: 'z' }, { label: 'b' }, ['clip', 'No. And I’d be very grateful if they didn’t hear it from you.'], { goto: 'z' }, { label: 'c' }, ['clip', 'He says that there’ll be a way, when it comes to it. I’ve decided to believe him.'],
    { label: 'z' }, ['clip', 'I don’t sleep very well, if that’s what you were going to ask me.'],
  ],
  key1: [
    ['cleaner', 'Hello, Father. I thought that was you. I didn’t know you without the collar.'], ['priest', 'You got away! The last time I saw you, you were bringing Jacob his flask.'], ['cleaner', 'That Jacob came and got me. He got everybody in the street up on his roof. I do these cabins now. Nobody’s ever slept in them, but I’ve still got to change the sheets.'],
    ['cleaner', 'Listen. The water got into the bottom row last night. There’s thirty-one people down there with nowhere to lie down, and some of them are only little. And there are all these rooms. I’ve not got a key. **You** have.'], ['priest', 'They’d be found.'], ['cleaner', 'I’d have them out by six, before anybody’s up. I’d mop the floor. Nobody would ever know.'],
    { choices: [['Give her the key.', 'go'], ['Keep working.', 'stay']] },
    { label: 'go' }, { tag: 'w_key' }, ['cleaner', 'God bless you. Am I allowed to say that to you?'], { goto: 'z' },
    { label: 'stay' }, ['priest', 'I’ll ask somebody about it in the morning.'], ['cleaner', 'All right, Father.'], ['inner', 'She knew that I wouldn’t.'], { label: 'z' },
  ],
  // ---------- the evening
  news: [
    ['matt', 'I’ve seen **Bartholomew**.'], { wait: 1.4 }, ['priest', 'Where?'], ['matt', 'Here. He’s been here the whole time. He paints the tar on, up at the front. I said hello, and he went and hid behind a barrel.'], ['priest', 'How did he look?'], ['matt', 'Old. He looks like me. He said that he was sorry, and I didn’t know what for, so I told him that it was all right.'],
    ['priest', 'I went to his church. He’d written all over the walls. He’d written that the water could be **stopped**, and that somebody had told him how to do it.'], ['matt', 'And you believe that?'], ['priest', 'I don’t know. But I read as much of it as I could stand, and I don’t think he was making it up.'], ['matt', 'Then go and ask him. He’s in the last tent, right down at the far end. Nobody’s put theirs next to it.'],
  ],
  tiny7arm: [
    ['tiny', 'Hello! Sit down, if you want to.'], ['inner', 'Somebody had pinned his sleeve up at the elbow. They’d done it very neatly.'], { wait: 1.8 }, ['priest', 'I tied it, Tiny. I did tie it.'], ['tiny', 'I know you did. I watched you do it.'], { wait: 1.4 }, ['tiny', 'There were two lads sitting underneath, having their dinner. So I caught it.'],
    { choices: [['Does it hurt?', 'a'], ['I shouldn’t have gone.', 'b'], ['Kit’s going to be all right.', 'c']] },
    { label: 'a' }, ['tiny', 'My hand hurts. It’s that one, though. It’s the one that I haven’t got.'], { goto: 'z' }, { label: 'b' }, ['tiny', 'Then he’d have died. The nurse told me.'], { wait: 1.4 }, ['tiny', 'I wish that they’d put two people on that rope.'], { goto: 'z' }, { label: 'c' }, ['tiny', 'Is he? Oh, that’s good. I was going to ask you.'], ['inner', 'He meant it. I couldn’t look at him.'],
    { label: 'z' }, ['tiny', 'They’re going to put me on the door. She says that you only need one arm for a door.'],
  ],
  tiny7: [
    ['tiny', 'They’re going to put me on the door on Friday. She says that I’m the right size for it.'], ['priest', 'That’s good.'], { wait: 1.2 }, ['tiny', 'Did they tell you about Kit?'], ['priest', 'Yes.'], { wait: 1.4 }, ['tiny', 'I could have held that rope by myself for a bit. If you’d asked me.'], { wait: 1.6 }, ['priest', 'I know.'],
  ],
  barth7: [
    ['inner', 'He was drawing on a piece of wet cardboard with a nail. When I came in, he covered it up with his arm.'], ['priest', 'Hello, Bartholomew.'], { wait: 1.8 }, ['barth', 'I’m better now.'], ['priest', 'I went to your church. I read the walls.'], ['barth', 'All of it?'], ['priest', 'No. I couldn’t finish it.'], ['barth', 'Good. Don’t.'],
    { choices: [['What did you do?', 'a'], ['It was beautiful.', 'b'], ['Are you all right here?', 'c']] },
    { label: 'a' }, ['inner', 'He looked at his hands. Then he put them under his arms, where I couldn’t see them.'], { goto: 'z' }, { label: 'b' }, ['barth', 'Please don’t say that. There are **people** in it.'], { goto: 'z' }, { label: 'c' }, ['barth', 'I’ve got a job. I paint the tar on. Nobody asks me anything.'],
    { label: 'z' }, ['priest', 'You wrote that the water can be stopped, and that somebody told you how.'], { wait: 2 }, ['inner', 'He nodded.'], ['priest', 'Then tell me. Whatever it is, I’ll do it.'], { wait: 2.4 }, ['barth', 'I can’t. If I tell you, I’ll have to tell you who told **me**. And then I’ll have to tell you what I gave him for it.'], { wait: 1.6 }, ['barth', 'Please go away.'],
    ['inner', 'I could have stayed there and asked him again. I had to be up at six.'],
  ],
  // ================= THURSDAY
  thu7: [
    ['clip', 'I need a fence along the front of the ship by tonight. The wire’s over there, and the nails are in those crates.'], ['priest', 'What’s the fence for?'], ['clip', 'There’s a man down there who’s been telling people things. It’s making them very upset.'], ['priest', 'What’s he been telling them?'], ['clip', 'How many beds there are.'], { wait: 1.6 }, ['clip', 'I did wonder how he’d found that out.'], ['priest', 'It wasn’t me.'], ['clip', 'No. I didn’t think that it was. You’ve never said a word to anybody.'],
  ],
  nail7: [
    ['girl', 'You dropped this.'], ['inner', 'She pushed a nail through the wire to me. It was the girl with the door.'], ['priest', 'Thank you. Are you two all right?'], ['girl', 'We’ve got eleven now. True things. Have you got another one?'], { wait: 2 }, ['priest', 'I’m a bit busy just now.'], ['boy', 'That’s twelve.'],
  ],
  gap7: [
    ['soup', 'Can I just squeeze through? I’ve left the soup on.'], ['priest', 'I’ve got to close this one up now. You’ll have to go round.'], ['soup', 'Round what?'], { wait: 1.8 }, ['inner', 'I held it up against the post, and I started to nail it in. She stood there and watched me. She was still holding the ladle.'],
  ],
  guns1: [
    ['dennis', 'Can I ask you something? What’s in those boxes?'], ['priest', 'Which boxes?'], ['dennis', 'Those long ones. They came up on the lorry last night, and it took two men to lift each of them. I’ve got two hundred people in my soup queue asking me what’s in them. They think that it’s **guns**.'],
    { choices: [['It’s guns, Norman.', 'go'], ['It’s nails.', 'stay']] },
    { label: 'go' }, { tag: 'w_guns' }, ['dennis', 'How many?'], ['priest', 'Twelve, in the one that I opened.'], { wait: 1.4 }, ['dennis', 'Right. Thank you. I’d sooner know.'], { goto: 'z' },
    { label: 'stay' }, ['dennis', 'Only nails?'], ['priest', 'I’ve just opened one. I needed some nails.'], ['dennis', 'Oh, that’s good. I’ll tell them that. They’ll be ever so relieved.'], { label: 'z' },
  ],
  lamps7: [['clip', 'That’s lovely and straight. There’s just the lamps to do. They’re all pointing at the ship. Would you turn them round for me? I want them pointing at the **tents**.'], ['priest', 'You want to be able to see them.'], ['clip', 'It’s so that nobody trips over.']],
  jacob7: [
    ['jacob', 'I thought that was you.'], ['priest', 'Jacob?'], ['jacob', 'You’ve put that up nice and straight.'], ['inner', 'He put his sandbag down in the mud, on the other side of the wire. He’d carried it the whole way.'], ['priest', 'What happened to your wall?'], ['jacob', 'It went on the Thursday. I got them all up on the roof. Old Pell, and the two with the door, and the lady from the third floor.'], ['jacob', 'And then a boat came by, and we got them off, one at a time. So that’s one thing I’ve done.'],
    ['priest', 'Why have you come up here?'], ['jacob', 'I heard that there was a ship. I thought, good, somebody’s done something sensible. And then I counted the tents. And then I found somebody who could tell me how many beds there are.'], { wait: 2 }, ['jacob', 'Did **you** know?'],
    { choices: [['I put the numbers on the doors.', 'a'], ['I’ve been busy.', 'b'], ['What are you going to do?', 'c']] },
    { label: 'a' }, ['jacob', 'So you’ve known since yesterday.'], { goto: 'z' }, { label: 'b' }, ['jacob', 'Yes. I can see that.'], { goto: 'z' }, { label: 'c' }, ['jacob', 'I’m going to tell them. That’s all. They built it. They’ve got a right to know who it’s for.'],
    { label: 'z' }, ['jacob', 'Who’s this John? They talk about him down here as if he was God. Matthew says that the two of you know him.'], ['priest', 'We trained together. He isn’t what he says he is.'], ['jacob', 'Then come round here and **say** so. They’ll listen to me about the beds, because they can count. They won’t listen to me about him. They’d listen to you.'], ['priest', 'I’m not a priest any more.'], ['jacob', 'I never was much of one. I still did the job.'], { wait: 1.6 }, ['priest', 'I’ll come tomorrow. I’ve got to finish this first.'],
    ['inner', 'He looked at the fence. Then he picked up his sandbag.'],
  ],
  // ================= FRIDAY
  matt8: [
    ['matt', 'Can you hear them?'], ['priest', 'I can hear somebody.'], ['matt', 'It’s all of them. They’ve put down their tools. Jacob’s got them counting out loud.'], ['matt', 'John’s down there, too. He’s got those men in the yellow coats standing in a line. I don’t like it. I’m going down there.'], ['priest', 'Matthew, don’t. Think of your hip.'], ['matt', 'A policeman told me to let go of Mary, once. He was ever so polite about it, and I did what I was told. I’ve thought about it every day since.'],
    { wait: 1.2 }, ['matt', 'Jacob’s asking for you. He wants you to tell them about John. What he told us that Christmas. About the other car.'],
    { choices: [['I’ll come now.', 'a'], ['It’s too late for that.', 'b'], ['After this door.', 'c']] },
    { label: 'a' }, ['inner', 'I meant it. I put the hammer down. Then I saw that the top hinge was loose.'], { goto: 'z' }, { label: 'b' }, ['matt', 'It isn’t. That’s why he’s asking.'], { goto: 'z' }, { label: 'c' }, ['matt', 'It’s a door.'],
    { label: 'z' }, ['priest', 'I’ll be down as soon as this is on. It’s got to shut properly, Matthew.'], { wait: 1.6 }, ['matt', 'All right. You finish your door.'], ['inner', 'He wasn’t angry with me. My top button had come undone, and he did it up for me. Then he went down.'],
  ],
  // ---------- afterwards
  coats: [
    ['inner', 'Jacob was lying on his side, next to the sandbag. He’d still got one hand up. He’d been counting.'], { wait: 1.8 }, ['inner', 'Matthew was beside him. He’d got hold of Jacob’s sleeve. He hadn’t let go of it.'], { wait: 2.6 }, ['inner', 'His top button had come undone. I did it up.'],
  ],
  speak: [
    ['john', 'They were **wolves**! They came in among us, and they would have…'], ['inner', 'I could see his mouth moving. You couldn’t hear him, over the sea.'], { wait: 1.6 }, ['inner', 'Then he saw me, and he stopped. He looked at me as if he’d been waiting for me since the night I came. Or he might only have run out of breath.'], { wait: 1.8 }, ['inner', 'Then everybody else turned round to see what he was looking at.'], { wait: 1.8 }, ['inner', 'I’d been there for five weeks. I’d never said anything.'], { wait: 1.6 },
  ],
  // ================= the ones who came down off the roof. They're only here if you got them to the stairs
  daniel7: [
    ['daniel', 'Father? It’s me. It’s Danny.'], ['priest', 'Danny! Did you find your sister?'], ['daniel', 'She was still at the station. She’d fallen asleep on the desk with the microphone on. I had to bang on the glass.'], ['priest', 'What did she say?'], ['daniel', 'She hit me. And then she wouldn’t let go of me for about an hour.'],
    { choices: [['Is she here?', 'a'], ['Did you tell her about the car?', 'b']] },
    { label: 'a' }, ['daniel', 'That’s her on the loudspeaker, in the mornings. She still gets nervous. I go and stand where she can see me.'], { goto: 'z' }, { label: 'b' }, ['daniel', 'I told her that I was sorry about it. She said, “What car?” She’d forgotten all about it.'],
    { label: 'z' }, ['daniel', 'I’d have missed this. I think about that a lot. I’d have missed all of this.'],
  ],
  walter7: [
    ['walter', 'Hello, Father. They’ve got me checking the joints. I’m the only one up here who’s built anything with the sea on the other side of it.'], ['priest', 'Is it any good?'], ['walter', 'It’s very good. It’ll float. I’ve done the sums three times, and then I got one of the lads to do them after me.'],
    { choices: [['Did you tell anybody about the wall?', 'a'], ['How are you sleeping?', 'b']] },
    { label: 'a' }, ['walter', 'I told them all, the first night. I said, I built that sea wall. I wrote down that it would last for fifty years, and I never warned anybody. And a woman in row six got up and gave me her chair.'], { goto: 'z' }, { label: 'b' }, ['walter', 'I still wake up at four. But there’s generally somebody else awake, so we play cards.'],
    { label: 'z' }, ['walter', 'I’ll tell you what I don’t understand, though. It’s the drawings. I can’t find where they’ve put everybody.'],
  ],
  ma7: [
    ['duffel', 'It’s the vicar!'], ['ma', 'He’s a **priest**, love.'], ['duffel', 'You said that you’d be five minutes.'], ['priest', 'I did say that. I’m sorry. I got held up.'], ['duffel', 'For **weeks**?'],
    { choices: [['Did he ever get his breakfast?', 'a'], ['How are you?', 'b']] },
    { label: 'a' }, ['ma', 'He had toast. I burnt it, and he ate three slices.'], { goto: 'z' }, { label: 'b' }, ['ma', 'I’m tired. But I go to sleep now, and then it’s morning. I’d forgotten that it’s supposed to work like that.'],
    { label: 'z' }, ['ma', 'It isn’t gone, you know. I still have bad nights. I go and wake Josie up, and she sits with me until it’s light.'], ['duffel', 'I’m awake as well. I just don’t tell them.'],
  ],
  nurse7: [
    ['nurse', 'Show me your hands.'], ['inner', 'I showed her my hands.'], ['nurse', 'Those want cleaning. Sit down.'], ['priest', 'Are you busy?'], ['nurse', 'I’ve got four thousand people and one tin of plasters. I haven’t stopped since I got here.'],
    { choices: [['Are you managing?', 'a'], ['Do you still think about the locked doors?', 'b']] },
    { label: 'a' }, ['nurse', 'I delivered a baby in row two last night. She came out shouting. So, yes. I’m managing.'], { goto: 'z' }, { label: 'b' }, ['nurse', 'Most nights. Only now I dream that they’re open.'],
    { label: 'z' }, ['nurse', 'It’s the damp that worries me. If people don’t get something dry to sleep under, we’re going to start losing them. There. Keep that clean.'],
  ],
  priya7: [
    ['priest', 'How are you two?'], ['tom', 'We’re fine, thanks.'], ['priya', '**Tom**.'], ['tom', 'We’re not fine. The tent leaks, and I’m the one who put it up.'], ['priya', 'It’s a rule we’ve got. If one of us asks, the other one has to tell the truth.'],
    { choices: [['Have you heard from your friends?', 'a'], ['Does it help?', 'b']] },
    { label: 'a' }, { wait: 1.4 }, ['priya', 'No. When they asked us how many we were, I said five. I know there’s only two of us. I wanted them written down somewhere.'], { goto: 'z' }, { label: 'b' }, ['tom', 'It’s horrible. We were up until three last night.'], ['priya', 'It helps.'],
    { label: 'z' }, ['tom', 'Will you be on the same deck as us, do you know? Nobody’s told us which deck we’re on.'],
  ],
  fiddle7: [
    ['fiddle', 'You never told me how many.'], { wait: 1.6 }, ['priest', 'Do you want me to tell you?'], { wait: 1.6 }, ['fiddle', 'Not today. But I’m going to come and ask you, and when I do, I want you to say it.'], ['priest', 'I will.'],
    { choices: [['Are you still playing?', 'a'], ['How’s your hand?', 'b']] },
    { label: 'a' }, ['fiddle', 'I’m trying to learn a slow one. I’m terrible at it.'], { goto: 'z' }, { label: 'b' }, ['fiddle', 'It’s better. It aches when it rains.'],
    { label: 'z' }, ['fiddle', 'People ask me for a dance. I tell them that I don’t know any.'],
  ],
  suit7: [
    ['suit', 'You’re standing in the queue. It starts back there.'], ['priest', 'Did you ever move that line on your map?'], ['suit', 'I went straight back to the office and moved it. Four streets. Then I wrote to every house that we’d turned down, and I told them that it was our mistake.'], ['priest', 'So did they get their money?'], { wait: 1.6 }, ['suit', 'There wasn’t any money. The office went under on the Monday.'],
    ['suit', 'But a man in row eight has got my letter pinned up in his tent. He says it’s the only time that anybody’s ever said sorry to him in writing.'],
    { choices: [['What’s this queue for?', 'a'], ['Are you all right?', 'b']] },
    { label: 'a' }, ['suit', 'It’s for soup. It used to run out before it got to the back row, so I’ve changed which end it starts from.'], { goto: 'z' }, { label: 'b' }, ['suit', 'I’m better when I’ve got something to count.'],
    { label: 'z' }, ['suit', 'There’s something wrong with their numbers, though. I’ve asked to see the cabin list twice. They keep telling me that it’s being typed.'],
  ],
  joan7: [
    ['inner', 'She was wearing both of the coats, with the red one on top.'], ['joan', 'Did I tell you about her and the goose?'], ['priest', 'You’d only got as far as the vicar’s wife.'], ['joan', 'Then you missed the best bit. I tell it at supper, now. I get about thirty of them. They tell me off if I leave anything out.'],
    { choices: [['How are you managing?', 'a'], ['Are you warm enough?', 'b']] },
    { label: 'a' }, ['joan', 'I’m not very good at it, dear. I still make two cups of tea every morning. So then I’ve got to go and find somebody to drink the other one.'], { goto: 'z' }, { label: 'b' }, ['joan', 'I am now. She always did buy the better coat.'],
    { label: 'z' }, ['joan', 'Here, you have it today. It’s got three sugars in it. That’s how she likes it.'], ['inner', 'I don’t take sugar. I drank all of it.'],
  ],
  josie7: [
    ['inner', 'She was giving out socks. They were all grey.'], ['josie', 'What size are…'], { wait: 1.8 }, ['josie', 'Oh.'], ['priest', 'Hello, Josie.'], { wait: 1.4 }, ['josie', 'I had a whole speech ready for if I ever saw you again. I’ve been practising it.'],
    { choices: [['You can say it, if you want to.', 'a'], ['I’m sorry.', 'b'], ['He was my friend.', 'c']] },
    { label: 'a' }, ['josie', 'I’ve forgotten how it went. It was really good.'], { goto: 'z' }, { label: 'b' }, ['josie', 'I know you are. You said it all the way down the stairs.'], { goto: 'z' }, { label: 'c' }, ['josie', 'He was mine, too.'],
    { label: 'z' }, { wait: 1.6 }, ['josie', 'He was always so nice to me. That’s what I can’t get past. He was being nice to me the **whole** time.'], { wait: 1.4 }, ['josie', 'Do you still see him? When you shut your eyes?'], ['priest', 'Yes.'], ['josie', 'Good. I thought that it was only me.'], { wait: 1.2 }, ['josie', 'You never told me what your favourite colour is.'], ['priest', 'I still don’t know.'], ['josie', 'Well, think about it. I’ve only got grey, but I’m asking everybody anyway.'],
  ],
  // ================= the door
  roof7: [['josie', 'Is there room for some more?'], ['priest', 'How many of you are there?'], ['josie', 'It’s all of us who came down the stairs. I’ve been counting them the whole way up the hill.'], ['inner', 'I counted them in through the door. Then I counted them again.'], { unless: 'w_kit', goto: 'z' }, ['inner', 'There was one more than there should have been. It was Kit. He was walking by himself, and he was only a bit out of breath.'], { label: 'z' }],
  roof7one: [['josie', 'Is there room for one more?'], { wait: 1.6 }, ['inner', 'She held out her hand, and I took hold of it. I didn’t let go of it until she was right inside.'], { unless: 'w_kit', goto: 'z' }, ['inner', 'Kit was behind her. He was walking by himself, and he was only a bit out of breath.'], { label: 'z' }],
  lad7no: [['lad', 'You told me that it was only a story. So I thought, then it’s **our** boat. We’re the ones who built it.'], ['inner', 'He’d been right at the front, next to Jacob. There was a hole in his sleeve, and he kept putting his finger through it.']],
  lad7yes: [['lad', 'You told me that it was true.'], ['inner', 'They’d given him a yellow coat, and a gun. He’d stood in that line with the rest of them. He hadn’t fired his. He wanted me to look inside it, and see that he hadn’t.'], { wait: 1.6 }, ['priest', 'I know I did.'], ['lad', 'You could have **said**.'], ['priest', 'Yes. I could have said.']],
  lad7asked: [['lad', 'I asked you if it was true. You told me to go to sleep.'], ['priest', 'I know.'], ['lad', 'I didn’t go to sleep. I thought about it all night. And then I thought, well, he’d have said, if it was **bad**.']],
  den7no: [['dennis', 'I’ve brought the big pan with me. There’s four thousand people out there, and not one of them’s had their dinner.']],
  den7yes: [['dennis', 'You told me that he was a proper one.'], { wait: 1.6 }, ['priest', 'I know I did.'], ['dennis', 'I used to save him the middle of the **loaf**.']],
  den7asked: [['dennis', 'I asked you if it was true, and you never said. I kept meaning to ask you again.'], ['priest', 'I kept hoping that you would.']],
  clean7: [['cleaner', 'Are you letting people in, Father?'], ['priest', 'Yes.'], ['cleaner', '**All** of them?'], ['priest', 'All of them.'], ['cleaner', 'Then somebody had better show them where the sheets are.']],
  mop7: [['inner', 'There was a mop leaning against the wall, just inside the door. Nobody had moved it. I didn’t move it either.']],
  kids7: [['girl', 'Can we come on? We haven’t got any money.'], ['priest', 'You don’t need any money.'], ['boy', 'I **told** you.'], ['priest', 'Who’s looking after the two of you?'], ['girl', 'I’m looking after him.'], ['boy', 'I’m looking after **her**.']],
  coats7: [['clip', 'Is it all right if we come in?'], { wait: 1.6 }, ['inner', 'There were nine of them, in yellow coats. They’d turned the coats inside out.'], ['clip', 'I did count you. All of you, every night. I want you to know that I did count you.'], { wait: 1.4 }, ['priest', 'Mind the step.']],
  rich7: [['posh', 'We did pay for it, you know.'], ['priest', 'I know you did.'], ['posh', 'I don’t mind where I go. I can stand.'], ['inner', 'She’d brought the carpet. She unrolled it on the wet boards, just inside the door, for whoever was coming in next.']],
  // ================= somebody's still out there. What gets said in the middle of it depends on what he's told them all, the whole way through (see QUOTES)
  room7: [['inner', 'x']],
  // ---------- going out to him. If he's been hiding things from people
  rainc: [
    ['inner', 'There was about a room’s worth of land left, and he was standing in the middle of it.'], { wait: 1.4 }, ['priest', 'Bartholomew. Come inside.'], { wait: 1.6 }, ['barth', 'Do they want me to?'], ['priest', 'Of course they do. They’ve kept you a place.'], { wait: 2 }, ['barth', 'I could hear them from out here.'],
    { choices: [['They didn’t mean it.', 'a'], ['It wasn’t your fault.', 'b'], ['God forgives you.', 'c']] },
    { label: 'a' }, ['barth', 'She did. She used to say good morning to me.'], { goto: 'z' }, { label: 'b' }, ['barth', 'Whose was it, then?'], { goto: 'z' }, { label: 'c' }, ['barth', 'You don’t think that there’s anybody up there. Matthew told me.'],
    { label: 'z' }, { wait: 1.6 }, ['barth', 'He told me about Simon. He said that Simon found out what people wanted to hear, and then he said it to them. John was just the same.'], { wait: 1.8 }, ['barth', 'You’re no different from them.'], { wait: 1.6 }, ['priest', 'I’m trying to help you.'], ['barth', 'So were they.'], { wait: 2.2 },
    ['inner', 'I took hold of his sleeve. He took my hand off it, one finger at a time, and he gave it back to me.'], ['barth', 'Go inside. You’re getting wet.'], { wait: 1.4 }, ['inner', 'Then the water came in over the tops of my shoes.'],
  ],
  // ---------- and if he's told them the truth
  rainh: [
    ['inner', 'There was about a room’s worth of land left, and he was standing in the middle of it.'], { wait: 1.4 }, ['priest', 'Bartholomew. Come inside.'], { wait: 1.6 }, ['barth', 'Do they want me to?'], ['priest', 'No.'], { wait: 2 },
    ['priest', 'Nobody’s going to want the bunk next to yours. There’s a woman in there who’s going to look at you every morning for the rest of your life, and you’ll know what she’s thinking.'],
    { choices: [['I’m not going to tell you that it’s all right.', 'a'], ['I’ll have the bunk next to you.', 'b'], ['I’m frightened of you.', 'c']] },
    { label: 'a' }, ['inner', 'He nodded, very slowly. I think he’d been waiting for somebody not to.'], { goto: 'z' }, { label: 'b' }, ['inner', 'He shook his head, as if I’d got a sum wrong.'], { goto: 'z' }, { label: 'c' }, ['inner', 'He didn’t look surprised.'],
    { label: 'z' }, { wait: 1.6 }, ['priest', 'But I read your walls, and I believe you. It can be stopped, and you know how to do it.'], { wait: 1.4 }, ['priest', 'It’s going to be horrible for you in there. I still think that it’s worth it.'], { wait: 2.8 },
    ['inner', 'He didn’t say anything. But he looked at me. All the time I’d known him, he’d looked just over the top of my head.'], { wait: 2 }, ['inner', 'I turned round, and I started to walk back.'],
  ],
  // ---------- he left him, and then he changed his mind
  late7: [
    ['inner', 'We all stood there, up to our knees in it. You could hear the children crying.'], { wait: 1.6 }, ['mum7', 'You nearly **killed** us.'], ['priest', 'I know.'], ['mum7', 'You told him to shut that door, and we were safe. And then you opened it. For **him**.'], { wait: 1.6 },
    ['priest', 'He knows how to stop it. He’s the only one who does.'], ['posh', 'I don’t care what he knows.'], { wait: 1.4 }, ['soup', 'You could have let him in when he was standing there. You could have left him out there. You didn’t have to do **both**.'], { wait: 2 },
    ['inner', 'I hadn’t got an answer to that. Bartholomew sat down in the water, with his back against the door.'], { wait: 1.6 }, ['mum7', 'Don’t you come near us. Either of you.'], { wait: 1.8 }, ['inner', 'They all went down to the other end.'],
  ],
  socks7: [
    ['inner', 'Nobody said anything. They all moved back from him, a bit further than they needed to.'], { wait: 1.4 }, ['inner', 'The woman from the valley picked up both of her children, and she went and sat down at the other end.'], { wait: 2.6 }, ['josie', 'What size are you?'], { wait: 2 }, ['inner', 'He looked down at his feet.'], { wait: 1.8 }, ['josie', 'I’ve only got grey.'], { wait: 1.6 },
  ],
  // ---------- keeping the door open
  bail7: [
    ['priest', 'Listen to me! We **need** him!'], ['mum7', 'What for?'], ['priest', 'He knows how to stop the water. He wrote it on his walls, and I’ve read it. I should have told you before now.'], { wait: 1.4 }, ['josie', 'How do you know that it’s true?'], ['priest', 'I don’t know. I believe him.'], { wait: 1.8 },
    ['priest', 'He’s the only real hope that we’ve got. So get hold of something, and start **bailing**.'], { wait: 2.4 }, ['inner', 'Nobody moved. Then the woman from the valley got up, and she took the big pan off Norman.'], { wait: 1.2 }, ['mum7', 'Well, don’t just stand there.'], { wait: 1.6 },
    ['clip', 'There’s a pump. It’s under that sheet. We never finished it. It’s supposed to have a handle, and we’d run out of wood.'], ['priest', 'How long has it got to be?'], { wait: 1.4 }, ['clip', 'About as long as the bar on that door.'],
  ],
  bar7: [['tiny', 'If you take that, Father, I can’t lock it again.'], ['priest', 'I know.'], { wait: 1.6 }, ['inner', 'He got hold of the other end, and he helped me lift it down.']],
};
export const AGAIN = { mon7: 'Measure it before you cut it. I really can’t give you any more.', daniel7: 'Did you hear her this morning? She only got nervous once.', walter7: 'If you see the man who did those drawings, I’d like a word with him.', ma7: 'We’re all right. You go and get dry.', nurse7: 'I said keep it **clean**.', priya7: 'It’s still leaking. Thank you for asking.', fiddle7: 'Not today.', suit7: 'It starts back there.', joan7: 'Come at supper time. I’ll start again from the beginning.', josie7: 'Have you thought of one yet?', terry: 'I’m Terry. I’m in your row.', posh1: 'The Ashworths want the window. The judge won’t go next to the bar. And Mrs Vane won’t go next door to the judge.', tue7: 'Same weight at both ends. That’s all there is to it.', tiny7arm: 'Go and get some sleep.', tiny7: 'Go and get some sleep.', news: 'It’s the last tent, right down at the far end.' };
// ================= the jobs
export const FEET = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine' };
export const WALL7 = { measure: 'Measure the gaps', measured: 'Seven feet at the bottom. Then a four and a three. Then a five and a two.', which: 'Which one shall I take?', plank: n => `The ${n}-foot one`, leave: 'Leave it', cut: n => `Cut ${n} feet off it`, how: n => `It was ${n} feet long.`, dont: 'Don’t cut it', cuts: (a, b) => `Now I had a ${a} and a ${b}.`, no: 'It didn’t fit any of the gaps that were left.', wrong: 'I’d cut it wrong. I had to go and ask her for another plank. She gave me one, and she wrote it down.', fits: ['It fitted.', 'That was the second one.', '', 'One more.', ''], done: 'I stood back from it, and it was a wall.' };
export const CRANE7 = { light: 'It was too light. The rib didn’t move.', heavy: 'It was too heavy. The rib shot up, and hit the scaffolding, and came down again.', next: ['', 'The next one’s heavier.', 'This one’s the last. It’s the big one.'], up: ['It went up as if it didn’t weigh anything.', 'He guided that one in with his fingertips.', 'I took hold of the rope, and I held it there. Tiny went underneath, to put the pins in.'] };
export const BAGS7 = { 0: ['The bag with one stripe', 'The one with one stripe'], 1: ['The bag with two stripes', 'The one with two stripes'], 2: ['The bag with four stripes', 'The one with four stripes'], which: 'Which one shall I take out?' };
export const DOORS7 = { which: 'Who’s going in this one?', names: { ash: 'The Ashworths', judge: 'The judge', vane: 'Mrs Vane', dog: 'The Colonel' }, ash: 'No, no. The Ashworths have **paid** for the window.', judge: 'The judge can’t go there. He’d hear the bar.', vane: 'Mrs Vane’s next door to the judge. She’ll scream the place down.', numbers: ['Three hundred and ninety-seven.', 'Three hundred and ninety-eight.', 'Three hundred and ninety-nine.', 'Four hundred. It was the last number in the box.'] };
export const FENCE7 = { guns: ['It wasn’t nails. It was rifles. There were twelve of them, wrapped up in oily paper.', 'I put the lid back on. I was careful about it.'], nails: ['That one was nails.'], shut: ['That was one of them.', 'You couldn’t get through there any more, either.', 'That was the last one. It was very straight.'], lit: [['There were people standing there, in the dark. I hadn’t known. They all put their hands up over their eyes.'], ['There was a man asleep sitting up, with a child across his knees. I’d woken both of them.'], ['I knew how it looked from their side. I’d had one pointed at me, not very long ago.', 'And there was somebody there that I knew.']] };
export const HINGE7 = { shout: ['How many beds are there?', 'And how many of **us** are there?', 'Say it again! Say it so that he can **hear** you!'], crowd: ['Four hundred!', 'Four thousand!'], first: 'It went on straight. I was pleased with it.', bang: ['That wasn’t me. I hadn’t hit anything.'], hush: ['I’d still got the hammer in my hand. I couldn’t hear anybody counting.'] };
// ================= the nights
export const NIGHT = {
  mon: ['I had it finished before the bell. It was a good wall.', 'Terry went up to the stores by himself.', 'There was a bed in our row that night with nobody in it. The blanket was folded up at the end of it.', 'I could hear Kit coughing. I’d told Terry to ask me **tomorrow**.'],
  mon_go: ['They looked at Terry, and then they looked at me, and then they went and got us twenty-two blankets. Terry cried.', 'By the time I got back it was dark, and somebody else was doing my wall. It had to be finished by that night, and I wasn’t there.', 'His name was Alf. He was sixty-eight. He came off the ladder.', 'Nobody told me off. She only asked me if I could start early in the morning, because they were a man **short**.'],
  tue: ['I held that rope until he’d got all four of the pins in. It’s the best one of the three. You can’t see the join.', 'It was very quiet in our row that night.', 'It took me a long time to work out what I was listening for.'],
  tue_go: ['We carried him up the hill on a door. The doctor came out in her slippers. She said that another hour would have killed him.', 'I ran all the way back. I was so **pleased** with myself.', 'My knot had slipped. Tiny had seen it go, and there were people underneath it, so he’d tried to catch it.', 'They had to take his arm off at the elbow.'],
  wed: ['There were nineteen tents in the bottom row when I went to sleep.', 'In the morning there were six.'],
  wed_go: ['All thirty-one of them slept on the green carpet. I was told that one of the children had asked if it was grass.', 'They didn’t wake up in time.', 'There was a bus outside in the morning, with its engine running. It was going down the hill. There isn’t anything **down** the hill.', 'She’d left the mop by the door, and the floor was clean.'],
  terry: ['Terry’s bed was empty. They’d come for him in the night, and they’d had the list with them. His name was at the top of it, and mine was underneath.', 'Somebody had drawn a line through mine.'],
  thu: ['Norman told all of them that it was only nails. He said that you could hear them breathing out.', 'So on the Friday, when they went up to that wire, they weren’t frightened. They took the children with them, so that they could see.'],
  thu_go: ['Norman told them. Some of them decided that they weren’t going to wait.', 'Eleven men went over the wire at two o’clock in the morning, to get to those boxes first.', 'Somebody had already opened them.'],
  bunk: ['I didn’t see it. They’d given me a bunk inside the ship that night. It had a number on the door.', 'Somebody told me that John had asked for me by name. They couldn’t remember which **name** he’d used.'],
};
export const FOUND = { pencil: ['There was a pencil in the sawdust, with somebody’s teeth marks in it. It was Terry’s.'], hands: ['There was a man’s cap by the ladder. Nobody had picked it up.'] };
export const YARD7 = { eve: ['They let us off at six o’clock. I went down to the tents.'], known: ['There were people in those tents that I knew. The last time I’d seen them, they were going down a flight of stairs.'], josie: ['There was a girl at the end of the row, folding up socks. I nearly turned round.'], sea: ['You could see the sea from up there. You didn’t have to look for it any more.'], quake: ['The hill moved. It did that most days. You waited until it had stopped, and then you picked up your tools again.'], down: ['They’d all moved back. Nobody was making a sound.'] };
export const SPEAK = 'Speak';
export const SAID = ['I’ve never been able to remember what it was.', 'I’ve asked people since. They’ve all told me something different.'];
export const WAVE = ['People will tell you that I led them. They weren’t behind me. I was in it. I was only the bit at the front.', 'I felt sorry for the ones in the yellow coats. But you can’t shoot the **sea**.'];
export const STICK = ['Nobody could tell me what had happened to John. I found his stick.'];
export const SPOKE = [
  { shot: 'p_said', lines: SAID, hold: 2 },
  { shot: 'p_wave', lines: ['People will tell you that I led them. They weren’t behind me. I was in it. I was only the bit at the front.'], hold: 3.4 },
  { shot: 'p_ramp', lines: ['I felt sorry for the ones in the yellow coats. But you can’t shoot the **sea**.'], hold: 2.4 },
];
export const DOOR7 = { arm: ['Tiny was on the door. He’d worked out how to lift the bar with one arm.'], open: 'Open it', off: ['It was a good door. It shut perfectly.', 'And then somebody **knocked** on it.'] };
export const TAKE = { saw: 'Cut it', pile: 'Pick up a plank', back: 'Put it back', fit: 'Try it', nail: 'Hammer it', down: 'Put it down', into: 'Put it in the basket', outof: 'Take one out', lift: 'Tell him to lift', name: 'Put a name up', number: 'Put the number up', crate: 'Open it', wire: 'Pick up the wire', post: 'Put it up', lamp: 'Turn it', hinge: 'Get a hinge', hang: 'Hold it on the marks', go: 'Go out to him', door: 'Open the door', hand: 'Kneel down', speak: 'Say something', look: 'Look out', bar: 'Open it', knock: 'Knock', push: 'Push it shut', bail: 'Bail', bar7: 'Take the bar', fit7: 'Put it on', fill7: 'Fill the bucket', pour7: 'Pour it in', wheel7: 'Turn it', grip7: 'Take hold', pump7: 'Pump' };
export const GOAL = { job: 'She’s got a job for you.', measure: 'Measure the gaps in the wall.', wood: 'Fill the gaps. You’ve got three planks.', holding: 'You’re carrying a', gaps: 'The gaps left are', saw: 'There’s a saw on the bench.', terry: 'Somebody wants a word with you.', tiny: 'Tiny’s waiting for you, by the crane.', crane: 'Put sandbags in the basket until it weighs the same as the rib. Then tell Tiny.', rope: 'Hold the rope.', posh: 'Go and see what she wants.', names: 'Work out who goes in which cabin.', numbers: 'Put the numbers on the doors.', box: 'Ask her for some more numbers.', key: 'The cleaner wants a word.', matt: 'Matthew’s waiting for you.', tent: 'Bartholomew’s in the last tent, down at the far end.', nails: 'Find some nails. They’re in the crates.', fence: 'Put the wire up.', bits: ['There are three gaps.', 'There are two gaps left.', 'There’s one gap left.'], norman: 'There’s somebody at the wire.', lamps: 'Turn the three lamps round, to face the tents.', jacob: 'There’s somebody at the wire.', hinge: 'Three hinges. They’re on the box, by the door.', chalk: 'Put it where the chalk marks are.', hammer: 'Four nails in each.', matt8: 'Matthew wants you.', open: 'Open the door.', down: 'Go down to them.', kneel: 'Go to him.', go: 'Go.', knock: 'There’s somebody at the door.', barth: 'Find Bartholomew.', back: 'Get back to the ship.', home: 'Take him back to the ship.', knocking: 'Somebody’s knocking.', push: 'Get the door shut.', pump7: 'Keep it going.', fix7: ['The pump needs a handle. The bar’s by the door.', 'Put the bar on the pump.', 'Hammer the pin in.', '', 'Put some water in the top of it. There’s a bucket.', 'Pour it in the top of the pump.', 'Three wheels, on the wall. Only one of the pipes goes outside.', 'Get hold of the handle.'] };
export const QUESTS = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', eve: 'Wednesday evening', thu: 'Thursday', fri: 'Friday', after: '', wave: '', hold: 'The door', rain: '', shut: '', flood: '', home: '' };
export const END = { short: 'This follows the last episode of Gospels of the Flood, in new words. The endings are this game’s own. Hear the real thing, for free, at ', sub: 'The end', text: 'This chapter follows “Here Comes the Flood”, the seventh and last episode of Gospels of the Flood, in new words. The working week, Terry, the four hundred beds, the knocking and all of the endings are this game’s own. It was made by somebody who loved it, and it isn’t a patch on the real thing. Hear that, for free, at ' };
export const NARRATION = [];
// ================= the man who isn't knocking
// What they say about him, with him standing there. Only the people he really said it to, and only what he really said. The last one in each list is for when there's nothing else
export const QUOTES = {
  c: [['guns1', 'dennis', 'That’s what you said about those boxes. You told me that it was only **nails**.'], ['asklad', 'lad', 'You told me that John’s story was true. You looked right at me, and you told me that it was true.'], ['askden', 'dennis', 'You told me that John’s story was true, as well.'], ['lad2', 'lad', 'You told me that they wouldn’t leave us in there. And then they left us in there.'], ['kids', 'girl', 'You said that God was watching over us. That’s a nice thing. It isn’t a true thing.'], ['walter', 'walter', 'You told me that I couldn’t have known about that wall. I’d just **told** you that I knew.'], ['', 'soup', 'You put the numbers on those doors. You knew how many beds there were, and you never told us.']],
  h: [['guns1', 'dennis', 'I asked him what was in those boxes, and he told me that it was guns. Nobody else would tell me.'], ['asklad', 'lad', 'I asked him if John’s story was true, and he told me that it wasn’t. I didn’t want him to. But he told me.'], ['askden', 'dennis', 'I asked him if John’s story was true, and he told me that it wasn’t. I didn’t want him to. But he told me.'], ['kids', 'girl', 'He told us a true thing. He’s the only grown-up who did.'], ['suit', 'suit', 'I asked him if I’d done something wrong, and he told me that I had. Everybody else was so kind about it.'], ['fiddle', 'fiddle', 'He told me to stop playing. He was right.'], ['', 'josie', 'Simon always told me what I wanted to hear. Father’s never done that.']],
};
export const ROOM = {
  start: [['inner', 'Then it went quiet. I stood there with my hand on the door, and nobody knocked.'], { wait: 2.2 }, ['tiny', 'There’s still a man out there.'], ['priest', 'Then let him in.'], ['tiny', 'He isn’t knocking. He’s just standing there in the rain. He hasn’t got any shoes on.'], { wait: 1.4 }, ['priest', 'What does he look like?'], ['tiny', 'He’s got tar all over his hands.'], { wait: 1.8 }, ['priest', 'It’s **Bartholomew**.'], { wait: 1.4 },
    ['soup', 'Is he the one in the last tent?'], ['mum7', 'No. Not **him**.'], { wait: 1.2 }, ['inner', 'I’d heard that voice before, through the window of a car. She was sitting against the wall, with two children asleep on her coat. One of them had only got one shoe on.'], ['mum7', 'You’re not bringing him in here.'], ['posh', 'Why? Who is he?'], ['mum7', 'He was our priest, down in the valley. Ask anybody who got out of there.'], ['inner', 'It went round the whole of the room. “Not him. Not **him**.”'],
    { wait: 1.2 }, ['girl', 'What did he do?'], { wait: 1.8 }, ['inner', 'Nobody would tell her. They all looked at me.']],
  c: [['priest', 'It’s nothing for you to worry about.'], ['mum7', 'Don’t tell her **that**.']], h: [['priest', 'He hurt some people. They died.'], { wait: 1.6 }, ['girl', 'Is that true?'], ['priest', 'Yes.'], { wait: 1.2 }, ['posh', 'And you want to let him **in**?']],
  ask: [['He hurt some people. They died.', 'h'], ['Nothing. He’s been ill, that’s all.', 'c']], tip: { h: [['girl', 'Is that true?'], ['priest', 'Yes.'], { wait: 1.2 }, ['mum7', 'Thank you.']], c: [['mum7', 'Don’t tell her **that**.']] },
  so: { c: [['soup', 'So what is it that you’re not telling us **now**?'], { wait: 1.6 }], h: [['tiny', 'I think that we should let him say.'], { wait: 1.2 }] },
  end: [['inner', 'Bartholomew knew how to stop the water. He was the only person alive who did, and I was the only person in that room who knew it.'], { wait: 1.6 }, ['tiny', 'What do you want me to do, Father? I can’t stand here with it open.']],
  what: [['Go out and get him.', 'go'], ['Leave him.', 'leave'], ['Keep the door open.', 'open']],
  go: { c: [['priest', 'I’m going out there to get him.'], ['tiny', 'I’ll keep it open for you. I promise.']], h: [['priest', 'I’m going out there to get him.'], ['tiny', 'Be quick, then.']] },
  leave: [['priest', 'Shut the door.'], { wait: 1.8 }, ['tiny', 'Are you sure?'], { wait: 1.6 }, ['inner', 'He waited for a bit, in case I said anything else. Then he put the bar down.']],
  open: [['priest', 'Leave it open. Leave it open until he comes in.'], ['tiny', 'The water’s nearly up to the step.'], ['priest', 'I know it is.']],
};
export const BACK = 'Go back to the door';
export const FIN = { p_table: 'Room for one more', p_socks: 'Grey socks', p_late: 'Nobody sat with us', p_sunk: 'A good door', p_wood: 'Only the wood', p_raft: 'They all want me to', p_under: 'No different from them' };
// the last thing he has to say about it, on the card
export const LAST = {
  p_table: 'It was the first morning without any rain. He’s going to show us what to do about the water. He wanted to finish the game first.',
  p_socks: 'Nobody will talk to him yet. But he’s in here, and he’s warm, and he knows how to stop it.',
  p_late: 'He knows how to stop it. But they all nearly drowned because of the two of us, and nobody will do anything that he says.',
  p_sunk: 'He was right outside the first time that he knocked. If I’d opened it then, we could have shut it again.',
  p_wood: 'Without him, it might never stop raining. The food won’t last very long. After that, all we’ve got is the wood.',
  p_raft: 'I’d lied to them too many times for them to believe me about him. Now there’s nobody on that ship who knows that it can be stopped.',
  p_under: 'I told people what they wanted to hear. So did Simon, and so did John. When I needed them to believe me, they’d stopped.',
};
export const RAIN7 = { gone: ['I looked back once. I couldn’t see him for the rain.'], shut: ['They’d shut the door.'], two: ['After a while, I could hear that there were two of us walking.'], none: ['Nobody answered.'], hear: ['I could hear them all in there. Somebody was telling the children that it was only the **wind**.'], under: ['Simon and John were there already.', 'They’d kept me a place.'] };
export const SHUT7 = {
  first: ['Somebody knocked. I thought that somebody knocked.'], nails: ['dennis', 'That’s only nails, Father. They work loose.'], no: [['clip', 'There’s nobody there. It’s only the wood. It does that.'], ['posh', 'He’ll have found somewhere to go. They always do.'], ['tiny', 'I’m not allowed to open it. I’m sorry.'], ['boy', 'Is there somebody out there?'], ['girl', 'No. Go to sleep.']],
  over: ['It had stopped.'], float: ['Then the floor moved. It went one way, and then it came back again.'],
  heard: ['Somebody knocked.'], josie: ['josie', 'That’s him. Aren’t you going to open it?'], quiet: ['josie', 'He’s not knocking as hard.'], gone: ['josie', 'He’s stopped knocking.'],
  in: ['He was standing right up against it. He came in with the sea.'], shove: [['tiny', 'Push! Everybody **push**!'], ['dennis', 'It won’t go!'], ['', 'Somebody got in next to me, and put his shoulder against it. It was him.']], done: ['It shut.'], bar: ['tiny', 'It’s shut now, Father.'], help: 'I know. Help me with the bar.', nobody: ['There wasn’t anybody there.', 'There was only the sea. It had been leaning on that door the whole time.'], push: [['tiny', 'Push! Everybody **push**!'], ['dennis', 'It won’t go!'], ['clip', 'Somebody get on that pump!'], ['lad', 'It hasn’t got a **handle**!']], last: ['It was a good door. It wouldn’t shut.'],
};
export const FLOOD7 = {
  close: 'Close it', keep: 'Keep it open', let: ['I let go of it.'],
  rounds: [['posh', 'It’s coming in! It’s all over the carpet!', 9], ['clip', 'That’s over the step now. Please, would you shut it?', 7.5], ['dennis', 'It’s getting into the stores! That’s everything we’ve got to eat!', 6.2], ['mum7', 'I’ve got two children here! Shut the **door**!', 5], ['tiny', 'Father, I can’t hold it!', 4], ['boy', 'I don’t like it!', 3.2], ['crowd7', 'Shut it! Shut it!', 2.5], ['crowd7', 'Shut it! **Shut** it!', 2.1]],
  mob: ['“You knew about the beds! You knew, and you never **said**!”', '“Get him out! Put him out there with him!”'], out: one => ['“I’m sorry, Father,” Tiny said. “They all want me to.”', one ? 'He picked me up with the arm that he’d got left. He was very careful about it.' : 'He picked me up as if I was one of those sandbags. He was very careful about it.'],
  fix: { dry: ['It went up and down, and nothing came out.', ['knows', 'It’s only sucking air. It’s been standing there dry. You’ll have to put some water in the top.'], ['mum7', 'You want us to put water **in** it?'], ['knows', 'Just the one bucket. You’ll get it back.']], inside: [['posh', 'It’s coming out in **here**!'], ['knows', 'It’s going up the wrong pipes. Shut those two, and open the one that goes outside.']], out: [['dennis', 'That’s it! It’s going out!'], ['mum7', 'Then get over here and **push**.']] },
  worry: [['boy', 'I can’t feel my feet.', 40], ['girl', 'I’ve put him up on the boxes.', 80], ['soup', 'It’s up to my knees. Please be quick.', 125]],
  pump: { 3: ['dennis', 'That’s it! Keep it going!'], 8: ['boy', 'It’s going down! It’s going **down**!'], 12: ['clip', 'It’s coming back up. It’s coming in faster than we can get it out.'], 17: ['soup', 'I can’t. I can’t feel my arms.'], 21: 'They stopped, one at a time.', 25: 'Then there were only the two of us.' },
  she: ['She stopped. She was looking at something behind me.'], him: ['He’d walked in by himself.', 'Nobody was pumping, and I could see the step again.', 'He didn’t say anything. He looked straight at me, and he smiled.'],
};
