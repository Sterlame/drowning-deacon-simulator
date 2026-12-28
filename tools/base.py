import sys,threading,http.server,functools
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def open_game(port,w=390,h=780,begin=True):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=''+ROOT+''));threading.Thread(target=s.serve_forever,daemon=True).start()
    p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':w,'height':h})
    pg.on('console',lambda m:print('CON',m.text[:300]) if m.type=='error' or (m.type=='warning' and 'GPU stall' not in m.text) else None);pg.on('pageerror',lambda e:print('ERR',e))
    if begin!='voices': pg.add_init_script("try{localStorage.setItem('gotf-fan-voices','0')}catch(e){}")
    pg.goto('http://127.0.0.1:%d/'%port);pg.wait_for_function('window.__game',timeout=60000);pg.evaluate("__game.stop()")
    return pg
SETUP="""([n,x,z,f,o])=>{const g=__game;g.S.mode='play';g.S.busy=false;document.getElementById('hud').hidden=false;document.getElementById('narr').classList.remove('on');
 for(const k of ['square','tanks','tow','towend','beg','protest','rock','t0','t1','t2','t3','boat','quay','quay2','pier','gap','plaza','dockn','cause','plaza2','m0','m1','m2','m3','m4','m5','m6','mw','r1','r2','r3','r4','r5','r6','tw','t5','t6','v1','v2','v3'])g.S.heard[k]=1;g.S.met.vista=1;Object.assign(g.S,o.S||{});Object.assign(g.S.met,o.met||{});
 g.S.met.shut=1;if(z>198)g.mole.reset();g.view.setArea(g.areaAt(x,z));g.place([x,z],f);g.snap();g.quest();for(let i=0;i<(o.n||10);i++)g.step(.03);for(let i=0;i<2;i++){g.S.fade=1;g.draw(.03)}}"""
