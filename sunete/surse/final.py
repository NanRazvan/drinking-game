import sys
src=open('mixaj.py').read(); a=src.index("def bucla("); pre=src[:a].replace("list(ThreadPoolExecutor(4).map(lambda k:scrie('s_'+k,[(k,100,64)]),S))","PLACEHOLDER")
comp=src.split('\n')[1]
code=pre.replace("PLACEHOLDER","""
for k in ev: ev[k].clear()
random.seed(3)
def mel(k,t,bar0,v=84,tr=0):
    for i,b in enumerate(linie(t)):
        s=0
        for nn,d in b:
            if nn: pune(k,poz(bar0+i,s),int(S16*d*.9),nota(nn)+tr,v)
            s+=d
mel('cl','A4 1 D5 1 F5 1 A5 1 G#5 1 F5 1 E5 1 D5 1|C#5 1 E5 1 G5 1 E5 1 C#5 1 A4 1 B4 1 C#5 1|D5 2 A4 2 D5 4',0)
mel('ac','r 4 E5 2 D5 2|A4 4 G4 4|F4 2 F4 2 F4 4',0,70)
mel('tb','D5 2 F5 2 B4 2 G#4 2|C#5 2 E5 2 A4 2 G4 2|D5 2 A4 2 D5 4',0,70)
for b,ch in enumerate(('Dm','A7')):
    r,cv,tri=CH[ch]; pune('bas',poz(b,0),S16*3,r,90); pune('bas',poz(b,4),S16*3,cv,80)
    for s in(2,6):
        for j,n in enumerate(tri): pune('chit',poz(b,s)+j*7,S16,n,62)
for s in(0,4):
    pune('bas',poz(2,s),S16*(2 if s==0 else 7),38 if s else 45,96)
    for j,n in enumerate([57,62,65,69]): pune('chit',poz(2,s)+j*9,S16*(2 if s==0 else 7),n,72)
    pune('perc',poz(2,s),60,38,60)
for b in(0,1):
    for s,n in((0,41),(4,41),(2,38),(6,38)): pune('perc',poz(b,s),60,n,42)
list(ThreadPoolExecutor(4).map(lambda k:scrie('f_'+k,[(k,100,64)]),S))
""").replace("cit(f's_{k}.wav')","cit(f'f_{k}.wav')")
exec(code+"""
y=(fond+mel_)[:int(4.6*sr)] if False else None
""")
y=(fond+cl+ac+tb)[:int(4.4*sr)]; k=int(1.2*sr); y[-k:]*=np.linspace(1,0,k)**1.6; y=y/np.abs(y).max()*.8
with wave.open('final.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i','final.wav','-ac','1','-b:a','80k','-map_metadata','-1','final.mp3'],check=True); print(len(y)/sr, round(20*np.log10(np.sqrt(np.mean(y**2))),1))
