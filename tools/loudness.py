"""Renders every sound in js/foley.js and works out how far to turn each one up or down.
Loudness is the loudest 60 ms between 250 Hz and 7 kHz, which is roughly what a phone can play. python3 tools/loudness.py [write]"""
import sys,os,re,threading,http.server,functools,base64,numpy as np,json
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WANT=dict(creak=-25,wood=-26,stone=-27,metal=-26,splash=-24,drip=-32,thud=-24,scrape=-22,cloth=-37,handle=-43,click=-27,ratchet=-24,chain=-29,gears=-23,gate=-21,door=-22,suck=-21,crash=-15,rumble=-21,thunder=-16,gull=-31,knock=-21,ring=-28,squeal=-29,jet=-25,car=-24,whoosh=-24,groan=-21,bump=-25,match=-25,dry=-33,squelch=-27,dog=-34,siren=-36,collapse=-13,shields=-23,boots=-28,puff=-29,far=-34,shovel=-29,sack=-24,pat=-27,oar=-30,kettle=-38,song=-33,choir=-35,dance=-24,buzzer=-26,pipeknock=-26,keys=-30,whistle=-29,mallet=-27,phone=-34,bong=-28,doorbell=-26,glass=-22,bang=-9,horn=-15,slam=-17,rise=-24,sit=-28,spoon=-28,cough=-25,mic=-28,micoff=-26,page=-31,pencil=-33,pour=-30,bus=-23,sob=-31,sigh=-31,birds=-26,heart=-22)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8472),functools.partial(Q,directory=ROOT));threading.Thread(target=s.serve_forever,daemon=True).start()
p=sync_playwright().start();b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e))
pg.route('**/blank.html',lambda r:r.fulfill(body='<html></html>',content_type='text/html'));pg.goto('http://127.0.0.1:8472/blank.html')
pg.evaluate("""async()=>{window.fx=await import('/js/foley.js');window.shot=async n=>{const c=new OfflineAudioContext(2,44100*7,44100),g=c.createGain();g.gain.value=.7;g.connect(c.destination);fx.init(c,g);fx.play(n,0,1);const r=await c.startRendering(),a=r.getChannelData(0),d=r.getChannelData(1),o=new Float32Array(a.length);for(let i=0;i<o.length;i++)o[i]=(a[i]+d[i])/2;let s='';const u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}}""")
def measure(n,k=3):
    L=[];pk=0;du=0
    for _ in range(k):
        a=np.frombuffer(base64.b64decode(pg.evaluate("n=>shot(n)",n)),np.float32);assert np.isfinite(a).all(),n;pk=max(pk,np.abs(a).max())
        F=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/44100);F[(f<250)|(f>7000)]=0;x=np.fft.irfft(F,len(a));w=2646;r=np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1)+1e-14);L.append(20*np.log10(r.max()));du=(r>r.max()*.1).sum()*.06
    return np.mean(L),pk,du
names=pg.evaluate("fx.NAMES");src=open(ROOT+'/js/foley.js').read();trim=json.loads(re.sub(r'(\w+):',r'"\1":',re.search(r'const TRIM = (\{.*?\});',src).group(1))) if len(sys.argv)<2 else {}
if len(sys.argv)>1:
    only=sys.argv[2].split(',') if len(sys.argv)>2 else names; trim=json.loads(re.sub(r'(\w+):',r'"\1":',re.search(r'const TRIM = (\{.*?\});',src).group(1)));trim.update({n:1 for n in only});pg.evaluate("o=>{fx.tune(o)}",trim)
    for it in range(4):
        for n in only: d=WANT[n]-measure(n,2)[0]; trim[n]=float(np.clip(trim[n]*10**(d/20),.02,60)); pg.evaluate("o=>{fx.tune(o)}",{n:trim[n]})
    trim={k:float(f'{v:.3g}') for k,v in trim.items()};open(ROOT+'/js/foley.js','w').write(re.sub(r'const TRIM = \{.*?\};','const TRIM = { '+', '.join(f'{k}: {v:g}' for k,v in trim.items())+' };',src))
pg.evaluate("o=>{fx.tune(o)}",trim)
for n in (names if len(sys.argv)<3 else only):
    if n not in WANT: continue
    l,pk,du=measure(n); print(f'{n:9s} want {WANT[n]:4d} got {l:6.1f}  peak {pk:.2f}{" CLIP" if pk>.98 else ""}  lasts {du:.2f}s  trim {trim.get(n)}{"  OFF" if abs(l-WANT[n])>3 else ""}')
os._exit(0)
