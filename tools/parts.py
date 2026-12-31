"""The little pictures on the chapter list, photographed in the game itself. python3 tools/parts.py -> img/parts/*.png"""
import sys, os; from base import open_game; from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); pg = open_game(int(os.environ.get('PORT', '9301')), 640, 400); ev = pg.evaluate
pg.add_style_tag(content='#hud,#narr,#talk,#cap,#skip,#title{visibility:hidden!important}')
ev("()=>{window.T=n=>{for(let i=0;i<n;i++)__game.step(.04);__game.S.fade=1;__game.draw(.03);__game.draw(.03)}}")
SHOTS = {
 'church': "g.jump({done:{door:1},at:[20.6,133.8]});T(20)",
 'town': "g.jump({check:1,at:[33.4,90.2]});T(20)",
 'harbour': "g.jump({check:4,met:{vista:1},at:[36.5,55.2]});T(20)",
 'breakwater': "g.jump({check:9,mole:8});g.S.god=1;g.place([21.6,223.4]);g.P.y=g.mole.deckAt(21.6,223.4);for(let i=0;i<900&&g.S.sea<.9;i++)g.step(.03);for(let i=0;i<20;i++)g.step(.03);T(1)",
 'tower': "g.jump({check:10});T(30)",
 'lamp': "g.jump({check:17,at:[34.6,187.4]});T(24)",
 'streets': "g.jump({two:0,then:()=>{}});g.place([48.2,362.6],-1.4);g.snap();T(20)",
 'underpass': "g.jump({two:1});g.place([39.2,379.4],.3);g.snap();T(20)",
 'round': "g.jump({two:1.5});g.S.met.school=1;g.two.afloat([20.6,1444.4,0]);T(6);g.two.C.said3={window:1};g.snap();T(8)",
 'flats': "g.jump({two:2});g.place([27.4,397.4],-2.6);g.snap();T(20)",
 'wall': "g.jump({two:4,met:{k:2}});g.place([22.6,435.8],0);g.P.sack=1;g.two.setWall(4);g.two.C.tide.t=54;g.snap();T(12)",
 'lane': "g.jump({two:0,ch:3,then:()=>{}});g.two.C.car.x=17;T(10);g.snap();T(10)",
 'fords': "g.jump({two:2,ch:3});Object.assign(g.two.C.car,{x:50.6,z:517.6,a:.05});g.two.C.t=4.6;T(2);g.snap();T(2)",
 'village': "g.jump({two:5,ch:3});g.place([24.6,635.2],-2.4);g.snap();T(20)",
 'gold': "g.jump({two:6,ch:3});g.place([15.9,711.2],Math.PI);g.S.met.gold=1;g.two.C.gold=1;g.snap();T(30)",
 'hall': "g.jump({two:0,ch:4,then:()=>{}});g.place([12.4,788.6],2.6);g.S.god=1;for(let i=0;i<420;i++)g.step(.03);while(((g.two.hall()-3.3)%5.2+5.2)%5.2<.4||((g.two.hall()-3.3)%5.2+5.2)%5.2>.45)g.step(.02);g.S.heard.yellow=1;g.snap();T(1)",
 'library': "g.jump({two:2,ch:4,met:{case0:1}});g.place([17,809.4],0);g.snap();T(8)",
 'porter': "g.jump({two:3,ch:4});g.place([12.8,844],3.1);g.snap();T(16)",
 'roof': "g.jump({two:5,ch:4});g.place([18.6,882.4],.8);g.snap();T(24)",
 'simon': "g.jump({two:6,ch:4});g.place([15.9,881.2],-2.4);g.two.C.hushed=1;g.snap();T(24)",
 'wing': "g.jump({two:0,ch:5,then:()=>{}});g.place([24.6,929.6],-1.2);g.snap();T(20)",
 'harbourst': "g.jump({two:1,ch:5,then:()=>{}});g.place([15.2,1053.4],2.8);g.snap();T(20)",
 'day2': "g.jump({two:3,ch:5,then:()=>{}});g.S.met.count2=1;g.place([17.4,936.8],-1.5);g.snap();T(20)",
 'house': "g.jump({two:4,ch:5,met:{bcoat:1,bglasses:1,btea:1,bbook:1,blist:1,rang:1,bell:1},then:()=>{}});g.place([14.6,1080],2.4);g.snap();T(20)",
 'day3': "g.jump({two:6,ch:5,then:()=>{}});g.place([18.4,930],0);g.snap();T(20)",
 'shop': "g.jump({two:7,ch:5,then:()=>{}});g.place([19.6,1108],2.6);g.S.god=1;for(let i=0;i<900;i++){g.step(.02);const p=g.two.clockOf(2);if(p>1.45&&p<1.5&&g.two.C.shop>7)break}g.snap();T(0)",
 'day4': "g.jump({two:9,ch:5,then:()=>{}});g.place([24.4,930],.4);g.snap();T(20)",
 'block': "g.jump({two:1,ch:6,then:()=>{}});g.place([20,1130.2],-.6);g.snap();T(20)",
 'chain': "g.jump({two:2,ch:6,met:{clip1:1,arm6:0},then:()=>{}});for(let i=0;i<30;i++)g.step(.02);g.S.sea=0;{const c=g.two.C;c.stop=2;c.said.lorry=c.said.ark=1;c.s=62;const [x,z,r]=g.two.along(57.5);g.place([x,z],r);g.S.met.arm6=1;g.snap();T(6)}",
 'supper': "g.jump({two:3,ch:6,then:()=>{}});g.place([18.6,1229.2],-2);g.snap();T(20)",
 'told': "g.jump({two:4,ch:6,then:()=>{}});g.place([22,1272],-1.5);g.snap();T(20)",
 'was': "g.jump({two:5,ch:6,then:()=>{}});g.place([19.6,1271],2.8);g.snap();T(20)",
 'silence': "g.jump({two:6,ch:6,then:()=>{}});g.snap();T(6)",
 'plank': "g.jump({two:8,ch:6,met:{beam6:1},then:()=>{}});g.two.C.beam=1;g.two.folk().matt.x=17.4;g.place([21,1197.2],1.5);g.snap();T(8)",
 'ark': "g.jump({two:0,ch:7,then:()=>{}});g.place([17,1197.6],1.5);g.snap();T(20)",
 'evenings': "g.jump({two:1,ch:7,then:()=>{}});g.place([17.4,1310.8],1);g.snap();T(20)",
 'tent': "g.jump({two:3,ch:7,then:()=>{}});g.place([50.6,1382],1);g.snap();T(20)",
 'bag': "g.jump({two:4,ch:7,then:()=>{}});g.place([30.2,1372.2],1);g.snap();T(20)",
 'push': "g.jump({two:5,ch:7,then:()=>{}});g.place([31,1369.6],3.1);g.snap();T(20)",
 'said': "g.jump({two:6,ch:7,then:()=>{}});g.snap();T(20)",
 'door': "g.jump({two:7,ch:7,then:()=>{}});g.place([19.6,1326.6],3.1);g.two.C.group=2;g.two.C.open=1;g.two.C.busy=1;g.snap();T(40)",
 'rain': "g.jump({two:8,ch:7,then:()=>{}});g.place([17.6,1373],-1.5);g.snap();T(20)",
 'jacob': "g.jump({two:6});g.two.C.sit=0;g.place([20.6,433.6],.4);g.P.sack=1;g.snap();T(24)",
}
for n, js in SHOTS.items():
    if len(sys.argv) > 1 and n not in sys.argv[1].split(','): continue
    ev("()=>{const g=__game;g.S.god=0;%s}" % js); pg.wait_for_timeout(300); p = '/tmp/%s.png' % n; pg.screenshot(path=p); ev("()=>{document.getElementById('black').style.opacity=0}")
    Image.open(p).convert('RGB').resize((320, 200), 0).quantize(128).save(f'{R}/img/parts/{n}.png', optimize=True)
os._exit(0)
