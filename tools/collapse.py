"""The house going into the sea: beams give, the walls come down stone by stone, and then all of it hits the water.
Made from nothing: a few thousand struck stones, some snapped timber, and a lot of water. python3 tools/collapse.py -> audio/collapse.mp3"""
import numpy as np, subprocess, os
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; T=9.5; N=int(SR*T); R=np.random.default_rng(7); L=np.zeros((N,2)); t=np.arange(N)/SR
def flt(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo,'high',fs=SR,output='sos'),x)
    if hi: x=sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x)
    return x
def put(at,x,g=1,pan=0):
    i=int(at*SR); n=min(len(x),N-i)
    if n>0: a=(pan+1)*np.pi/4; L[i:i+n,0]+=x[:n]*g*np.cos(a); L[i:i+n,1]+=x[:n]*g*np.sin(a)
def env(n,a,d): q=np.arange(n)/SR; return np.minimum(1,q/a)*np.exp(-q/d)
def stone(size): # a block landing: a dull body, a few stony partials, and the grit of it
    n=int(SR*(.10+.5*size)); q=np.arange(n)/SR; f=62/(size+.16)*(.8+.5*R.random()); x=np.sin(2*np.pi*(f*q+f*.35*.03*(1-np.exp(-q/.03))))*np.exp(-q/(.03+.12*size))
    for m in (1.83,2.71,4.2): x+=.5/m*np.sin(2*np.pi*f*m*(1+R.normal(0,.02))*q+R.random()*6)*np.exp(-q/(.012+.05*size/m))
    b=flt(R.normal(0,1,n),f*.7,min(9000,f*9)); return x*.8+b*env(n,.0008,.012+.05*size)*1.3
def tile(): n=int(SR*.09); q=np.arange(n)/SR; f=1500+R.random()*2300; return sum(np.sin(2*np.pi*f*m*q)*np.exp(-q/(.018/m)) for m in (1,1.52,2.3))*.5+R.normal(0,.4,n)*np.exp(-q/.004)
def timber(big): # fibres letting go one after another, then the snap
    n=int(SR*.7); x=np.zeros(n); at=0
    while at<.42: k=int(at*SR); m=int(SR*.02); g=flt(R.normal(0,1,m),350,2600)*np.exp(-np.arange(m)/SR/.004); x[k:k+m]+=g*(.25+at); at+=.05*(1-at*1.6)*R.random()+.004
    k=int(.44*SR); m=n-k; q=np.arange(m)/SR; x[k:]+=(flt(R.normal(0,1,m),180,3800)*np.exp(-q/.03)*2+np.sin(2*np.pi*(150-50*big)*q)*np.exp(-q/.09)*1.4); return x
# 1. it leans, and the beams take it for as long as they can
n=int(SR*1.9); q=np.arange(n)/SR; g=np.zeros(n); ph=0
for f,a in ((41,1),(63,.7),(97,.45)): g+=a*np.tanh(3*np.sin(2*np.pi*np.cumsum(f*(1+.05*np.sin(q*7)-.12*q))/SR))
put(0,flt(g,30,420)*np.sin(np.pi*q/1.9)**.7,.16)
for at,p in ((.12,-.2),(.5,.25),(.78,-.1),(.95,.1),(1.18,.3),(1.5,-.3)): put(at,timber(R.random()),.34+.22*R.random(),p)
# 2. the walls. More and more of them, then the whole weight at once, then what is left
def rate(u): return 9 if u<.9 else 60*np.exp(-((u-2.35)/.75)**2)+14 if u<3.6 else 20*np.exp(-(u-3.6)/.7)
u=.55
while u<6:
    u+=R.exponential(1/max(rate(u),.5))
    if u>5.6: break
    s=min(1,.06+R.pareto(2.1)*.12); heavy=np.exp(-((u-2.4)/.9)**2); put(u,stone(s),(.10+.55*s)*(.35+.9*heavy),float(np.clip(R.normal(0,.42),-1,1)))
for _ in range(120): put(.8+R.beta(2.6,3.2)*3,tile(),.05+.09*R.random(),R.uniform(-.8,.8))
for at,s in ((1.55,.9),(1.98,1.1),(2.3,1.4),(2.52,1.2),(2.8,1)): put(at,stone(s),1.05,R.uniform(-.3,.3))
body=flt(np.cumsum(R.normal(0,1,N))*.004,28,190); body/=np.abs(body).max(); mid=flt(R.normal(0,1,N),90,520); mid/=np.abs(mid).max(); lump=np.interp(t,np.arange(200)*.05,.45+.55*R.random(200)); e=np.interp(t,[0,.7,1.6,2.4,3.3,4.6,6.2],[0,.05,.5,1,.75,.2,0]); L+=((body*1.5+mid*1.0)*e*lump)[:,None]*.62
# 3. the sea opens, and shuts
H=2.95
n=int(SR*2.6); q=np.arange(n)/SR; f=30+44*np.exp(-q/.16); put(H,np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR))*env(n,.006,.55),.95)
w=R.normal(0,1,n); parts=[(60,300,.02,1.0,3.0),(250,900,.03,.95,2.7),(800,2600,.05,.9,1.7),(2400,8000,.12,.95,.8)]
for lo,hi,a,d,g in parts: put(H,flt(R.normal(0,1,n),lo,hi)*env(n,a,d),g*.42,-.15); put(H+.012,flt(R.normal(0,1,n),lo,hi)*env(n,a,d),g*.42,.25)
for at,g in ((.85,.8),(1.35,.45)): # the column of water comes back down
    for lo,hi,a,d,k in parts: put(H+at,flt(R.normal(0,1,n),lo,hi)*env(n,.16,.6),g*k*.42,R.uniform(-.5,.5))
for _ in range(900): # bubbles and drops
    at=H+.15+R.gamma(2.2,.62); m=int(SR*(.012+.05*R.random())); q=np.arange(m)/SR; f=320*np.exp(R.random()*2.1); put(at,np.sin(2*np.pi*(f*q+f*3.5*q*q))*np.sin(np.pi*q/q[-1])*np.exp(-q/.02),.10*R.random()**2,R.uniform(-1,1))
wash=flt(R.normal(0,1,N),120,1500); L+=(wash*np.interp(t,[0,H+.4,H+1.6,H+3.6,H+6.4],[0,0,1,.5,0])*(.7+.3*np.sin(t*5.1)))[:,None]*.2
# the harbour answers
m=int(SR*2.2); ir=np.stack([flt(R.normal(0,1,m),90,1900)*np.exp(-np.arange(m)/SR/.42) for _ in 'LR'],1); ir/=np.sqrt((ir**2).sum(0)); wet=np.stack([fftconvolve(L[:,c],ir[:,c])[:N] for c in (0,1)],1)
X=L+wet*.30; X=np.stack([flt(X[:,c],24) for c in (0,1)],1); X/=np.percentile(np.abs(X),99.7); X=np.tanh(X*1.15); X*=.93/np.abs(X).max(); X[-int(SR*.8):]*=np.linspace(1,0,int(SR*.8))[:,None]
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','128k',ROOT+'/audio/collapse.mp3'],input=X.astype('<f4').tobytes(),check=True)
M=X.mean(1); w=SR//2
for i in range(0,N-w,w):
    F=np.abs(np.fft.rfft(M[i:i+w]))**2; fr=np.fft.rfftfreq(w,1/SR); b=lambda a,c:10*np.log10(F[(fr>=a)&(fr<c)].sum()/w/w+1e-9); print(f'{i/SR:4.1f}s  rms {20*np.log10(np.sqrt((M[i:i+w]**2).mean())+1e-6):6.1f}  under 120 {b(20,120):6.1f}  120-600 {b(120,600):6.1f}  600-3k {b(600,3000):6.1f}  3k+ {b(3000,12000):6.1f}')
