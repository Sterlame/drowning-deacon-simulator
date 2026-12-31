// Chapter six: John. Every word of it. People in this one ask each other for things, and get answered.
export const NAMES = { dennis: 'Norman', tiny0: 'A very big man', tiny: 'Tiny', clip: 'A woman with a clipboard', soup: 'A girl with a ladle', herald: 'Somebody by the door', john0: 'A man with a stick', john: 'John' };
export const INTRO = [
  { shot: 'dark6', lines: ['It was knocking that woke me up. There were three knocks, and then a gap, and then three more.', 'It was coming through the **wall**.'], fx: [[.8, 'pipeknock', -.5, .8], [5.2, 'pipeknock', -.5, .8]] },
  { shot: 'floor6', lines: ['When we’d gone to sleep, the water was downstairs. It wasn’t downstairs now.'] },
];
export const OFF = [];
export const TALK = {
  // ---------- the cell
  wake6: [
    ['matt', 'That’s the lad. He’s been doing it for ten minutes.'], ['priest', 'Where is he?'], ['matt', 'He’s in the block, through that door at the end. He went to look for a way out while it was still dry, and the doors in there lock by themselves.'], ['priest', 'Why didn’t you wake me?'], ['matt', 'I thought that somebody would come. I kept thinking, any minute now, somebody will come.'], { wait: 1.2 }, ['matt', 'Nobody’s coming, are they?'], ['priest', 'No.'],
    { choices: [['Stay here. I’ll go.', 'a'], ['Can you walk?', 'b'], ['How deep is it in there?', 'c']] },
    { label: 'a' }, ['matt', 'I’ve sat in this cell for a week while other people got up and did things. I’m coming with you.'], { goto: 'z' }, { label: 'b' }, ['matt', 'If I go slowly. If you’ve got to run, then run. Don’t wait for me.'], { goto: 'z' }, { label: 'c' }, ['matt', 'It’s not too bad yet. That door’s been keeping most of it out. It won’t, though, once we’ve opened it.'],
    { label: 'z' }, ['matt', 'You’ll want the keys. Mr Pryce hung them up on the hook at the end of the landing, when he went home. He knew that I was watching him do it.'],
  ],
  // ---------- the block
  fuse: [['inner', 'x']], who6: [['inner', 'x']],
  dennis1: [
    ['cook', 'Oh, thank God. Is there a boat?'], ['priest', 'No. There’s only us.'], ['dennis', 'I came down for a tin of tomatoes, and the door locked behind me. That was at teatime. I’ve been shouting ever since.'], ['priest', 'I’m sorry. We couldn’t hear you. We could only hear the lad.'], ['dennis', 'He’s right down at the far end. He shouldn’t be down here at all, he’s only young.'],
    ['dennis', 'Listen. When that door goes, we won’t get back out the way that you came in. But there’s a hatch in here, in the ceiling. They drop the potatoes through it, from the yard.'], ['priest', 'Can you reach it?'], ['dennis', 'I’ve stood on every shelf I’ve got, and I’m not even halfway. But it’s the only other way out. So I thought that you’d better know.'],
  ],
  tiny1: [
    ['tiny0', 'Hello? Is it the morning?'], ['priest', 'It’s the middle of the night. The prison’s flooding. You need to come out of there.'], ['tiny0', 'I thought that I was dreaming that.'], ['inner', 'He had to turn sideways to get through the door.'], ['tiny', 'Everybody calls me Tiny. What do you need me to do?'], ['priest', 'There’s a boy on the other side of that shutter, and I can’t lift it.'], ['tiny', 'I can lift it. I can’t stand there and hold it up all night, though. You’d better find something to put underneath.'],
  ],
  lad61: [
    ['lad', 'You said that you’d **bang** on the wall! You said, if anybody came for us, you’d bang on the wall!'], ['priest', 'Nobody came.'], { wait: 1.2 }, ['lad', 'I’ve been knocking for two hours. I thought that you’d all gone without me.'], ['priest', 'We wouldn’t have gone without you. Get hold of my sleeve. It’s deep out here.'],
  ],
  late6: [
    ['inner', 'The knocking had stopped. I hadn’t noticed when.'], { wait: 1.6 }, ['inner', 'Tiny had got hold of me round the middle, and he was pulling me back towards the stores. I was shouting at him to let go.'], ['inner', 'He didn’t let go. He told me afterwards that the water had been over the top of that door for some time.'],
  ],
  // ---------- the stores
  stores6: [
    ['dennis', 'That’s it. Up there, in the corner.'], ['matt', 'That’s a very long way up, Norman.'], ['dennis', 'I did tell him.'], ['tiny', 'What’s that noise?'], ['dennis', 'That’s the pump. It’s the only thing that’s kept the water down in here.'],
  ],
  pump6: [
    ['dennis', 'What did you do that for? What have you **done**?'], ['priest', 'We can’t get up to the hatch. So we’ll let the water take us up to it.'], ['dennis', 'I can’t swim!'], ['priest', 'You don’t have to. Get on that crate, and hold on to it.'], ['matt', 'Is this going to work?'], ['priest', 'I don’t know.'],
  ],
  open6: [
    ['pryce', 'Who’s down there?'], ['lad', '**All** of us!'], ['pryce', 'Get hold of my arm, son. That’s it. I’ve got you.'],
  ],
  open6b: [
    ['pryce', 'Who’s down there?'], ['dennis', 'It’s Norman! It’s Norman, from the kitchen!'], ['pryce', 'Get hold of my arm. Don’t look down.'],
  ],
  // ---------- the yard
  pryce6: [
    ['pryce', 'That’s everybody I had left. I let the others out through the gate an hour ago.'], { unless: 'late', goto: 'ok' }, ['pryce', 'Where’s the boy from number three?'], { wait: 2 }, ['inner', 'Nobody answered him. He looked at each of us in turn, and then he looked back at the hatch.'], { label: 'ok' },
    ['priest', 'I thought that you’d gone home.'], ['pryce', 'I did go home. My wife asked me who was looking after the prisoners, and I told her that nobody was. She didn’t say anything. She went and got my coat.'],
    ['pryce', 'There’s a bus. It belongs to some people who are building something, up in the mountains. They’ll take anybody who can work, and they’ve got food.'],
    { choices: [['What are they building?', 'a'], ['Do we have to go?', 'b'], ['Thank you for coming back.', 'c']] },
    { label: 'a' }, ['pryce', 'They wouldn’t tell me. They only asked me how many of you there were, and whether you were strong.'], { goto: 'z' }, { label: 'b' }, ['pryce', 'You can stay here, if you want to. I don’t think that this yard’s going to be here in the morning.'], { goto: 'z' }, { label: 'c' }, ['pryce', 'Don’t thank me yet.'],
    { label: 'z' }, ['pryce', 'I’ve got to put you all on a chain. It’s their rule, it isn’t mine. They say that it’s so nobody gets lost in the dark.'], { wait: 1.2 }, ['pryce', 'I’m sorry. Hold out your hands.'],
  ],
  // ---------- outside, in the rain
  clip1: [
    ['clip', 'Welcome! You must be frozen. Mind your feet, it’s very muddy just here.'], ['matt', 'Will you take these chains off us?'], ['clip', 'At the top, I promise. We had a man walk off the edge last week, in the dark. So now everybody goes up together.'], ['clip', 'It’s along here, and up the slope, and then back along the top. Stay close to one another. And if I blow this whistle, get off the road, because the lorries can’t stop on that mud.'], ['priest', 'What is this place?'], ['clip', 'You’ll see it in a minute. I cried, the first time.'],
    ['inner', 'There were five of us on the one chain. I was fourth, and Matthew was behind me.'],
  ],
  arm6: [['matt', 'I’ve got to stop. It’s my hip.'], ['priest', 'We can’t stop. They’re still walking.'], ['matt', 'Then leave me here.'], ['priest', 'I can’t leave you, Matthew. We’re on the same chain. Put your arm round my neck.'], ['inner', 'He weighed almost nothing. I’d been sleeping four feet away from him, and I hadn’t noticed.']],
  // ---------- supper
  soup1: [
    ['soup', 'Hello! It’s leek and potato. Sit wherever you like.'], ['priest', 'How much am I allowed?'], ['soup', 'What do you mean?'], ['priest', 'Is it one bowl each?'], ['soup', 'It’s as many as you want. Nobody **counts**.'], ['inner', 'I had to put my tray down for a minute.'],
    { choices: [['Who pays for all of this?', 'a'], ['Who’s in charge here?', 'b'], ['What’s the ship for?', 'c']] },
    { label: 'a' }, ['soup', 'Rich people sent him money, right at the beginning. He spent all of it on wood and potatoes.'], { goto: 'z' }, { label: 'b' }, ['soup', 'We just call him the prophet. He’ll be in to talk to you in a bit. He always comes and talks to the new ones.'], { goto: 'z' }, { label: 'c' }, ['soup', 'It’s for us. It’s for when there isn’t any land left. He says that it won’t be long.'],
    { label: 'z' }, ['soup', 'I came up here with nothing, and they gave me a bed and something to do. I’ve been really happy here. I know that’s an awful thing to say.'],
  ],
  tiny2: [['tiny', 'This is my fourth bowl. I keep waiting for somebody to come and tell me to stop.'], ['priest', 'I don’t think that anybody’s going to.'], ['tiny', 'No. It’s nice here, isn’t it?']],
  dennis2: [['dennis', 'I asked them if they wanted a cook. They said that I could start in the morning.'], ['priest', 'You’ve only just got out of prison, Norman.'], ['dennis', 'I know. But I had a look at their kitchen. They’ve got eleven hundred people to feed, and there’s only one good knife.']],
  clip2: [['clip', 'I need to put something down for you. What did you do, before?'], ['priest', 'I was a priest.'], ['clip', 'Oh. We don’t really need one of those. He does all of that himself. Can you use a hammer?'], ['priest', 'I expect I could learn.'], ['clip', 'Then I’ll put “carpenter”.'], ['inner', 'It seemed like a good thing to be.']],
  lad62: [['lad', 'They’ve got custard.'], ['priest', 'Have you had any soup?'], ['lad', 'I’ve had two. Are we staying here?'], ['priest', 'For tonight.'], ['lad', 'I want to stay. Nobody’s asked me what I did.']],
  gap62: [['inner', 'Somebody had laid one place too many at our table. None of us said anything about it, and none of us sat there.']],
  matt6: [
    ['matt', 'I can feel my feet. They hurt.'], ['priest', 'That means that they’re getting better.'], ['matt', 'Yesterday I was sharing a crust with two other men. Then a girl asked me just now if I’d like any more bread, and I couldn’t answer her.'],
    { choices: [['Do you think that God did this?', 'a'], ['We came here in chains, Matthew.', 'b'], ['Eat slowly.', 'c']] },
    { label: 'a' }, ['matt', 'I think that some people got up this morning and peeled a lot of potatoes.'], ['priest', 'That might be the same thing.'], ['matt', 'It might.'], { goto: 'z' }, { label: 'b' }, ['matt', 'We did. And then they took them off us, and gave us our supper. I’m too tired to be suspicious of it.'], { goto: 'z' }, { label: 'c' }, ['matt', 'I am eating slowly. I want it to last.'],
    { label: 'z' }, ['matt', 'You’ve been all over the city, asking every one of us what we believe in. Did any of it help you?'], ['priest', 'No.'], ['matt', 'And now?'], ['priest', 'Now I’ve had two bowls of soup, and I feel like a person again. I don’t know what that means.'], ['matt', 'It means that you were hungry.'], { wait: 1.6 }, ['inner', 'Then somebody banged on a table, and everybody who worked there got to their feet.'],
  ],
  // ---------- John
  john1: [
    ['herald', 'Would you all stand up, please, if you’re able to? The prophet’s here.'], ['inner', 'He came in out of the rain with a hood over his face. He had a stick, and a long white beard. He took the hood down slowly, so that all of us could see him do it.'],
    ['john0', 'Sit down, please. Eat. You’ve had a terrible night.'], { wait: 1.8 }, ['inner', 'We all sat down. The girl with the ladle was still holding it. She’d forgotten to put it back.'], ['john0', 'I’m not going to make a speech. I only want to know if everybody’s had enough.'], { wait: 2.6 }, ['inner', 'Matthew had stopped eating. He’d got his spoon halfway up, and he was looking at it.'], { wait: 2.2 }, ['matt', 'I know that voice.'], { wait: 1.4 }, ['inner', 'So did I. There were seven of us who’d trained together. For four years I’d sat next to that voice at breakfast.'], ['matt', 'That’s **John**. That’s our John.'], ['priest', 'Keep your voice down.'],
    ['john', 'A lot of you have come here tonight from a prison. I expect that some of you are thinking you don’t deserve to be here.'], ['john', 'So I’m going to tell you what I did when I was twenty-three. And then you can decide whether I deserve to be here, either.'],
  ],
  // ---------- and after he's told it
  silence: [
    ['john', 'I’ve tried to do as I was told ever since.'], ['john', 'And when the water came, the voice spoke to me again. It said, “Build a ship, and fill it with the people that nobody else would want.” So I sent out the buses, and I found you.'], { wait: 1.6 },
    ['inner', 'There was a man at the next table with his hands over his face. He was crying. A lot of them were.'], ['inner', 'I’d heard John tell that story once before, one Christmas, when there were only the seven of us in the room. It hadn’t ended like that.'],
    ['john', 'Is there anybody who’d like to say something?'],
    { label: 'q' }, { choices: [['Stand up.', 'stand'], ['Look at Matthew.', 'look'], ['Look at John.', 'him'], ['Say nothing.', 'no']] },
    { label: 'stand' }, ['inner', 'I put both of my hands on the table. Then Tiny looked round at me. He’d been crying as well, and he was smiling.'], ['inner', 'I took my hands off the table again.'], { goto: 'q' },
    { label: 'look' }, ['matt', 'That isn’t what happened.'], ['priest', 'I know it isn’t.'], ['matt', 'Are you going to say so?'], { goto: 'q' },
    { label: 'him' }, ['inner', 'He was looking straight at me. He looked at me for a moment longer than he’d looked at anybody else. Or I thought that he did.'], { goto: 'q' },
    { label: 'no' }, { wait: 2.4 }, ['matt', 'You could have told them.'], ['priest', 'Told them what? They’ve got nowhere else to go, Matthew. Look at them.'], ['matt', 'I am looking at them.'], ['priest', 'Then let them have one night.'],
  ],
  friend: [
    ['inner', 'He came round all of the tables, and he put his hand on everybody’s head. Then he got to me.'], ['john', 'And what’s your name, friend?'],
    { choices: [['You know my name, John.', 'a'], ['Thomas.', 'b'], ['I’d rather not say.', 'c']] },
    { label: 'a' }, ['john', 'I’d like to know everybody’s name. There are so many of you now.'], ['inner', 'He was smiling. It was a kind smile, and I couldn’t tell what was behind it.'], { goto: 'z' }, { label: 'b' }, ['john', 'Thomas.'], { wait: 1.6 }, ['john', 'I had a friend called Thomas.'], { goto: 'z' }, { label: 'c' }, ['john', 'That’s all right. You can tell me when you’re ready.'],
    { label: 'z' }, ['john', 'Can you use your hands?'], ['priest', 'I think so.'], ['john', 'Good. Then come and help us. We start when it gets light.'],
  ],
  // ---------- the first day
  work1: [
    ['matt', 'They want the two of us to mend the path.'], ['priest', 'Which path?'], ['matt', 'The one with the hole in it. There’s another bus coming up tonight, and she doesn’t want anybody else going over it on one plank.'], ['priest', 'What do we need?'], ['matt', 'Four more planks, side by side with that one. Then there won’t be a hole. I’ll take this end. You’ll have to go backwards, I’m afraid, and at my speed.'],
  ],
  john2: [
    ['inner', 'John was standing behind us. I don’t know how long he’d been there.'], ['john', 'Who did this?'], ['matt', 'We both did.'], ['john', 'I’ve watched hundreds of people go over that hole on one plank. It never crossed my mind to **mend** it.'], { wait: 1.2 }, ['inner', 'He wasn’t looking at the bridge. He was looking at me.'], ['john', 'You put me in mind of somebody.'],
    { choices: [['Who?', 'a'], ['People often say that.', 'b'], ['We trained together, John.', 'c']] },
    { label: 'a' }, ['john', 'I expect it’ll come to me.'], { goto: 'z' }, { label: 'b' }, ['john', 'Do they?'], { goto: 'z' }, { label: 'c' }, { wait: 1.8 }, ['john', 'Then you’ll know how much I like to see a job done properly.'], ['inner', 'He said it so lightly. I still don’t know if he was making a joke, or if he hadn’t understood me, or if he was telling me to be quiet.'],
    { label: 'z' }, ['john', 'There’s always a place here for a man who gets on with his work and doesn’t make a fuss.'], ['inner', 'He put his hand on my shoulder. It was shaking, only a little. I don’t think that anybody else would have noticed.'],
  ],
  // ---------- one coin
  phone6: [
    ['inner', 'He put the coin in. He told us that he could still hear the noise it made.'],
    { label: 'q' }, { choices: [['Ring for an ambulance.', 'a'], ['Ring his father.', 'b']] },
    { label: 'a' }, ['inner', 'That’s what I said. I said, “So you rang for an ambulance.”'], { wait: 2 }, ['inner', 'John looked at the floor, and he shook his head.'], { goto: 'q2' },
    { label: 'q2' }, { choices: [['Ring his father.', 'b']] },
    { label: 'b' }, { wait: 1.4 }, ['inner', 'His father asked him three things. Was he hurt? Had anybody seen him? And what had he touched?'], ['inner', 'He told him to stay where he was, and not to go near the other car.'],
  ],
  asklad: [
    ['lad', 'Are you awake?'], ['priest', 'Yes.'], ['lad', 'You knew him, didn’t you? Before. I saw your face when he came in.'], { wait: 1.6 }, ['lad', 'Is it true, what he said? That the man in the car was all right? And God told him to come and find us?'],
    { choices: [['No. It isn’t true.', 'a'], ['Yes. It’s true.', 'b'], ['Go to sleep.', 'c']] },
    { label: 'a' }, { tag: 'told' }, ['priest', 'He told us that story a long time ago. The man in the car wasn’t all right.'], { wait: 1.8 }, ['lad', 'Oh.'], ['lad', 'So nobody picked us.'], ['priest', 'No.'], ['lad', 'Can I still stay here, though?'], ['priest', 'Yes. You can still stay here.'], { goto: 'z' },
    { label: 'b' }, { tag: 'lied' }, ['lad', 'I thought it was. I could tell.'], ['inner', 'He was asleep in about a minute. I hadn’t seen anybody sleep like that since the water came.'], { goto: 'z' },
    { label: 'c' }, { tag: 'asked' }, ['lad', 'You didn’t say no.'], { wait: 1.4 }, ['inner', 'I didn’t say anything else. After a while he turned over.'], { label: 'z' },
  ],
  askden: [
    ['dennis', 'Are you awake?'], ['priest', 'Yes.'], ['dennis', 'You two knew him, didn’t you? You and Matthew. I saw your faces when he came in.'], { wait: 1.6 }, ['dennis', 'Is it true, what he said? That the man in the car was all right? And God told him to come and find us?'],
    { choices: [['No. It isn’t true.', 'a'], ['Yes. It’s true.', 'b'], ['Go to sleep.', 'c']] },
    { label: 'a' }, { tag: 'told' }, ['priest', 'He told us that story a long time ago. The man in the car wasn’t all right.'], { wait: 1.8 }, ['dennis', 'I see.'], ['dennis', 'I’d still like to do the breakfasts, if that’s all the same to you.'], { goto: 'z' },
    { label: 'b' }, { tag: 'lied' }, ['dennis', 'God did. For **me**.'], ['inner', 'He lay there smiling up at the ceiling. I could see his teeth in the dark.'], { goto: 'z' },
    { label: 'c' }, { tag: 'asked' }, ['dennis', 'You didn’t say no.'], { wait: 1.4 }, ['inner', 'There was a bed between his and mine, made up for somebody. I looked at that until it got light.'], { label: 'z' },
  ],
};
export const AGAIN = { clip2: '“Carpenter.” I’ve got you down.', tiny2: 'Five.', dennis2: 'One knife. For eleven hundred people.', soup1: 'There’s plenty. Honestly, there’s plenty.', lad62: 'It’s got jam in the bottom.' };
export const FUSES = {
  names: ['The lights', 'The near cells', 'The far cells', 'The pump'], now: 'It was the fuse box. There were four holes in it, and only two of the fuses still worked. They were in', which: 'Which one shall I take out?', where: 'And where shall I put it?', leave: 'Leave them alone',
  on: ['The lights came back on.', 'I heard the locks let go, all along this side.', 'Something clicked, a long way off, on the other side of the shutter.', 'The pump coughed, and started up again.'], off: ['It went dark. I could still hear him knocking.', '', '', 'The pump stopped. The water began to come up faster straight away.'],
};
export const LANDING = ['It took both hands. The water was leaning on it.'];
export const BLOCK = { off: ['The block was where they put you if you’d been any trouble. That door had been keeping the water out of it.', 'It wasn’t going to do that any more.'], dead: ['The key turned, but the door had an electric lock on it as well. There was no power going to it.'], empty: ['There was nobody in that one. The bed was floating about on its own.'], shutter: ['I got it up as far as my knees, and then I had to let go.'], down: ['It wouldn’t go under. The shutter was right down on the floor.'], hold: 'Quick! Put something under it!', wait: 'Don’t go through yet! If my arms go, you’ll be stuck on that side!', wedge: ['We stood the bed up on its end, and he let the shutter down on to it. It held.'], deep: ['It was so cold on that side that I swore.'], fewer: ['He’d stopped knocking in threes. It was only every now and then.'], again: ['The knocking was very slow now.'] };
export const FLEE = { stairs: 'That was the door, going.', shout: 'It’s coming down the steps! Get back here! Get into the **stores**!', wait: 'I looked round for the lad. He wasn’t behind me.' };
export const STORES = {
  who: 'Who goes up?', first: 'Somebody had to go first.', next: 'Who was going to go next?', shelf: ['The shelves came away from the wall as soon as I put my foot on them.'], crate: ['It was a crate for potatoes. It was floating. It would have held two people, if they sat still.'], pump: ['The pump was going as hard as it could. The water in the stores was up to my waist, and that was where it stayed.'], hint: 'I lost a ball down a drainpipe once, when I was little. My dad put the hose in and filled it up, and it came up by itself.',
  under: 'I’ve got it! I’ll hold it still. Somebody get up on my shoulders!', low: ['We couldn’t reach it yet. We had to wait for the water. It’s a strange thing, to wait for that.'],
  knock: ['He stood on Tiny’s shoulders, and he could just touch it. It was bolted on the outside.', 'So he did the thing that he was good at.'], answer: 'Somebody knocked back.', ladder: 'He’d brought a rope ladder with him.',
  no: { tiny0: 'If Tiny went up first, there’d be nobody for the rest of us to stand on.', matt0: 'Matthew couldn’t lift his arms above his shoulders. He’d never told me that.', dennis0: 'Norman shut his eyes, and got as far as his knees. Then he sat down again.', matt: 'He got both of his hands on it, but his hip wouldn’t bend. Somebody would have to pull him, and they hadn’t got enough hands up there yet.', dennis: 'Norman looked up at it, and shook his head. He said that he’d go when he’d seen somebody else do it.', tiny: 'He put one foot on it, and the whole ladder came down a yard. They’d need everybody up there, to hold on to the top of it.' },
  up: { lad: 'The lad went up like a cat.', dennis: 'Norman went up with his eyes shut. He was still holding the tomatoes.', matt: 'They pulled him up it between them. It hurt him. He didn’t make a sound.', tiny: 'There were all of them holding the top of the ladder, and me underneath him, pushing. I thought about the camel, and the eye of the needle.' }, me: 'Then there was only me.',
  go: { lad: 'Send the lad up', dennis: 'Send Norman up', matt: 'Send Matthew up', tiny: 'Send Tiny up', me: 'Climb up' },
};
export const BUS = { all: ['It took us most of the night. The road had turned into a river, and Mr Pryce drove up the middle of it.'], lad: ['The lad fell asleep on my arm. I didn’t like to move it.'], gap: ['There was an empty seat next to me. Nobody sat in it.'] };
export const TAKE = { keys: 'Take the keys', down: 'Open the door', fuse: 'The fuse box', open: 'Try the key', lift: 'Lift it', hold: 'Ask Tiny to lift it', bed: 'Pull the bed', let: 'Let go of it', under: 'Push it underneath', stores: 'Go in', shelf: 'Climb up', crate: 'Look', pump: 'Look', off: 'Turn it off', arm: 'Take his arm', sit: 'Sit down', beam: 'Pick it up', drop: 'Put it down', bridge: 'Stand on it', get: 'Get up', man: 'Hold his hand', glow: 'Go into the light', coin: 'Use the coin', ditch: 'Go down to it', in: 'Get in' };
export const WALK = { slip: ['My foot went off the edge of it. Tiny had got hold of the chain before I’d even shouted.', 'He caught me again. He didn’t say anything about it. He only held on to the chain a bit nearer to my end.'], shout: 'Lorry! Get in against the bank!', more: 'There’s another one behind it!', clear: ['They hadn’t slowed down for us at all. I don’t think that they’d seen us.'], hit: ['He never saw us. We were five people in grey, in the rain, in the middle of his road.'], wind: 'Stand still when it blows!', ark: ['I thought that it was a cathedral, with the roof off.', 'Then I saw what shape it was. It was a **ship**. It was as long as a street, and there were people working all over it, in the middle of the night.'], plank: ['There was a hole right across the path, and one plank to get over it.'], smell: ['I could smell onions. None of us had eaten since the day before.'] };
export const MESS = { off: ['It was warm in there. I’d forgotten that a room could be.'], stove: ['Somebody had hung up all of our socks to dry.'], plans: ['It was a drawing of a ship. There was a number written next to every part of it, except for the beds.'], photos: ['They were photographs of John. He was shaking hands with a mayor in one of them, and with a president in the next.'] };
export const ROAD1 = { off: ['“My mother had died that spring,” John said, “and I’d started drinking. One night I took my father’s car, and I drove it as fast as it would go.”'], car: ['“I came round that bend on the wrong side of the road. And there was another car, coming the other way.”'], other: ['“I climbed out without a scratch on me. The other car was in the ditch. There was a man in it, and he was **dying**.”'], held: ['“I’d never prayed before and meant it. I held his hand, and I prayed for him. I said, take me instead.”', '“And he opened his eyes.”'], light: ['“Then there was a light on the road, and a voice spoke to me out of it. It said, “I’ve given him back to you. So now you belong to me.””'], end: ['“That man lived,” John said. “And I’ve never had another drink.”'] };
export const ROAD2 = { black: ['I couldn’t sleep. I kept thinking about his hand.', 'The first time that he told us that story, it was Christmas. There were seven of us, and two bottles of port.'], off: ['It began the same way. His mother had died, and he was drunk, and he’d taken the car.'], car: ['He came round the bend on the wrong side. That was the same as well.'], other: ['And there was the other car, in the ditch. The indicator was still going.'], ditch: ['He didn’t go down to it. He told us that. He stood where I’m standing, at the edge of the road, and he shouted. Nobody answered him.'], phone: ['There was a phone box, and he had one coin.'], sat: ['It took his father twenty minutes. John sat down on the kerb, and listened to that indicator.'], light: ['Then there was a light on the road.'], end: ['His father knew somebody who could see to it. By the Thursday it had been an accident with only one car in it.', 'John cried when he told us. We sat up with him all night, and we told him that God forgives people.', 'And then none of us ever spoke about it again.'] };
export const MORNING = { off: ['Nobody rang a bell. We all just got up.'], step: ['Matthew was slow, so I was slow.'], fit: ['It fitted. I stood on it, and it didn’t move.', 'Nobody had shown us how to do it. We’d worked it out.', 'Matthew said that he was all right. He had to say it twice.', 'That was the last one. There wasn’t any hole left.'], lad: ['The lad was up on the scaffolding, handing somebody nails. He **waved** at me.'], bus: ['They came up in the evening, on their chain. The first man stopped at the edge, and looked down into the hole.', 'And then he just walked across.'], good: ['I thought that it was the best thing I’d done in a year.'] };
export const ENDING = [
  { shot: 'beam6', lines: ['In the morning I got up, and I went back to work.', 'I’d like to be able to say that I did it badly. I didn’t. I hadn’t been good at anything for a long time.'], hold: 1, fx: [[2.2, 'mallet', .2, .8], [3.3, 'mallet', .2, .8], [4.4, 'mallet', .2, .8]] },
  { shot: 'ark6', lines: ['There were eleven hundred of us. By the end of the month there were four thousand.', 'I never told anybody what I knew about John. I was going to. I was waiting for the right time.'], hold: 5 },
];
export const DITCH = [{ shot: 'ditch6', lines: [], hold: 6.5 }];
export const GOAL = { matt: 'Somebody’s knocking. Ask Matthew.', keys: 'Get Mr Pryce’s keys. They’re along the landing.', stairs: 'Go through the door at the end of the landing.', knock: 'The lad’s at the far end. Find a way to get to him.', power: 'The doors have no power. The fuse box is by the steps.', doors: 'Try the doors. Somebody might be able to help.', heavy: 'The shutter’s too heavy. You need somebody strong.', bed: 'Find something to hold the shutter up.', bedon: 'Get the bed to the shutter, and ask Tiny to lift it.', far: 'Number six won’t open. It’s got no power.', lad: 'Get him out.', hatch: 'Get the lad back to the stores.', stores: 'The hatch is too high. Find a way up to it.', push: 'Push the crate until it’s under the hatch.', climb: 'Get everybody out through the hatch.', first: 'Somebody has to reach the hatch first.', reach: 'Your turn.', keep: 'Go up the track with the others.', lorry: 'Get off the road!', wind: 'Get across. Stand still when the wind blows.', arm: 'Matthew’s struggling. Take his arm.', soup: 'Get some soup.', sit: 'Go and sit with Matthew.', r1: 'Go to the other car.', r1b: 'Go to the light.', r2: 'Walk up the road.', r2b: 'There’s a phone box.', r2c: 'Somebody’s coming.', work: 'Matthew’s waiting for you, by the wood.', lift: 'Take the other end of a plank.', carry: 'Back across the hole with it, on the plank that’s there.', watch: 'Stand back, and let them cross.' };
export const QUESTS = { cell: 'The wall', block: 'The block', stores: 'The hatch', walk: 'Five on a chain', mess: 'Supper', road1: 'As he told it', road2: 'As it was', day: 'The first day' };
export const END = { sub: 'End of chapter six', text: 'This chapter follows “The Eye of the Needle”, the sixth episode of Gospels of the Flood, in new words. The block, the hatch, Norman, Tiny, the lad and the bridge are this game’s own. Hear the real thing, for free, at ' };
export const NARRATION = [];
