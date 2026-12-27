import sys; sys.argv=['x','3']
exec(open('muzica.py').read().split("if __name__")[0])
import numpy as np, wave
from concurrent.futures import ThreadPoolExecutor
sr=44100; T=64*2*60/BPM
def cit(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).astype(np.float64)
S=['bas','chit','tamb','perc','cl','ac','tb']
list(ThreadPoolExecutor(4).map(lambda k:scrie('s_'+k,[(k,100,64)]),S))
def eq(x,pct): # filtru lin în frecvență: [(Hz, dB)...]
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); g=np.interp(np.log2(np.maximum(f,1)),[np.log2(a) for a,_ in pct],[b for _,b in pct]); return np.fft.irfft(X*10**(g/20),len(x))
def rms(x): e=np.abs(x); a=x[e>e.max()*.02]; return 20*np.log10(np.sqrt(np.mean(a**2))+1e-12)
def la(x,db): return x*10**((db-rms(x))/20)
st={k:cit(f's_{k}.wav') for k in S}; L=max(map(len,st.values())); st={k:np.pad(v,(0,L-len(v))) for k,v in st.items()}
b=la(st['bas'],-14); b=np.tanh(b*2.6)/2.6; b=la(eq(b,[(20,-40),(60,-14),(90,-3),(160,0),(400,3),(1200,2),(3000,-8),(9000,-30)]),-25) # armonice, ca să se simtă și în difuzorul telefonului
ch=la(eq(st['chit'],[(20,-40),(120,-14),(250,0),(900,2),(3000,5),(7000,2),(12000,-6)]),-24)
tm=la(eq(st['tamb'],[(20,-40),(200,-10),(400,0),(2500,3),(6000,3),(12000,-4)]),-27.5)
pe=la(eq(st['perc'],[(20,-40),(150,-10),(500,0),(4000,3),(9000,0),(15000,-8)]),-35)
fond=b+ch+tm+pe
cl=la(eq(st['cl'],[(20,-40),(250,-6),(700,1),(1500,-1),(3000,-3),(6000,-6),(12000,-14)]),-21.5)
ac=la(eq(st['ac'],[(20,-40),(250,-4),(700,1),(2000,-1),(4000,-4),(8000,-10),(14000,-20)]),-23.5)
tb=la(eq(st['tb'],[(20,-40),(250,-4),(800,1),(3000,1),(8000,-4),(14000,-12)]),-21.5)
mel=cl+ac+tb
def bucla(x,nume):
    x=x-x.mean(); n=int(round(T*sr)); seg=x[n:2*n].copy(); k=int(.04*sr); r=np.linspace(0,1,k)
    seg[-k:]=seg[-k:]*np.cos(r*np.pi/2)+x[n-k:n]*np.sin(r*np.pi/2) # capătul curge în început
    m=int(.25*sr); y=np.concatenate([seg[-m:],seg,seg[:m]]); return y
f,m=bucla(fond,'fond'),bucla(mel,'melodie'); p=max(np.abs(f+m).max(),np.abs(f).max()); g=.8/p; print('vârf',p)
def pcm(x,n):
    with wave.open(n,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
pcm(f*g,'muzica-fond.wav'); pcm(m*g,'muzica-melodie.wav'); pcm((f+m)*g,'tot.wav')
for n in('muzica-fond','muzica-melodie'): subprocess.run(['ffmpeg','-v','error','-y','-i',n+'.wav','-ac','1','-b:a','80k','-map_metadata','-1',n+'.mp3'],check=True)
nn=len(f)//8
for nume,x in(('fond',f),('mel',m)):
    X=np.abs(np.fft.rfft(x))**2; fr=np.fft.rfftfreq(len(x),1/sr); t=X.sum()
    print(nume,[round(20*np.log10(np.sqrt(np.mean((x*g)[i*nn:(i+1)*nn]**2))),1) for i in range(8)],{f'{lo}':round(100*X[(fr>=lo)&(fr<hi)].sum()/t) for lo,hi in((0,120),(120,300),(300,800),(800,2000),(2000,5000),(5000,16000))})
k=int((.25+T)*sr); print('cusătură: salt',abs((f*g)[k]-(f*g)[k-1]),'salt mediu',np.abs(np.diff(f*g)).mean())
