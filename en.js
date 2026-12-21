// Engelse vertaling van Schaduwzaak. Wordt alleen gebruikt als S.lang==='en'.
const EN=(()=>{
const TH={
 academie:{title:'Nightraven Academy',tag:'Map of the academy',victim:'Professor Morrow',
  rooms:['Library','Potions Room','Great Hall','Star Tower','Greenhouse','Dungeon','Chapel'],
  feats:{boek:'bookcase',beeld:'statue',tapijt:'rug',kaars:'candle',ketel:'cauldron',kristal:'crystal'},
  cases:[
   [(v,k,K)=>`Midnight. <b>${v}</b> has been found dead in the old academy. ${K} students were still awake. Where was everyone, and who did it?`,'Mystery solved'],
   [(v,k,K)=>`Midnight. <b>${v}</b> lies in a deep, enchanted sleep. Someone put a curse on him. ${K} students were still awake. Who was it?`,'Curse broken'],
   [(v,k,K)=>`The old star chart of <b>${v}</b> has vanished. He had dozed off for a moment and noticed nothing. ${K} students were still awake. Who is the thief?`,'Thief unmasked'],
   [(v,k,K)=>`Someone slipped a sleeping draught into the tea of <b>${v}</b>. Now he lies unconscious and his wand is gone. ${K} students were still awake. Who was behind it?`,'Mystery solved'],
   [(v,k,K)=>`The golden hourglass from the office of <b>${v}</b> has vanished. Without it, time in the academy stands still. ${K} students were still awake. Who has the hourglass?`,'Thief unmasked'],
   [(v,k,K)=>`<b>${v}</b> lies unconscious at the foot of the spiral staircase. He didn't fall: someone pushed him. ${K} students were still awake. Who was it?`,'Culprit unmasked'],
   [(v,k,K)=>`Every grade in the exam book of <b>${v}</b> was changed last night, in handwriting that looks almost like his own. ${K} students were still awake. Who is the forger?`,'Forger unmasked'],
   [(v,k,K)=>`The cage of Nox, the silver raven of <b>${v}</b>, is open and the raven has flown. ${K} students were still awake. Who opened the cage?`,'Mystery solved'],
   [(v,k,K)=>`<b>${v}</b> has been turned to stone, in the middle of a sentence. Only whoever cast the spell can turn him back. ${K} students were still awake. Who was it?`,'Spell broken'],
   [(v,k,K)=>`The seal on a secret letter to <b>${v}</b> has been broken and the letter has been read. ${K} students were still awake. Who is the spy?`,'Spy unmasked'],
   [(v,k,K)=>`<b>${v}</b> ate a chocolate that was lying on his desk and became terribly ill. It was poisoned. ${K} students were still awake. Who is the poisoner?`,'Poisoner unmasked'],
   [(v,k,K)=>`The key to the forbidden wing was taken from the key ring of <b>${v}</b>, and this morning the door stood open. ${K} students were still awake. Who went in?`,'Mystery solved'],
   [(v,k,K)=>`A ghostly illusion gave <b>${v}</b> such a fright that he fainted. A prank that got out of hand. ${K} students were still awake. Who conjured the ghost?`,'Prankster unmasked'],
   [(v,k,K)=>`The potion of <b>${v}</b> exploded in his hands. Someone had swapped two bottles. ${K} students were still awake. Who is the saboteur?`,'Saboteur found']]},
 arena:{title:'Arena Zero',tag:'Sector map',victim:'Mentor Kael',
  rooms:['Forest','Riverbank','Rocks','Supplies','Swamp','Caves','Ruins'],
  feats:{boom:'tree',rots:'boulder',water:'puddle',vuur:'campfire',kist:'supply crate',struik:'berry bush'},
  cases:[
   [(v,k,K)=>`Day 3 in the arena. At sunrise <b>${v}</b> was found knocked out. ${K} players were nearby. Reconstruct the night and unmask the culprit.`,'Culprit unmasked'],
   [(v,k,K)=>`While <b>${v}</b> was asleep, all his supplies were stolen. ${K} players were nearby. Who is the thief?`,'Thief unmasked'],
   [(v,k,K)=>`<b>${v}</b> was lured into a trap and lies stunned on the ground. ${K} players were nearby. Who set the trap?`,'Trap uncovered'],
   [(v,k,K)=>`Someone sabotaged the gear of <b>${v}</b>. He is injured and out of the game. ${K} players were nearby. Who is the saboteur?`,'Saboteur found'],
   [(v,k,K)=>`The map with the only safe route out of the arena has vanished from the backpack of <b>${v}</b>. ${K} players were nearby. Who is the thief?`,'Thief unmasked'],
   [(v,k,K)=>`The signal fire of <b>${v}</b> was put out, so the rescue drone flew right past. ${K} players were nearby. Who put out the fire?`,'Saboteur found'],
   [(v,k,K)=>`<b>${v}</b> drank from his canteen and got sick. Someone had squeezed poisonous swamp berries into it. ${K} players were nearby. Who is the poisoner?`,'Poisoner unmasked'],
   [(v,k,K)=>`The medical kit of <b>${v}</b> is gone and his wound is getting infected. ${K} players were nearby. Who stole it?`,'Thief unmasked'],
   [(v,k,K)=>`At sunrise <b>${v}</b> is found tied to a tree, with a sack over his head. ${K} players were nearby. Who ambushed him?`,'Culprit unmasked'],
   [(v,k,K)=>`A fake radio message sent <b>${v}</b> straight into an ambush. ${K} players were nearby. Who is the traitor?`,'Traitor unmasked'],
   [(v,k,K)=>`A tranquilizer dart hit <b>${v}</b> in the shoulder. He saw no one. ${K} players were nearby. Who fired the dart?`,'Shooter unmasked'],
   [(v,k,K)=>`The supply pack that was floating down on a parachute for <b>${v}</b> now lies at the bottom of the river. ${K} players were nearby. Who threw it in?`,'Saboteur found'],
   [(v,k,K)=>`Someone threw a wasps' nest into the hideout of <b>${v}</b>. He came out covered in stings. ${K} players were nearby. Who did it?`,'Culprit unmasked'],
   [(v,k,K)=>`The secret hideout of <b>${v}</b> was given away. During the night his camp was looted. ${K} players were nearby. Who betrayed him?`,'Traitor unmasked']]}};
const BADGES={dag:['Daily sleuth','Solve a case of the day.'],week:['Unshakeable','Solve the case of the day 7 days in a row.'],nachtraaf:['Nightraven unmasked','Finish the Academy story.'],
 zero:['Winner of Zero','Finish the Arena Zero story.'],eerste:['First case','Solve your first case.'],helder:['Clear mind','Solve a case without hints.'],snel:['Lightning fast','Solve a case within 3 minutes.'],
 gem:['Sharp-witted','Solve a medium case.'],moeilijk:['Master sleuth','Solve a hard case.'],werelden:['Two worlds','Solve a case in both worlds.'],vijf:['Regular sleuth','Solve 5 cases.'],
 tien:['Legend','Solve 10 cases.'],onfeilbaar:['Infallible','Solve 3 hard cases without hints.']};
const RANKS=['Rookie','Sleuth','Investigator','Inspector','Chief Inspector','Master Detective','Legend of the Shadow'];
const CAMP={academie:['The Secret of the Nightraven',[['Chapter I','The first year','Strange things are happening in the old academy. Professor Morrow is counting on your sharp eye. Two new students, Milou and Olaf, are out in the corridors at night suspiciously often.'],
  ['Chapter II','The forbidden wing','The clues lead to the corridors where no student is allowed. Someone is hiding something.'],['Chapter III','The Nightraven unmasked','One mind is behind it all. Milou whispers that she knows who the Nightraven is, but she won\'t say. The last cases are the hardest.']]],
 arena:['The Games of Zero',[['Round I','The first day','The Games begin. Mentor Kael keeps an eye on everything, but not for long.'],['Round II','The swamp','Allies become rivals. Olaf teams up with no one, and Milou hears everything that is whispered in the camp. Trust only the facts.'],['Round III','The final','Only a few players are left, Olaf and Milou among them. Who will last the longest? Unmask the last culprit.']]]};
const SHOP={frame:['Board frames',['Standard','Golden frame','Moon silver','Emerald','Obsidian','Fire glow','Prism']],fx:['Placement effects',['Sparks','Star shower','Hearts','Rose petals','Snowflakes','Lightning','Raven feathers']],
 thema:['Board themes',['Standard','Winter night','Blossom rain','Starry sky','Pumpkin night']],ring:['Portrait rims',['Classic','Golden rim','Neon','Rune glow','Shadow fire']]};
const STN={frame:'Frame',fx:'Effect',thema:'Theme',ring:'Rim'};
const CHAL={moei3:'Solve 3 hard cases',clean2:'Solve 2 cases without hints or tips',snel1:'Solve a case within 2 minutes',arena4:'Solve 4 cases in Arena Zero',acad4:'Solve 4 cases in the Academy',
 camp2:'Play 2 cases from the story',dag2:'Solve the case of the day twice',ster12:'Earn 12 stars',gem3:'Solve 3 medium cases'};
const VLIST={academie:['Professor Morrow','Professor Vael','Master Ashby','Madame Duval'],arena:['Mentor Kael','Coach Brann','Doctor Holt','Silas Vane']};
const ROOMI={kleed:'Round rug',plant:'House plant',lamp:'Floor lamp',kapstok:'Coat rack',bureau:'Writing desk',stoel:'Armchair',kast:'Bookcase',globe:'Globe',prikbord:'Pinboard with red strings',grammofoon:'Gramophone',telescoop:'Telescope',haard:'Fireplace'};
const PETS={raaf:'Raven',kat:'Black cat',vos:'Fox',uil:'Snowy owl',fret:'Ferret',draak:'Mini dragon'};
const PETL={raaf:['Caw! I saw something shiny.','I know all the secrets of the tower.','Another case? I\'ll help.'],kat:['Meow. I was here the whole time.','I can see everything in the dark.','Purr... you\'re clever.'],
 vos:['I smell a trail!','Being sly is a talent too.','Shall we hunt down the culprit?'],uil:['Hoo-hoo. Think it through calmly.','Who, who, who was it?','I work best at night.'],
 fret:['I hid your socks, sorry!','Shall we play?','I fit through every crack!'],draak:['Rawr! (a tiny bit of fire)','I guard your treasures.','One day I\'ll be huge!']};
const TIPS={academie:['Start with the clue that tells you the most.','Cross out squares that can\'t work. It keeps the board tidy.','Every row and column gets only one person. The victim too.','One person per room. Only the culprit shares a room with the victim.','The stars don\'t lie. Neither does a clue.'],
 arena:['Start with what\'s certain. Then the rest falls into place.','Blocked squares? Nobody stands there. Use that.','One per row, one per column. No exceptions.','One player per sector. Except the culprit: they were with the victim.','Stay sharp. The culprit is counting on you to miss something.']};
const LINES={
 Raven:{place:['Here. I can see everything from here.','Exactly where I wanted to be.','Quiet. I\'m watching.'],bad:['That doesn\'t match what I said.','Read my words again.'],pick:['Choosing me? Wise.','I don\'t say much. But what I say is true.']},
 Lillith:{place:['Nice spot. I\'d have picked it myself.','Good. Three moves ahead.','Hm, clever.'],bad:['Oh darling, that\'s not what I said.','That doesn\'t fit my story.'],pick:['Me? What an honour.','Listen carefully to what I say.']},
 Kaida:{place:['I stand strong here.','Good. Next.','Ready for action.'],bad:['No. That\'s not how it was.','Look at my clue again.'],pick:['I\'m ready.','Put me down. Quickly.']},
 Nyra:{place:['Logical. This checks out.','Interesting pattern.','Yes, that follows from the facts.'],bad:['That contradicts my statement.','There\'s a flaw in the reasoning here.'],pick:['Let\'s analyse this.','There\'s always a pattern.']},
 Luna:{place:['Oh, what a lovely spot.','The stars are nodding.','I feel at home here.'],bad:['Hmm, the stars say something else.','That doesn\'t feel right.'],pick:['Hello! Where shall I stand?','I already dreamed about this.']},
 Elian:{place:['I had a good feeling about it.','Yes, this is right.','Just as I thought.'],bad:['Hm, this doesn\'t feel right.','I think I said something else.'],pick:['Happy to help.','I already had a hunch.']},
 Kaden:{place:['Fine. I stand where I want.','Nobody tells me where to stand. Except you.','Okay, just this once.'],bad:['No way. Read what I said.','I definitely didn\'t stand there.'],pick:['What do you want from me?','Rules? Oh, go on then.']},
 Devi:{place:['Adventure! Good spot.','I can see the exit from here.','Great, on to the next one!'],bad:['Oops, that doesn\'t match my story.','No no, I was somewhere else.'],pick:['Yes! Where are we going?','Put me down, I\'m ready!']},
 Milou:{place:['Shh. Nobody can hear me here.','Right where the secrets are.','Good. My lips are sealed.'],bad:['Psst, that doesn\'t match what I whispered.','No, listen closely to my words again.'],pick:['Come closer, I\'ll tell you a secret.','I know more than I say.']},
 Olaf:{place:['Here I stand. Try moving me.','Solid spot.','Fine, I\'m staying here.'],bad:['No way, I wasn\'t there.','Nope. Check my story again.'],pick:['Just say the word, boss.','I\'m not scared of anything.']}};
const TUT=[['The goal','The victim lies in one of the rooms. Put everyone in the right place. Whoever stands <b>in the same room as the victim</b> is the <b>culprit</b>.'],
 ['One per row and column','In <b>every row</b> and <b>every column</b> there is exactly <b>one person</b>. The victim counts too.'],
 ['One per room','Each room holds at most <b>one person</b>. Only the culprit shares a room: with the victim.'],
 ['Objects','Nobody can stand on a <b>striped</b> object. <b>Directly next to</b> means left, right, above or below (green). <b>Diagonally next to</b> means exactly one square diagonally (yellow).'],
 ['Somewhere left or above','<b>Somewhere left of</b> means: in a column further to the left, no matter how far. <b>Somewhere above</b> works the same way.'],
 ['How to play','Pick a character below the board and tap a square. <b>Long-press</b> to cross out a square. Use <b>Notes</b> to place dots when you\'re not sure yet. Every case has exactly one solution.']];
const NUMW=['zero','one','two','three','four','five','six'];
const CHARS={Raven:['The Shadow','Quiet, sharp and sees everything others miss.','I say little. I remember everything.'],
 Lillith:['The Strategist','Charming, cunning and always three moves ahead.','Every plan has a weak spot. I find it.'],
 Kaida:['The Warrior','Determined, fast and never gives up.','Being scared is fine. Giving up is not.'],
 Nyra:['The Thinker','Analytical, curious and full of ideas.','There\'s always a pattern.'],
 Luna:['The Dreamer','Calm, dreamy and surprisingly clever.','The stars will tell you, if you look closely.'],
 Elian:['The Seer','Friendly, observant and a little mysterious.','I had a feeling about it.'],
 Kaden:['The Rebel','Bold, loyal and doesn\'t care about rules.','Rules? Those are for other people.'],
 Devi:['The Adventurer','Energetic, brave and always up for an adventure.','Where\'s the next exit?'],
 Milou:['The Whisperer','Hears everything, knows every secret and never tells.','I know something you don\'t.'],
 Olaf:['The Tough One','Fearless, strong and never lets anyone scare him.','Scared? Me? Never heard of it.']};
// vaste teksten in de HTML (exacte tekst -> Engels)
const TXT={'Twee werelden. Eén dader. Jij ontrafelt het.':'Two worlds. One culprit. You crack the case.','Wereld I':'World I','Wereld II':'World II','Nachtraaf Academie':'Nightraven Academy',
 'Mysterieus, elegant en vol magie.':'Mysterious, elegant and full of magic.','Betreed de academie':'Enter the academy','Overleven. Vechten. Ontmaskeren.':'Survive. Fight. Unmask.','Stap de arena in':'Step into the arena',
 'Mijn kamer':'My room','Schatkamer':'Treasury','Dossiers':'Files','Uitleg':'Rules','Scherm':'Screen','Academie':'Academy','Bord':'Board','Aanwijzingen':'Clues','Notities':'Notes',
 'Hulp: rijen en kolommen van geplaatste personen donker maken':'Help: shade the rows and columns of people you placed',
 'Extra hulp: laat zien als een plek botst met een aanwijzing (maakt het makkelijker)':'Extra help: show when a spot clashes with a clue (makes it easier)',
 'Controleer':'Check','Terug':'Undo','Wis':'Clear','Pauze':'Pause','Nieuwe zaak':'New case','Gepauzeerd':'Paused',
 'De tijd staat stil. Het bord is verborgen, dus niet stiekem verder puzzelen.':'Time stands still. The board is hidden, so no sneaky puzzling.','Verder spelen':'Keep playing',
 'Draai je telefoon voor de mooiste weergave':'Turn your phone for the best view','Volledig scherm':'Full screen','Begrepen':'Got it','Geluid':'Sound','Muziek':'Music','Geluidseffecten':'Sound effects','Klaar':'Done',
 'Speurderskamer':'Detective\'s room','Meubels':'Furniture','Huisdieren':'Pets','Tik om te beginnen':'Tap to start','▶ Bekijk de intro':'▶ Watch the intro',
 'Draai je telefoon voor groot beeld':'Turn your phone for a bigger picture','Overslaan ›':'Skip ›','Nieuw in Schaduwzaak':'New in Schaduwzaak','Aan de slag':'Let\'s go','Zo speel je':'How to play',
 'Vorige':'Previous','Volgende':'Next','Alle regels op een rij':'All the rules at a glance'};
const ATTR={'Terug naar de wereldkeuze':'Back to world select','Volledig scherm':'Full screen','Geluid aan of uit':'Sound on or off','Dossiers':'Files','Spelregels':'Rules','Vorig personage':'Previous character',
 'Volgend personage':'Next character','Puzzelbord':'Puzzle board','Sluiten':'Close','Terug':'Undo','Wis bord':'Clear board','Pauze':'Pause','Nieuwe zaak':'New case'};
const HTML={'#fsov p':'On an iPhone a website isn\'t allowed to go full screen by itself. Here\'s how to fit as much of the game on screen as possible:',
 '#fsov ol':`<li><b>Turn your phone</b> sideways. The address bar gets smaller.</li><li>In Safari, tap the <b>menu icon on the left of the address bar</b> and choose <b>Hide Toolbar</b>. Tap the top of the screen to bring the bar back.</li><li>Even better: tap <b>Share</b> and choose <b>Add to Home Screen</b>. Then you get your own icon to open the game quickly.</li>`,
 '#newov ul':`<li><b>Milou is now The Whisperer</b>, and Milou and Olaf have a part in the story.</li><li><b>English!</b> Switch between Dutch and English with the language button in the main menu.</li><li><b>Six new victims.</b> Professor Vael, Master Ashby and Madame Duval in the academy, Coach Brann, Doctor Holt and Silas Vane in the arena.</li><li><b>Moving story scenes</b> at the start of every story case, and an intro film on the start screen.</li><li><b>Two new characters: Milou and Olaf.</b> Milou, the whisperer who knows every secret, and Olaf, the toughest of them all.</li><li><b>My room.</b> Decorate your own detective's room and choose a pet.</li><li><b>Treasury.</b> Earn Shadow coins and buy board frames, effects, themes and portrait rims.</li><li><b>Weekly challenges, case of the day, ranks and records.</b></li><li><b>Story.</b> Two storylines with 12 cases each, all the way to the finale.</li>`,
 '#rulov details ol':`<li>In <b>every row</b> and <b>every column</b> there was exactly <b>one person</b>, the victim included.</li><li>Each <b>room</b> held at most <b>one person</b>. Only the <b>culprit</b> was in a room together with the <b>victim</b>.</li><li>Nobody can stand on a square with a <b>striped object</b> (like a bookcase or a tree).</li><li>"<b>On a square with</b>" means: the object is in the same square. "<b>Directly next to</b>" means: in the square to the left, right, above or below.</li><li>"<b>Somewhere left of</b>" means: in a column further to the left, no matter how far. The same goes for "somewhere above".</li><li>"<b>Diagonally next to</b>" means: exactly one square diagonally.</li><li>With the clues and these rules you can give everyone exactly one spot. The <b>culprit</b> is whoever stood in the <b>same room</b> as the victim.</li>`};
function apply(o){
 for(const w of ['academie','arena']){const s=TH[w],d=o.TH[w];d.title=s.title;d.tag=s.tag;d.victim=s.victim;d.rooms=s.rooms.slice();for(const f in s.feats)if(d.feats[f])d.feats[f].n=s.feats[f];
  d.cases.forEach((c,i)=>{if(s.cases[i]){c.story=s.cases[i][0];c.win=s.cases[i][1]}})}
 o.BADGES.forEach(b=>{const t=BADGES[b.id];if(t){b.n=t[0];b.d=t[1]}});
 o.RANKS.forEach((r,i)=>{if(RANKS[i])r[1]=RANKS[i]});
 for(const w in CAMP){const c=o.CAMP[w];c.title=CAMP[w][0];c.ch.forEach((h,i)=>{[h.n,h.t,h.d]=CAMP[w][1][i]})}
 for(const k in SHOP){o.SHOP[k].t=SHOP[k][0];o.SHOP[k].items.forEach((it,i)=>{if(SHOP[k][1][i])it[1]=SHOP[k][1][i]})}
 Object.assign(o.STN,STN);o.CHAL.forEach(c=>{if(CHAL[c.id])c.t=CHAL[c.id]});
 for(const w in VLIST)o.VLIST[w].forEach((v,i)=>{if(VLIST[w][i])v.n=VLIST[w][i]});
 o.ROOMI.forEach(r=>{if(ROOMI[r[0]])r[1]=ROOMI[r[0]]});o.PETS.forEach(p=>{if(PETS[p[0]])p[1]=PETS[p[0]]});
 Object.assign(o.PETL,PETL);Object.assign(o.TIPS,TIPS);Object.assign(o.LINES,LINES);
 o.TUT.forEach((t,i)=>{if(TUT[i]){t.h=TUT[i][0];t.p=TUT[i][1]}});NUMW.forEach((n,i)=>o.NUMW[i]=n);
 for(const n in CHARS)if(o.CHARS[n])[o.CHARS[n].role,o.CHARS[n].trait,o.CHARS[n].quote]=CHARS[n];
 // vaste HTML
 for(const sel in HTML){const el=document.querySelector(sel);if(el)el.innerHTML=HTML[sel]}
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const t=n.textContent.trim();if(t&&TXT[t])n.textContent=n.textContent.replace(t,TXT[t])});
 document.querySelectorAll('[aria-label],[title]').forEach(el=>{['aria-label','title'].forEach(a=>{const v=el.getAttribute(a);if(v&&ATTR[v])el.setAttribute(a,ATTR[v])})});
 document.documentElement.lang='en'}
return {apply}})();
