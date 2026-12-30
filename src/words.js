// What everybody wants, and what they say about it.
// Inside a line: {gasp} plays a turn, {:sad} changes the feeling, {@hips} moves the hands, {-} is a beat of silence, {tilly eyeroll} is somebody else reacting.

// ---------- temperament. up/by: right and left lid and brow. sk: smirk. teeth: 1 buck, 2 gap, 3 one, 4 tusks, 5 snaggle. fid: habits when nobody is talking. hi: what happens when you walk up
export const SOULS = {
  pip: { tempo: 1.4, big: 1.25, sm: .15, pu: 1.12, by: [.25, .1], eye: [1.10, 1.10], sk: .14, chat: ['open', 'jazz', 'point', 'one', 'palms'] },
  magda: { tempo: 1.3, big: 1.3, up: [-.10, -.10], by: [.5, .5], pu: 1.22, sm: .3, eye: [1.08, 1.08], blink: 1.8, dart: 1.9, chat: ['swan', 'cheeks', 'open', 'clasp', 'jazz'], fid: ['gasp', 'look', 'spin', 'take'], every: 3.5, hi: 'gasp' },
  bruno: { tempo: .75, big: 1.2, build: .96, up: [.05, .05], ti: -.24, ba: -.5, sm: .1, pu: 1.3, eye: [1.28, 1.28], teeth: 2, bob: 1.7, chat: ['clasp', 'palms', 'shy', 'open'], fid: ['sigh', 'look', 'wilt', 'yes'], hi: null },
  odette: { tempo: 1.2, big: .85, ti: -.3, by: [.5, .3], ba: -.55, lean: .07, dart: 2.2, blink: .6, chat: ['shy', 'wring', 'cheeks', 'clasp'], fid: ['peek', 'shiver', 'gulp', 'look'], hi: 'fright' },
  roly: { tempo: 1.4, big: 1.4, eye: [1.12, .96], teeth: 2, sk: .3, sm: .3, chat: ['jazz', 'cheer', 'one'], fid: ['hop', 'jig', 'laugh'], every: 4 }, poly: { tempo: 1.2, ti: -.28, by: [.5, .5], ba: -.5, eye: [.96, 1.10], sm: -.2, fid: ['look', 'shiver', 'gulp'] }, moly: { tempo: 1.6, big: 1.5, up: [.22, -.05], teeth: 3, sk: -.45, sm: .4, fid: ['jig', 'laugh', 'spin'], every: 3.5 },
  fig: { tempo: .8, big: 1.35, build: .95, up: [.26, .26], by: [.8, .4], sk: .25, lean: -.10, blink: .8, chat: ['brow', 'swan', 'limp', 'sweep'], fid: ['swoon', 'sigh', 'yawn', 'flourish'], hi: 'swoon' },
  fenn: { tempo: 1.6, big: .95, build: 1.10, up: [-.08, -.08], ti: -.36, by: [.8, .5], ba: -.7, pu: .72, eye: [1.12, .96], sm: -.5, lean: .06, dart: 3, blink: .45, chat: ['wring', 'tug', 'cheeks', 'shrug'], fid: ['gulp', 'shiver', 'twitch', 'look'], every: 3.5, hi: 'fright' },
  humphrey: { tempo: .4, big: .7, up: [.26, .26], by: [.2, .7], sm: .2, blink: 1.5, dart: .4, fid: ['yes', 'sigh'], every: 8, hi: 'yes' },
  otto: { tempo: 1.35, big: .9, build: .96, up: [.10, .10], by: [-.2, .6], ba: .28, sm: -.35, teeth: 1, pop: .5, lean: .08, chat: ['tick', 'specs', 'one', 'chop'], fid: ['specs', 'count', 'no', 'twitch'], every: 3.5, hi: 'specs' },
  tilly: { tempo: .9, big: 1, up: [.34, .24], by: [.85, -.1], sk: .8, sm: .1, lean: -.08, chat: ['hips', 'palms', 'sweep', 'shrug'], fid: ['eyeroll', 'huff', 'wink', 'yawn'], every: 4, hi: 'wink' },
  crumpet: { tempo: 1.2, big: 1.4, pu: 1.3, eye: [1.10, 1.10], teeth: 3, sm: .4, chat: ['munch', 'grab', 'clasp'], fid: ['bite', 'bite', 'yawn', 'hop'], every: 3, hi: 'hop' },
  prudence: { tempo: .6, big: .9, build: 1.04, up: [.12, .12], sm: .1, blink: 2, dart: .5, chat: ['pray', 'swan', 'palms'], fid: ['sigh', 'gulp', 'twitch'], every: 6, hi: 'lunge' },
  skip: { hat: 0.08, tempo: 1.5, big: 1.3, up: [.08, .08], ba: .45, by: [-.1, -.1], sm: -.1, teeth: 2, pop: .5, chat: ['halt', 'point', 'chop'], fid: ['look', 'salute', 'no', 'puff'], every: 4, hi: 'salute' },
  tock: { hat: 0.42, tempo: 1.15, big: 1.4, by: [.6, .6], sm: .35, fid: ['yes', 'look', 'laugh'], hi: 'salute' },
  gus: { tempo: .95, big: 1.25, build: .92, up: [.26, .26], ba: .55, by: [-.4, -.2], sm: -.4, teeth: 4, lean: -.10, bob: 1.8, chat: ['fist', 'point', 'fold', 'hips'], fid: ['huff', 'puff', 'look', 'no'], hi: 'huff' },
  twig: { tempo: .6, big: .9, build: 1.10, up: [.36, .36], by: [.5, .5], sm: -.3, blink: 3, dart: .5, chat: ['swan', 'chest', 'brow', 'sweep'], fid: ['freeze', 'freeze', 'flourish'], hi: 'freeze' },
  ambrose: { hat: 0.16, tempo: 1.9, big: 1.2, up: [-.16, .06], pu: .62, eye: [1.34, .92], by: [1, .1], ba: .3, sm: .2, lean: .13, dart: 3.5, blink: .4, chat: ['reel', 'whisper', 'tick', 'wring'], fid: ['twitch', 'look', 'twitch', 'take'], every: 2.8, hi: 'take' },
  shelby: { tempo: .95, big: .8, build: .95, ti: -.32, by: [.6, .6], ba: -.6, pu: 1.35, eye: [1.15, 1.15], sm: -.05, lean: .10, blink: .8, chat: ['wring', 'shy', 'clasp'], fid: ['sigh', 'peek', 'gulp', 'look'], hi: 'peek' },
  nell: { tempo: 1.5, big: 1.15, up: [.24, .04], by: [.3, .8], eye: [1, 1.08], sk: .15, dart: 2, chat: ['tick', 'point', 'hips', 'palms'], fid: ['yawn', 'look', 'count', 'twitch'], every: 4, hi: 'look' },
  reggie: { tempo: .85, big: 1.1, build: 1.10, up: [.42, .34], by: [1, .3], sk: .55, sm: -.3, lean: -.12, chat: ['stroke', 'one', 'sweep', 'limp'], fid: ['sniff', 'eyeroll', 'huff', 'palm'], hi: 'huff' },
  halloway: { hat: 0.1, tempo: 1.05, big: 1.35, build: 1.04, up: [.12, .12], by: [.5, .1], sk: .5, sm: .25, lean: -.15, bob: 1.4, teeth: 5, chat: ['hips', 'sweep', 'fist', 'lapels'], fid: ['salute', 'puff', 'proud', 'look'], hi: 'salute' },
  marguerite: { tempo: .75, big: 1.35, up: [.36, .36], by: [.9, .5], sm: .05, lean: -.08, chat: ['swan', 'brow', 'chest', 'sweep'], fid: ['flourish', 'swoon', 'sigh', 'spin'], hi: 'flourish' },
  clem: { tempo: .5, big: .6, up: [.40, .40], by: [.1, .4], sk: .6, lean: -.09, blink: 1.6, dart: .5, teeth: 5, chat: ['lapels', 'one', 'hips'], fid: ['yes', 'yawn', 'wink'], every: 6, hi: 'yes' },
  stilts: { hat: 0.34, tempo: .85, big: 1.3, by: [.7, .7], teeth: 2, sm: .4, eye: [1.12, 1], dart: 1.4, fid: ['wobble', 'look', 'laugh'], hi: 'wobble' },
  wilf: { tempo: .55, big: .9, up: [.12, .12], ti: -.25, by: [.5, .5], ba: -.5, pu: 1.2, teeth: 3, fid: ['sigh', 'yes', 'look'], hi: null },
  juno: { hat: 0.2, tempo: 1.35, big: 1.15, up: [.24, .16], by: [-.3, .5], ba: .35, sm: -.15, sk: .45, chat: ['point', 'hips', 'tick', 'stroke'], fid: ['palm', 'eyeroll', 'no', 'huff'], hi: 'eyeroll' },
  queue: { tempo: 1.25, big: .95, build: 1.05, up: [.06, .06], by: [.5, .5], ba: .2, teeth: 1, chat: ['halt', 'point', 'clasp'], fid: ['look', 'huff', 'gulp', 'yes'], hi: 'look' },
  aphid: { tempo: 1.6, big: 1.6, eye: [1.1, 1.1], sm: .3, teeth: 1, fid: ['hop', 'spin', 'jig'], every: 6 },
};

export const TALK = {
  async otto(g, A) {
    const { s, k } = g, o = A.otto, t = A.tilly; o.busy = t.busy = true;
    await s(o, 'Nineteen. {-}Twenty. {-}Twenty-one. {specs}Twenty-one spots! FINAL!', { feel: 'keen', act: 'tick', look: t });
    await s(t, 'Twenty-{eyeroll}{-}TWO.', { feel: 'smug', act: 'hips', look: o });
    await s(o, '{stomp}{tilly recoil}Twenty-ONE!', { feel: 'cross', look: t });
    await s(t, 'There’s one behind my elbow. {lean}Otto says it’s “a smudge”.', { feel: 'smug' });
    const r = await k(o, 'It IS a smudge! {:keen}{@point}You! Neutral party! COUNT HER!', ['I make it twenty-two.', 'It could be a smudge.'], { feel: 'cross', act: 'point' });
    if (r) { await s(t, '{gasp}I BEG your pardon?', { feel: 'shock' }); await s(o, '{proud}At LAST. {-}A scientist.', { feel: 'smug', look: t }); } else { await s(t, '{jig}HA! {otto wilt}HA HA!', { feel: 'joy', look: o }); await s(o, 'You... {-}you MOVED.', { feel: 'shock', act: 'point', look: t }); }
    await s(g.pip, '{hop}Come to a party! Everyone’s coming!'); await s(o, '{take}EVERYONE? {-}I’ll need names! Numbers! {specs}A bigger PENCIL!', { feel: 'manic' });
    await s(t, 'Look at him. {-}He’s thrilled. {-}That’s his thrilled face.', { feel: 'smug', act: 'sweep', look: o }); g.meet('otto', 1); g.meet('tilly');
  },
  async tilly(g, A) { await TALK.otto(g, A); },
  async crumpet(g, A) {
    const { s, k } = g, o = A.crumpet; await s(o, 'Nom nom {bite}hello! {-}Nom. {-}Are you FOOD?', { feel: 'joy', act: 'munch' }); await s(o, '{sniff}You smell orange. {-}I LOVE orange. {lean}I’ve already eaten my chair.', { feel: 'hungry' });
    const r = await k(o, 'A PARTY? {gasp}{-}Will there be SNACKS?', ['Heaps.', 'There’s half a lollipop.'], { feel: 'awe', act: 'clasp' });
    await s(o, r ? 'HALF a lollipop? {-}Already UNWRAPPED? {swoon}{-}I’ve gone all wobbly.' : '{hop}HEAPS! {-}That’s my favourite NUMBER!', { feel: 'joy' });
    await s(o, 'I’m so full. {yawn}{- .8}And so sleepy. {-}And so {-}full.', { feel: 'sleepy', act: 'belly' }); await s(o, 'I’ll just shut my eyes for one... {:asleep}{- 1.1}{:shock}{take}BISCUIT! {-}{:shy}...Sorry. Save me a place?', { feel: 'sleepy' }); g.meet('crumpet');
  },
  async prudence(g, A) {
    const { s, k } = g, o = A.prudence; await s(o, 'Breathe in. {- .5}Breathe out. {- .5}I am a calm {-}pink {-}leaf.', { feel: 'bliss', act: 'pray' }); await s(o, '{lunge}{pip recoil}LUNCH! {- 1}{:bliss}{@pray}Friend. {-}I said friend.', { feel: 'hungry' });
    await s(o, 'I gave up eating people on Thursday. {- .5}{gulp}It is still Thursday.', { feel: 'worried', act: 'pray' });
    const r = await k(o, 'And what brings you here, you delicious... {gulp}{-}DELIGHTFUL little thing?', ['Come to a party?', 'Are you going to eat me?'], { feel: 'hungry' }); if (r) await s(o, 'Never! {-}Such a kind face. {:hungry}Such a round, CRUNCHY... {no}{:bliss}NO.', { feel: 'bliss', act: 'chest' });
    await s(o, 'A party. {-}Everyone. {:hungry}{-}Dancing. {-}All in one place. {shiver}', { feel: 'awe' }); await s(o, 'I shall come. {- .4}I shall have a VERY large sandwich first.', { feel: 'bliss', act: 'pray' }); g.meet('prudence');
  },
  async skip(g, A) {
    const { s, k } = g, o = A.skip; await s(o, '{stomp}HALT! No running! No diving! No... {-}whatever your legs are doing!', { feel: 'cross' }); await s(o, '{salute}Skip! Pool captain! {-}I wrote the rules. {-}There are two hundred and six.', { feel: 'smug' }); await s(o, 'Rule one: have fun! {-}{stomp}Rule two: NOT LIKE THAT!', { feel: 'happy' });
    const r = await k(o, 'Here to swim? {lean}Nobody’s ever got IN. It just... {-}holds us up.', ['It’s about a party.', 'How do I join?'], { feel: 'keen' });
    await s(o, r ? '{take}JOIN? {-}Nobody’s ever ASKED to join! {hop}You’re VICE captain!' : 'A party? {gasp}On LAND? {-}With no EDGE?', { feel: r ? 'joy' : 'shock' }); await s(o, 'We’ll come! {puff}I’ll bring my whistle. {-}Somebody will be having fun WRONG.', { feel: 'keen' }); g.meet('skip');
  },
  async tock(g, A) {
    const { s, k } = g, o = A.tock; const met = g.S.met.tock; if (!met) { await s(o, '{salute}ALL ABOARD the seven-fifteen! {-}Calling at Stone, Other Stone, and Stone!', { feel: 'joy' }); await s(o, 'We’re bang on time! {look}{- .6}The front of me is. {-}The back’s running four minutes late.', { feel: 'happy' }); await s(o, 'A party? {gasp}People will want to get HOME from it! {hop}A LATE SERVICE!', { feel: 'joy' }); g.meet('tock'); }
    const r = await k(o, met ? 'Stone, Other Stone, and Stone! {-}Where to? {-}It’s one of those three.' : 'Ticket, please! {-}No ticket? {lean}{- .5}That’s all right. I can’t read them.', ['All aboard!', 'Not just now.'], { feel: 'keen' }); if (!r) g.after = () => g.ride(o);
  },
  async gus(g, A) {
    const { s, k } = g, o = A.gus; await s(o, '{puff}What? {-}What are you looking at? {@fold}It’s a PEA.', { feel: 'cross' }); await s(o, 'They see a beetle, they see a ball, {eyeroll}and it’s “ohhh”. {stomp}It’s a VEGETABLE!', { feel: 'cross' });
    await s(o, 'I push it up. It rolls down. {-}I push it up. {sigh}{- .6}Four years. {-}I’m not emotional about it.', { feel: 'deadpan', act: 'hips' }); await s(o, '{look}{- 1.2}...Her name’s Petunia.', { feel: 'shy', act: 'shy' });
    const r = await k(o, 'This party. {-}Has it got a FLOOR? {-}A flat one?', ['Flat as anything.', 'Mostly flat.'], { feel: 'keen', act: 'clasp' }); await s(o, r ? '“Mostly.” {huff}{- .5}She’s been through a LOT of “mostly”. {-}{:shy}...Fine. We’ll come.' : 'So she’d just... {-}stay? {sob}{- .5}I’ve got something in my eye. {-}It’s a pea.', { feel: r ? 'cross' : 'awe' }); g.meet('gus');
  },
  async twig(g, A) {
    const { s, k } = g, o = A.twig; await s(o, '{freeze}{- 1.4}...', { feel: 'deadpan', act: 'tree' }); let r = await k(o, '{freeze}{- .6}Stick.', ['You’re a very good stick.', 'I can see you breathing.'], { feel: 'deadpan', act: 'tree' });
    await s(o, r ? '{gasp}That was WIND! {-}That was CHARACTER! {huff}I trained under an OAK!' : '{flourish}THANK you! {-}Eleven YEARS in this role! {-}And nobody CLAPS!', { feel: r ? 'shock' : 'joy' }); await s(o, 'My “Fallen Branch” made a beetle WEEP. {@brow}{- .4}He tripped over me. {-}But he wept.', { feel: 'grand' });
    r = await k(o, 'A party? {-}With an {take}AUDIENCE?', ['They’ll adore you.', 'Come as you are.'], { feel: 'shock' }); await s(o, 'Then they shall have my Twig! {bow}{- .8}It’s like my Stick. {-}But YOUNGER.', { feel: 'grand' }); g.meet('twig');
  },
  async ambrose(g, A) {
    const { s, k } = g, o = A.ambrose; await s(o, 'Shh! {look}Hear that? {- .6}Tick. {twitch}That was ME! I DID that!', { feel: 'manic', act: 'reel' }); await s(o, 'I wind the evening! If I stop, it STOPS! {lean}{- .6}The sun knows my name.', { feel: 'manic' }); await s(o, 'Haven’t slept since SPRING! {twitch}{- .4}I’m FINE! {twitch}Never been FINER!', { feel: 'joy' });
    const r = await k(o, 'I can’t come to a PARTY! {-}Who’d do the TICKS?', ['Could it run a bit slow?', 'Who winds you?'], { feel: 'worried', act: 'cheeks' }); await s(o, r ? 'Who winds... {-}ME? {- .6}{sob}Nobody’s ever asked about my SPRING.' : 'Slow? {- .5}A LONGER evening? {take}{- .5}That’s GENIUS! {hop}That’s probably ILLEGAL!', { feel: r ? 'tears' : 'think' });
    await s(o, 'One hour! ONE! {twitch}If it all goes dark {-}that’s my fault {-}and I’m SORRY!', { feel: 'manic', act: 'one' }); g.meet('ambrose');
  },
  async shelby(g, A) {
    const { s, k } = g, o = A.shelby; await s(o, '{fright}OH! {-}A PERSON! {peek}{- .8}I had something ready to say. {-}I’ve been practising on Leaf.', { feel: 'shock' }); await s(o, 'Hello. My name is Shelby. {-}I like... {-}{:worried}things. {wilt}{- .6}It went better with Leaf.', { feel: 'happy', act: 'wring' });
    const r = await k(o, 'Are you lost? {-}People only come here if they’re lost.', ['I was looking for you.', 'There’s a party tonight.'], { feel: 'sad', act: 'wring' }); await s(o, r ? 'With people? {gulp}{-}I don’t know any people. {-}I know Leaf.' : '{look}{- 1}...Me? {-}THIS me? {take}{- .5}On PURPOSE?', { feel: r ? 'worried' : 'awe' });
    await s(g.pip, 'You know me now!'); await s(o, '{hop}I KNOW SOMEBODY! {-}Leaf! {-}LEAF! {-}I know SOMEBODY!', { feel: 'joy' }); await s(o, 'Can I walk with you? I won’t talk. {- .5}I’ll talk a bit. {- .5}I’ve got SO MUCH TO SAY!', { feel: 'happy', act: 'wring' }); g.meet('shelby'); o.pal = true; o.idle = 'happy'; o.rest = null;
  },
  async nell(g, A) {
    const { s, k } = g, o = A.nell; await s(o, 'Shhh. {-}Forty-one babies, all fast asleep. {-}{:cross}{stomp}GERALD! I can SEE you!', { feel: 'happy', act: 'chin' }); await s(o, 'He hasn’t hatched yet. {eyeroll}{- .6}He’s ALREADY trouble.', { feel: 'sleepy', act: 'hips' }); await s(o, '{count}Thirty-nine, forty, forty-one, {take}{- .7}forty-TWO? {- .5}Oh. {-}No. That’s your head.', { feel: 'keen' });
    const r = await k(o, 'A PARTY? {yawn}{- .8}I haven’t sat down since MARCH!', ['Bring them.', 'We’ve got a strong beetle.'], { feel: 'awe' }); await s(o, r ? 'How strong? {lean}{- .5}Could he hold forty-one? {-}Could he hold ME?' : 'All of them? {-}OUT? {sob}{- .5}I could wear the SHAWL!', { feel: r ? 'keen' : 'tears' }); await s(o, 'RIGHT! Eggs! Coats ON! {- .5}{:cross}{stomp}GERALD!', { feel: 'joy', act: 'point' }); g.meet('nell');
  },
  async reggie(g, A) {
    const { s, k } = g, o = A.reggie; await s(o, '{sniff}{- .8}Mmm. {-}Brown. {-}With notes of... {-}browner.', { feel: 'grand', act: 'stroke' }); await s(o, 'ONE star. {huff}{- .4}Do you know who I AM? {-}I once ended a SANDWICH.', { feel: 'grand' });
    const r = await k(o, 'And who, may one ask, is CATERING this party?', ['There’s half a lollipop.', 'It’s mostly music.'], { feel: 'grand', act: 'one' }); await s(o, r ? 'Music. {palm}{- .6}One cannot LICK music. {- .6}{:keen}...CAN one?' : 'Half a... {-}{take}Is it OPEN? {-}To the AIR? {swoon}{- .5}Hold my bib.', { feel: r ? 'deadpan' : 'shock' });
    await s(o, '{look}{- .7}I’ll be there before the doors open. {-}For WORK. {-}PURELY for work.', { feel: 'smug' }); g.meet('reggie');
  },
  async halloway(g, A) {
    const { s, k } = g, o = A.halloway; const met = g.S.met.halloway; if (!met) { await s(o, '{salute}HALLOWAY! CAPTAIN! {-}Three hundred million years in the family!', { feel: 'grand' }); await s(o, '{puff}I once flew through a HURRICANE! {lean}{- .8}It was a hairdryer. {-}But it was ON.', { feel: 'smug' }); await s(o, 'A party! I shall do a FLYPAST! {@sweep}Low! Fast! {gulp}{- .5}...Not TOO low.', { feel: 'joy', act: 'point' }); g.meet('halloway'); }
    const r = await k(o, met ? 'Back for more? {puff}Splendid! {gulp}{- .4}Splendid. {-}How HIGH were we thinking?' : 'Care for a spin? {lean}{- .6}I fly with my eyes shut. Improves the feel.', ['Yes please!', 'Not just now.'], { feel: 'keen', act: 'hips' }); if (!r) g.after = () => g.flight(o); else await s(o, 'Quite right! Finish your walk! {sigh}{- .7}Oh, thank GOODNESS.', { feel: 'smug' });
  },
  async marguerite(g, A) {
    const { s, k } = g, o = A.marguerite; await s(o, '{flourish}Yes. {-}It’s me. {- .7}{:shock}You don’t {-}you DO know who I am?', { feel: 'grand' }); await s(o, 'I was the toast of the DAHLIAS! {swoon}{- .6}Three days. {-}What a REIGN.', { feel: 'grand' });
    const r = await k(o, 'Go on, then. {flourish}Say something about the wings. Everybody does.', ['What was it like, before?', 'They’re very good wings.'], { feel: 'smug' }); await s(o, r ? '{huff}“Very good.” {-}I grew these in the DARK, you know. {- .5}{wink}They ARE, though.' : 'Before? {- .5}I was a CATERPILLAR, darling. {-}I was a SAUSAGE. {hug}{- .5}I was so HAPPY.', { feel: r ? 'grand' : 'bliss' });
    await s(o, 'If you see the little one on the plant, tell them it doesn’t hurt. {-}And that I’ll be there.', { feel: 'happy', act: 'chest' }); g.meet('marguerite');
  },
  async clem(g, A) {
    const { s, k } = g, o = A.clem; await s(o, 'Evenin’. {- .9}Mind Button.', { feel: 'deadpan', act: 'lapels' }); await s(o, 'That’s Button. {-}That’s Button. {- .5}That there’s {- .7}Button.', { feel: 'deadpan', act: 'point' }); const r = await k(o, 'They heard “party”. {-}Ain’t seen ’em like this since the puddle.', ['Bring them all.', 'Hello, Button.'], { feel: 'worried', act: 'hips' });
    if (r) { g.flock.forEach(x => { x.jump(6 + Math.random() * 3); x.bug.feel = 'joy'; }); await s(o, '{- 1}{palm}{- .7}Now you’ve done it.', { feel: 'deadpan' }); } else await s(o, 'All of ’em. {- .6}To a DANCE. {- .5}{:happy}Button’ll lose her MIND.', { feel: 'deadpan' }); await s(o, 'They can’t dance. {- .6}Don’t tell ’em I said that. {wink}', { feel: 'smug', act: 'one' }); g.meet('clem');
  },
  async stilts(g, A) {
    const { s, k } = g, o = A.stilts; await s(o, '{wobble}COMING THROUGH! Sorry! Whose leg’s that? {-}It’s MINE! {-}Sorry, me!', { feel: 'joy' }); await s(o, 'I’ve got eight legs! {-}And I get on with SIX of them!', { feel: 'happy' }); const r = await k(o, 'Is it true? {-}You lot can see your own FEET?', ['It’s true.', 'What’s it like up there?'], { feel: 'awe' });
    await s(o, r ? 'WINDY! {-}And everybody’s a HAT! {laugh}{- .8}You’re a LOVELY hat!' : '{gasp}What are they LIKE? {- .5}Do mine ever ask about me?', { feel: 'awe' }); await s(o, 'I’d LOVE to dance! {look}{- .6}Could someone move the furniture? {-}And the people?', { feel: 'joy' }); g.meet('stilts');
  },
  async wilf(g, A) {
    const { s, k } = g, o = A.wilf; await s(o, 'Oh. {-}You WALKED. {- .5}Folk mostly scream. {- .5}Or fish.', { feel: 'shy' }); await s(o, 'See the ground? {- .5}{proud}I did that. {- .5}Me and the cousins. {-}Took AGES.', { feel: 'smug' }); const r = await k(o, 'Nobody ever says anything. {sigh}{- .7}They just... {-}stand on it.', ['Thank you for the ground.', 'It’s very good ground.'], { feel: 'sad' });
    await s(o, r ? 'It IS, isn’t it! {hop}It’s CRUMBLY! {- .5}{:tears}You noticed the CRUMBLE!' : '{take}{- 1}...{sob}Sorry. {-}It’s just {-}four hundred MILLION years.', { feel: r ? 'joy' : 'awe' }); await s(o, 'I’ll come. {- .5}I’ll come {-}UP. {-}Somewhere near the front.', { feel: 'joy' }); g.meet('wilf');
  },
  async juno(g, A) {
    const { s, k } = g, o = A.juno; await s(o, 'Glass is fine. Wire’s fine. {palm}{- .6}Know what’s wrong with it? {-}It’s OFF.', { feel: 'deadpan', act: 'point' }); await s(o, 'Who put this IN? {eyeroll}{- .5}Look at that. {-}That’s not even DANGEROUS.', { feel: 'cross', act: 'hips' }); const r = await k(o, 'I’m ONE firefly. I’ve got ONE bottom. {- .5}It’s not a big bottom.', ['You’re a light, though.', 'How many would it take?'], { feel: 'sad', act: 'palms' });
    await s(o, r ? 'Three hundred and six. {look}{- .7}And they’re ALL on their break.' : 'I’m A light. {-}THAT wants three hundred and six of us. {- .4}I measured.', { feel: 'think', act: 'stroke' }); await s(o, 'Leave it with me. {proud}{- .5}I know some people. {wink}{-}They’re very BRIGHT.', { feel: 'smug' }); g.meet('juno');
  },
  async queue(g, A) {
    const { s, k } = g, o = A.queue; await s(o, 'EXCUSE me. {-}Are you IN the queue? {-}Or are you just {- .4}STANDING there?', { feel: 'cross', act: 'halt' }); const r = await k(o, 'There’s standing, and there’s QUEUEING. {-}One of them has RULES.', ['What’s it for?', 'I’m in the queue.'], { feel: 'keen', act: 'one' });
    await s(o, r ? '{yes}Lovely. Behind me. {-}Further. {-}Further. {- .5}PERFECT.' : 'What’s it FOR? {take}{- .5}{look}Shh! {-}Don’t say that near the FRONT!', { feel: r ? 'happy' : 'shock' }); await s(o, 'A party? {gasp}{-}Is there a queue FOR it?', { feel: 'awe' }); await s(g.pip, 'A really LONG one!'); await s(o, '{sob}{- .4}I’ve waited my whole LIFE {-}to wait for THIS.', { feel: 'tears' }); g.meet('queue');
  },
  async humphrey(g, A) {
    const { s, k } = g, o = A.humphrey; await s(o, 'Good {- .8}evening. {- .5}I’d stop to chat {- .5}but I am FLYING along.', { feel: 'happy' }); const r = await k(o, 'Left on Monday. {- .4}Some say reckless. {- .4}I say {- .4}thrill-seeker.', ['Who told you about it?', 'It’s only over there.'], { feel: 'smug' });
    await s(o, r ? '{take}THERE? {- .6}ALREADY? {- .5}Good heavens. {-}I must have been doing nearly {- .5}ONE.' : 'Nobody. {- .5}But there’s always a party {-}eventually. {- .4}One simply {-}leaves early.', { feel: r ? 'shock' : 'smug' }); await s(o, 'I play the triangle. {- .4}One note. {- .4}I have been saving it {- .4}since I was SMALL.', { feel: 'bliss' }); g.meet('humphrey');
  },
};

// second time you ask, and then on the night itself
export const AGAIN = {
  magda: ['Is it now? {- .5}No. That’s fine. {shiver}{- .8}...Is it NOW?', '{gasp}Was that a DRUM? {-}Or was that my HEART? {-}They’re both SO LOUD!', '{hop}I saw a BEE! {-}A WHOLE one! {-}It was so ROUND!', 'I keep forgetting to blink. {- .5}{take}What if I MISS some?', 'ONE more? I’m not nervous. {- .4}{faint}{- 2.4}This is just how I sit.'], bruno: ['BOOM! {-}{:shy}...Sorry. {-}{:joy}BOOM!'], odette: ['{peek}{- 1.2}Is anyone looking? {-}Don’t LOOK and see if they’re looking!'], trio: ['Shh-ka, shh-ka, {jig}SHH! {-}We’ve been practising the middle.'], fig: ['Hmmmmm! {spin}{-}Sorry, darling. {-}That wasn’t the song. That was just ME.'], fenn: ['{gulp}I’m not looking down. {-}IS there a down? {-}Don’t TELL me.'], humphrey: ['Can’t {- .6}stop. {- .8}Hair’s {-}in my {-}eyes.'],
  otto: ['{count}I’ve started a LIST! {-}It’s going to need a second LIST!'], tilly: ['He’s alphabetising the guests. {eyeroll}{- .6}By KNEES.'], crumpet: ['...'], prudence: ['Breathe in. {- .4}{:hungry}Lunch. {- .4}{no}{:bliss}Breathe OUT.'], skip: ['Rule nine! {-}No smiling at the DEEP END! {look}{- .7}Rule ten: no deep end!'], gus: ['{look}{- .7}Petunia says hello. {-}{:cross}WHAT. {-}She’s POLITE.'], twig: ['{freeze}{- 1.2}Did you like that? {-}That was “Stick, Pensive”.'], ambrose: ['Tick! {twitch}That one was GOOD! {-}Tick! {-}Oh, that one was BETTER!'], shelby: ['And ANOTHER thing about me! {gasp}{-}I like it when it’s NOT raining!'], nell: ['That one’s KICKING! {gasp}{- .4}It’s Gerald. {-}It’s ALWAYS Gerald.'], reggie: ['{sniff}{- .8}A second visit. {-}TWO stars. {- .5}Don’t tell the apple.'], marguerite: ['{flourish}Still me, darling! {- .5}{:happy}Did you tell the little one?'], clem: ['BUTTON! {- .6}Not you, Button. {- .5}Button.'], stilts: ['{wobble}Sorry! Sorry! {-}That was all ME! {-}SORRY!'], wilf: ['I’m under you quite often. {- .4}{:happy}I always wave.'], juno: ['Got some replies! {-}{proud}They’re all blinking YES!'], queue: ['It MOVED! {hop}Did you SEE? {-}We’re nearly at the bit before the END!'],
};
export const PARTY = { magda: 'Seventeen years! {spin}{- .7}And do you know? {-}I’d have waited EIGHTEEN!', bruno: 'BOOM! {-}{:tears}I hit it SO HARD {-}and it said THANK YOU!', odette: 'Everybody LOOKED at me! {gasp}{- .5}And I only screamed ONCE! {hop}', trio: 'We learned a SECOND SONG! {jig}It’s the same one! {-}But LOUDER!', fig: 'Tomorrow, darling, four hundred flowers. {-}{spin}TONIGHT, NOT ONE!', fenn: 'I looked DOWN! {gasp}{-}It was all FACES! {-}{:tears}And they were NICE ones!', humphrey: 'Did you {- .5}hear it? {- .8}{proud}I thought it went {-}rather {-}WELL.', otto: 'I counted everyone! {-}Then I STOPPED counting! {take}{- .5}And they were all STILL HERE!', tilly: 'He said twenty-two. {- .5}Out LOUD. {sob}{- .4}Don’t look at me.', crumpet: 'I went to sleep and woke up with an UPSTAIRS! {spin}Are lights FOOD?', prudence: 'An HOUR among them. {-}And I only want to DANCE. {- .5}{:hungry}Mostly.', skip: 'Rule one: have fun. {- .5}{take}{- .5}There’s no rule TWO!', tock: 'The late service isn’t calling ANYWHERE! {hop}It’s just going ROUND!', gus: 'I put Petunia down. I walked away. I came BACK. {sob}{- .5}She STAYED.', twig: 'Someone asked me to DANCE! {bow}{- .8}They said, “Excuse me, STICK.”', ambrose: 'I let GO of it! {-}An hour ago! {twitch}{-}It kept going BY ITSELF!', shelby: 'I know NINETEEN PEOPLE! {hop}And I’ve told them ALL about Leaf!', nell: 'They’re ALL awake! {-}Gerald’s on the DRUMS! {eyeroll}Of COURSE he is!', reggie: 'FIVE STARS! {sob}{- .4}I’m CRYING! {-}It’s RUINING THE BIB!', halloway: '{salute}Two flypasts! {lean}{- .6}The second one, I opened an EYE.', marguerite: 'Did you see the little one? {-}Straight to the light! {sob}{- .4}That was MY entrance!', clem: 'They can DANCE. {- .7}{take}{- .5}Button. {-}I’m so SORRY, Button.', stilts: 'I’m ON the dance floor! {wobble}{-}And also slightly ABOVE it!', wilf: 'They’re dancing {-}on my GROUND. {sob}', juno: 'Asked for three hundred and six. {proud}{- .4}{:tears}Every one of ’em came.', queue: 'We got to the FRONT! {gasp}{- .4}It was THIS! {-}It was this the WHOLE TIME!' };

// things you overhear if you happen to be passing
export const BARK = {
  magda: ['{gasp}What’s THAT? {-}Is that a TWIG?', 'The ceiling’s so HIGH up here!', '{take}Something MOVED! {-}It was me!'], bruno: ['Nice cloud. {- .5}Ooh. {-}Nicer cloud.', '{sigh}Any minute now.'], odette: ['{shiver}Don’t look, don’t look, don’t look.', 'Was that a FOOTSTEP?'], otto: ['Eighteen, nineteen. {stomp}You BREATHED.', '{specs}It is NOT the elbow’s fault.'], tilly: ['He’s started again.', '{yawn}Wake me at twenty-two.'], crumpet: ['{bite}Nom. {-}Nom. {-}Was that my BED?', 'This leaf’s good. {-}That leaf’s BETTER.'], prudence: ['I am not hungry. {-}I am a LEAF.', '{gulp}Everyone looks so {-}well.'],
  skip: ['NO SPLASHING! {-}Oh. {-}Carry on.', 'Rule forty! {-}No {-}WOBBLING!'], tock: ['MIND THE GAP! {-}There isn’t one! MIND IT ANYWAY!', 'Next stop, STONE!'], gus: ['Nearly there, Petunia. {-}WHO SAID THAT?', '{puff}Left a bit. {-}LEFT a bit.'], twig: ['Rustle. {- .6}Rustle.', 'I am one with the BARK.'], ambrose: ['Tick. {twitch}Tick. {-}WAS that a tick?', 'Don’t look at the SUN. It’s LISTENING.'], shelby: ['Hello. {-}Hello! {-}HELLO. {- .5}No. {-}Hello?', 'No, YOU hang on, Leaf.'], nell: ['GERALD. {-}Put your brother DOWN.', '{count}Thirty-eight, {-}thirty-eight, {-}who MOVED?'], reggie: ['{sniff}Derivative.', 'I have licked better PUDDLES.'], halloway: ['{gulp}Is that higher than yesterday?', '{salute}Carry on, that leaf!'],
  marguerite: ['No photographs. {- .6}{look}...Anybody?', 'This is my GOOD side. {spin}So’s this.'], clem: ['Come by, Button. {- .5}Other Button.', '{yawn}Yup.'], stilts: ['Sorry! {-}SORRY! {-}Was that your HOUSE?', 'Left leg! {-}OTHER left leg!'], wilf: ['{sigh}Lovely bit of soil, that.'], juno: ['Who wired this? {-}A WASP?', '{palm}It’s not even PLUGGED IN.'], queue: ['No pushing.', 'I’ve been behind that head since NOON.', 'Is this the END? {-}It’s a good end.'], humphrey: ['Wheeeeee.', 'Overtaken {-}by a MUSHROOM.'], fig: ['{swoon}Tell my mother I was FLUFFY.', 'Three hundred and ninety-eight...'], fenn: ['That was the WIND!'], marble: ['I’m a marble.', 'Tee hee.', 'Nobody here but us MARBLES!', 'Roll along, please.'], crew: ['Left, left, left, {-}right, right, RIGHT!', 'Are we nearly there? {-}We went PAST there.', 'Whose idea was a LEAF?', 'Lift with your KNEES! {-}ALL of them!', 'I can’t see! {-}Is it GREEN?'],
};
// little scenes between neighbours
export const DUET = [['otto', 'Twenty-one!', 'tilly', '{eyeroll}Elbow.'], ['tilly', 'You’ve got a smudge.', 'otto', '{fright}WHERE?'], ['w1', 'Is it heavy?', 'w2', 'It’s a PETAL, Colin.'], ['w0', 'STOP!', 'w1', '{fright}WHAT?'], ['w3', 'Swap?', 'w4', 'No.']];
