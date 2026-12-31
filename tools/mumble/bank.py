from tts import *; import subprocess, os
from scipy.signal import butter,sosfilt
CAST={'priest':('p287',1.18),'old':('p281',1.22),'rough':('p284',1.1),'big':('p245',1.25),'john':('p360',1.15),'young':('p243',1.0),'thomas':('p232',1.12),'simon':('p258',1.18),'north':('p270',1.1),'warm':('p267',1.1),'mary':('p276',1.05),'gran':('p262',1.12),'bright':('p233',1.0),'posh':('p257',1.05)}
# nonsense, most of it hummed: nasals and glides, and vowels that don't open very far. Falling, unfinished, asking, sharp, and very short
P={'f':["wˈʌɹə nˈɛm ə lˈuːðən wˈɒməl.","ənˈʌ mˈɒɹɪn dˈɒvə lˈʌn.","ðˈɛɹə wˈɛn, ə lˈæmə nˈɛn.","ˈʌnə bˈʌvə lˈɛmən vˈɒn.","wˈɒlə nə wˈʌn ə mˈʌnən dˈɛl.","lˈɒɹə vˈɛmɪn."],
'c':["ənˈʌ wˈɛnə,","ˈɛmə lˈɒdə wˈɛnə mˈɔːɹ,","wˈʌnə ðəɹ ˈɒlən,","ˈɒmə nˈɛlə,","nˈʌbə wˈɛn ə lˈɒɹə mˈɛm,","mˈʌn ə dˈʊvə,"],
'q':["wˈɛnə lˈɒdə nˈʌm?","ˈʌɹə mˈɒn?","dˈʌnə vˈɛn ˈɒɹə lˈɛmɪn?"],'x':["wˈɛnə lˈɒɹə!","vˈɒmə dˈʌn!"],'s':["mˈəm.","nˈʌ.","ˈɒlən."]}
os.makedirs('out',exist_ok=True); man={}
def trim(x):
    e=np.sqrt(np.convolve(x**2,np.ones(330)/330,'same')); k=np.where(e>e.max()*.06)[0]; a=max(0,k[0]-250); b=min(len(x),k[-1]+900); return x[a:b]
for name,(spk,L) in CAST.items():
    np.random.seed(7); seg=[np.zeros(int(.12*SR))]; at=.12; M={}; fs=[]
    for c,ls in P.items():
        M[c]=[]
        for t in ls:
            best=None
            for tryn in range(6): # of three goes, the one whose pitch moves the most like a person's
                x=trim(tts(t,spk,L*(1.25 if c=='s' else 1),.8,.95)); p=f0(x)
                if len(p)<3: p=[1,1,1]
                sc=np.percentile(p,90)/np.percentile(p,10); sc=sc if sc<1.9 else .5; d=len(x)/SR; e=np.sqrt(np.convolve(x**2,np.ones(660)/660,'same'))>np.abs(x).max()*.03; gap=max([len(q) for q in ''.join('0' if q else '1' for q in e[330:-1100]).split('0')]+[0])/SR; sc-=max(0,gap-.09)*6+max(0,d-1.75)
                if c=='s' and d>.75 or d<.16: sc*=.3
                if best is None or sc>best[0]: best=(sc,x,p)
            _,x,p=best; fs+=list(p); x=x/np.sqrt((x**2).mean()+1e-9)*.11; x=np.tanh(x*1.2)/1.2; n=len(x); f=np.ones(n); a=int(.012*SR); r=int(.05*SR); f[:a]=np.linspace(0,1,a); f[-r:]=np.linspace(1,0,r)**1.5; x=x*f
            M[c].append([round(at,3),round(n/SR,3)]); g=int(.16*SR); seg+=[x,np.zeros(g)]; at+=(n+g)/SR
    y=np.concatenate(seg); y=sosfilt(butter(2,70,'high',fs=SR,output='sos'),y); import soundfile as sf; sf.write(f'out/{name}.wav',y.astype(np.float32),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{name}.wav','-ac','1','-ar','22050','-b:a','32k',f'out/{name}.mp3']); man[name]=M
    print(name,spk,round(at,1),'s',os.path.getsize(f'out/{name}.mp3'),'f0',round(np.median(fs)),'range',round(np.percentile(fs,90)/np.percentile(fs,10),2),{c:[q[1] for q in M[c]] for c in M})
json.dump(man,open('out/man.json','w'),separators=(',',':'))
