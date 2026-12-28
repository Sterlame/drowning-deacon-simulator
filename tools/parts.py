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
}
for n, js in SHOTS.items():
    ev("()=>{const g=__game;g.S.god=0;%s}" % js); pg.wait_for_timeout(300); p = '/tmp/%s.png' % n; pg.screenshot(path=p); ev("()=>{document.getElementById('black').style.opacity=0}")
    Image.open(p).convert('RGB').resize((320, 200), 0).quantize(128).save(f'{R}/img/parts/{n}.png', optimize=True)
os._exit(0)
