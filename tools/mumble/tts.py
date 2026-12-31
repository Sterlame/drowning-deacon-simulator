import onnxruntime as ort, numpy as np, json, glob
d=glob.glob('/home/claude/vo/p/*')[0]; J=json.load(open(glob.glob(d+'/*.json')[0])); PM=J['phoneme_id_map']; SP=J['speaker_id_map']
so=ort.SessionOptions(); so.intra_op_num_threads=2; S=ort.InferenceSession(glob.glob(d+'/*.onnx')[0],so); SR=22050
def tts(ipa,spk,length=1.1,noise=.75,nw=.9):
    ids=list(PM['^'])+list(PM['_'])
    for c in ipa:
        if c not in PM: print('no',repr(c)); continue
        ids+=PM[c]+PM['_']
    ids+=PM['$']; a=np.array([ids],np.int64)
    return S.run(None,{'input':a,'input_lengths':np.array([len(ids)],np.int64),'scales':np.array([noise,length,nw],np.float32),'sid':np.array([SP[spk]],np.int64)})[0].squeeze()
def f0(x,sr=SR):
    out=[];n=int(.04*sr)
    for i in range(0,len(x)-n*2,int(.02*sr)):
        w=x[i:i+n*2]*np.hanning(n*2)
        if np.sqrt((w**2).mean())<.015: continue
        F=np.fft.rfft(w,8192); a=np.fft.irfft(np.abs(F)**2)[:n*2]; lo,hi=int(sr/330),int(sr/60); k=lo+a[lo:hi].argmax()
        if a[k]>.4*a[0]: out.append(sr/k)
    return out
