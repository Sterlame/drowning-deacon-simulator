from base import *; import numpy as np, os; from PIL import Image
import shutil; shutil.copy(ROOT+'/tools/heads.js',ROOT+'/js/_heads.js')
N=int(sys.argv[1]) if len(sys.argv)>1 else 64
pg=open_game(int(os.environ.get('PORT','8781'))); K=sys.argv[2].split(',') if len(sys.argv)>2 else ['priest','thomas','woman','soldier','beggar','protester','officer','riot','jacob']
ids=[f"{k}:fine:{'l' if k in('priest','inmate','matty','mattyx','widower') else 'r'}:{b}:{o}" for k in K for b in (0,1) for o in (0,1,2)]
r=pg.evaluate("async([l,n])=>{const H=await import('/js/_heads.js?'+Math.random()),S=await import('/js/scene.js'),T=await import('/vendor/three.min.js');return H.run(S,T,0,l,n)}",[ids,N]); os.remove(ROOT+'/js/_heads.js')
b=np.array([[0,2],[3,1]])/4; f2=lambda a:np.mod(np.floor(a[0])*.5+np.floor(a[1])**2*.75,1)
def dith(n):
    y,x=np.mgrid[0:n,0:n].astype(float); b2=lambda x,y:np.mod(np.floor(x)*.5+np.floor(y)**2*.75,1); b4=lambda x,y:b2(x*.5,y*.5)*.25+b2(x,y); return b4(x*.5,y*.5)*.25+b2(x,y)
def grade(a,q=22):
    a=np.maximum(a,0)*1.5; a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14); a=np.clip(a,0,1)**(1/2.2); l=(a@np.array([.3,.59,.11]))[...,None]; a=l+(a-l)*1.08
    s=lambda e0,e1,v:(lambda t:t*t*(3-2*t))(np.clip((v-e0)/(e1-e0),0,1)); a=a+np.array([.014,.03,.058])*(1-s(0,.5,l)); k=s(.35,.8,l); a=a*(1-k)+a*np.array([1.06,.99,.88])*k
    return np.floor(a*q+.5+(dith(len(a))[...,None]-.5)*.8)/q

os.makedirs(ROOT+'/img/heads',exist_ok=True); NAME={'woman':'visitor'}
F={}
for i in ids:
    v=np.array(r[i],float).reshape(N,N,4)[::-1]; F[i]=Image.fromarray((np.dstack([np.clip(grade(v[...,:3]),0,1),v[...,3]>.5])*255).astype('uint8'),'RGBA')
W=Image.new('RGB',(6*200,len(K)*200),(20,26,44))
for y,k in enumerate(K):
    S=Image.new('RGBA',(N*6,N)); [S.paste(F[i],(N*j,0)) for j,i in enumerate([i for i in ids if i.startswith(k+':')])]; S.quantize(128,method=2,dither=0).save(ROOT+f'/img/heads/{NAME.get(k,k)}.png')
    for j in range(6): im=S.crop((N*j,0,N*j+N,N)).crop((12,2,52,42)).resize((200,200),0); W.paste(im,(200*j,200*y),im)
W.save('/tmp/frames.png'); os._exit(0)
