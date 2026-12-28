"""Crowds and engines: loops that sit under the town. The crowds are many murmuring voices laid over each other until no
word survives (made with Kokoro, Apache 2.0). Each loop is periodic, with a little of itself repeated at the end so that
a player can loop inside the file and never hear the join. python3 beds.py outdir"""
import sys,os,subprocess,numpy as np; sys.path.insert(0,os.environ.get('TTS','tts')) # where Kokoro is installed
import soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample
SR=24000; R=np.random.default_rng(7); OUT=sys.argv[1] if len(sys.argv)>1 else '.'
bp=lambda x,a,b,n=2: sosfilt(butter(n,[a,b],'band',fs=SR,output='sos'),x,axis=0)
lp=lambda x,f,n=2: sosfilt(butter(n,f,'low',fs=SR,output='sos'),x,axis=0); hp=lambda x,f,n=2: sosfilt(butter(n,f,'high',fs=SR,output='sos'),x,axis=0)
def put(L,x,t,g,pan):
    i=(int(t*SR)+np.arange(len(x)))%len(L); np.add.at(L,(i,0),x*g*np.cos((pan+1)*np.pi/4)); np.add.at(L,(i,1),x*g*np.sin((pan+1)*np.pi/4))
def verb(L,sec,wet,f=2600):
    n=int(sec*SR); o=L.copy()
    for c in (0,1):
        ir=lp(R.normal(0,1,n),f)*np.exp(-np.linspace(0,7,n)); ir/=np.sqrt((ir**2).sum()); w=fftconvolve(np.r_[L[:,c],L[:,c]],ir)[len(L):2*len(L)]; o[:,c]+=w*wet
    return o
def out(name,L,peak=.7,kb=64):
    L=np.stack([hp(np.r_[L[:,c],L[:,c]],70)[len(L):] for c in (0,1)],1); L=L/np.abs(L).max()*peak*1.6; L=np.tanh(L)*peak/np.tanh(1.6*peak)*.98; f=np.r_[L[-int(.2*SR):],L,L[:int(.4*SR)]]; w=os.path.join(OUT,name+'.wav'); sf.write(w,f,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a',f'{kb}k','-ar',str(SR),os.path.join(OUT,name+'.mp3')],check=True); print(name,'%.2fs loop'%(len(L)/SR),os.path.getsize(os.path.join(OUT,name+'.mp3'))//1024,'KB','rms %.1f dB'%(20*np.log10(np.sqrt((L**2).mean()))),flush=True)
def warp(x,semi): return resample(x,int(len(x)/2**(semi/12)))
CHAT=["well I said to her, you can't stay there, not with the children, and she said where would we go then, and I hadn't an answer for that, had I","they've put soup on at the hall, it's not bad, bit thin, you want to get there before six though","he was here a minute ago, blue coat, about so high, you haven't seen him have you","no no, it comes up through the drains first, that's how you know, my brother was the same","I left the oven on. I keep thinking I left the oven on. It's under water, and I keep thinking about it","did you bring the photographs, I told you to bring the photographs, they were on the side","it was higher than that last night, look, you can see the line it left on the wall","my mother won't come down, she says she's seen weather before, she's got the cat in with her","what time did they say, because they said that yesterday as well, didn't they","mind your feet love, that's slippery, come round this side, that's it","I had a stall here thirty years, and my dad before me, and I'll tell you this for nothing","they were saying on the news it's the same all over, all up the coast, every place","have you got a light, have you, no, never mind, they're wet through anyway","she's all right, she's with her nan, they went up on the Tuesday","look at that one, look, that's never going to float is it"]
def gen():
    from say import tts
    t=tts(); f=lambda s,sid,sp=1.: np.array(t.generate(s,sid=sid,speed=sp).samples,dtype=np.float32); return f
V=[20,21,22,23,24,25,26,27,11,12,13,14,15,16,17,18,19,0,1,2,3,4,5,6]
if __name__=='__main__':
    say=gen()
    def talk(sec,n,near,mix):
        L=np.zeros((int(sec*SR),2))
        for i in range(n):
            t=R.uniform(0,sec); sid=V[i%len(V)]; pan=R.uniform(-.9,.9); far=R.random()>near; g=R.uniform(.5,.75) if far else R.uniform(.8,1.); tot=0
            while tot<sec*.8:
                x=say(CHAT[R.integers(0,len(CHAT))],sid,R.uniform(.92,1.15)); x=warp(x,R.uniform(-1.4,1.4)); x=lp(x,1500 if far else 3000,1); put(L,x/(np.abs(x).max()+1e-6),t+tot,g,pan); tot+=len(x)/SR+R.uniform(.3,1.8)
        return verb(L,.9,mix)
    T=talk(19,18,.35,.75); out('crowd',T)
    # the protest: a chant on a beat, pans and a drum under it, and a row going on behind
    beat=.5; P=np.zeros((int(16*SR),2)); LINES=[("Somewhere to go!",0),("Somewhere to go!",4),("Give us a date!",8),("Give us a date!",12),("Somewhere to go!",16),("Somewhere to go!",20),("Tell us the date!",24),("Tell us the date!",28)]
    for i in range(15):
        sid=V[(i*5+3)%len(V)]; cache={}; pan=R.uniform(-.8,.8); late=R.normal(.03,.05); g=R.uniform(.45,1); st=R.uniform(1.2,4.2)
        for s,b in LINES:
            if R.random()<.12: continue
            if s not in cache: x=say(s,sid,1.); e=np.abs(x)>.04*np.abs(x).max(); a,z=np.argmax(e),len(e)-np.argmax(e[::-1]); x=x[a:z]; x=warp(x,st); cache[s]=x
            x=cache[s]; x=resample(x,int(np.clip(len(x)/SR,1.05,1.35)*SR)); x=np.tanh(x/np.abs(x).max()*3.2); x=hp(x,220)+bp(x,900,2800)*.9; put(P,lp(x,3600,1)*np.minimum(1,np.linspace(0,30,len(x))),b*beat+late+R.normal(0,.02),g*.5,pan)
    base=talk(16,12,.6,.4); P=P+base*.22*np.abs(P).max()/np.abs(base).max()
    n=int(.35*SR); k=np.arange(n)/SR
    for b in range(32):
        if b%4 in (0,2) or b%8==7: put(P,np.sin(2*np.pi*(150*k-90*k*k))*np.exp(-k*13)*1.6+bp(R.normal(0,1,n),300,900)*np.exp(-k*40)*2,b*beat,1.3,-.2) # drum
        if b%2: q=sum(np.sin(2*np.pi*f*k)*np.exp(-k*d) for f,d in ((820,22),(1730,26),(2650,30))); put(P,q*.4+bp(R.normal(0,1,n),1500,4000)*np.exp(-k*60),b*beat+R.normal(0,.012),.42,.5) # pan
    k=np.arange(int(.5*SR))/SR
    for t in (3.1,3.6,11.2,14.4): put(P,np.sin(2*np.pi*2350*k+6*np.sin(2*np.pi*24*k))*np.minimum(1,k*40)*np.minimum(1,(.5-k)*20),t,.16,.6) # whistle
    out('protest',verb(P,.8,.45,3200))
    # one man on a wireless, through a wall
    x=np.zeros((20*SR,2)); t=0
    for s in ("Good evening. The situation along the coast remains under control. Every measure is being taken, and I want to be absolutely clear about that.","We have been here before. We have come through worse. We will come through this stronger, and we will come through it together.","Stay in your homes. Keep to the high roads. Do not listen to rumour."):
        y=say(s,26,.95); y=bp(np.tanh(y/np.abs(y).max()*2),330,950,2); put(x,y,t,1,0); t+=len(y)/SR+.7
        if t>18: break
    x+=bp(R.normal(0,1,(len(x),2)),500,2200)*.035*np.abs(x).max(); out('wireless',verb(x,.3,.3,1500),.6,40)
    # a tank, standing, with its engine turning over
    sec=6; n=sec*SR; k=np.arange(n)/SR; f0=26; L=np.zeros((n,2)); wob=1+.0  # whole cycles so it loops
    ph=2*np.pi*(f0*k)+.5*np.sin(2*np.pi*k/2)+.3*np.sin(2*np.pi*k*4/3); m=sum(np.sin(h*ph+R.uniform(0,6))*a for h,a in ((1,.5),(2,1),(3,.8),(4,.9),(6,.7),(8,.6),(9,.45),(12,.42),(16,.32),(20,.2),(27,.12)))
    fire=(.5+.5*np.sin(ph*2))**5; nz=np.r_[R.normal(0,1,n)]; L[:,0]=L[:,1]=m*(.75+.25*np.sin(ph)); clat=bp(np.r_[nz,nz],500,2600)[n:]; tur=bp(np.r_[nz,nz],1180,1290,2)[n:]
    L+= (clat*fire*2.2+tur*.7)[:,None]; r2=R.normal(0,1,(n,2)); L+=bp(np.r_[r2,r2],140,420)[n:]*1.1
    for b in np.arange(0,sec,.171): q=np.arange(int(.05*SR))/SR; put(L,np.sin(2*np.pi*R.uniform(900,1500)*q)*np.exp(-q*90),b+R.normal(0,.01),R.uniform(.1,.5),R.uniform(-.4,.4))
    out('tank',L,.75,64)
