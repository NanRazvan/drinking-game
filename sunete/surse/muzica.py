# Temă originală, în stil de hora din Bucovina: 2/4, re minor cu treapta a 4-a urcată
import mido, random, re, subprocess, sys
random.seed(7)
BPM=104; TPB=480; S16=TPB//4; BAR=8*S16
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nota(s):
    m=re.match(r'([A-G])([#b]?)(\d)',s); return 12*(int(m[3])+1)+N[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
def linie(t):
    out=[]
    for bar in t.strip().split('|'):
        k=bar.split(); assert sum(int(x) for x in k[1::2])==8,(bar)
        out.append([(None if a=='r' else a,int(b)) for a,b in zip(k[::2],k[1::2])])
    return out
A1="""A4 2 D5 2 F5 2 E5 1 D5 1|E5 2 D5 2 A4 4|G4 2 Bb4 2 D5 2 C5 1 Bb4 1|C5 2 Bb4 2 A4 4|C#5 2 C#5 1 D5 1 E5 2 G5 2|F5 2 E5 1 D5 1 C#5 2 A4 2|D5 1 E5 1 F5 1 E5 1 D5 2 A4 2|D5 6 r 2"""
A2="""A4 2 D5 2 F5 2 E5 1 D5 1|E5 2 D5 2 A4 4|G4 2 Bb4 2 D5 2 C5 1 Bb4 1|C5 2 Bb4 2 A4 4|C#5 2 C#5 1 D5 1 E5 2 G5 2|F5 2 E5 1 D5 1 C#5 2 E5 2|D5 1 C#5 1 D5 1 E5 1 D5 2 A4 2|D4 6 r 2"""
B1="""C5 3 D5 1 C5 2 A4 2|C5 3 D5 1 C5 4|Bb4 3 C5 1 Bb4 2 G4 2|Bb4 3 C5 1 Bb4 4|G4 1 A4 1 Bb4 1 C5 1 D5 2 E5 2|G5 2 E5 2 D5 2 C5 2|A4 2 C5 2 F5 4|E5 2 D5 1 C#5 1 E5 4"""
B2="""C5 3 D5 1 C5 2 A4 2|C5 3 D5 1 C5 4|D5 3 Eb5 1 D5 2 Bb4 2|D5 3 F5 1 D5 4|D5 1 C5 1 Bb4 1 A4 1 G4 2 Bb4 2|A4 2 C#5 2 E5 2 G5 2|F5 1 E5 1 D5 1 C#5 1 D5 2 A4 2|D5 6 r 2"""
C1="""D5 2 D5 1 E5 1 F5 2 E5 2|G#5 2 F5 1 E5 1 F5 2 E5 2|F5 1 E5 1 D5 1 E5 1 F5 2 D5 2|E5 6 r 2|A5 2 G#5 1 F5 1 E5 2 D5 2|E5 1 F5 1 G#5 1 F5 1 E5 2 B4 2|C5 1 B4 1 A4 1 B4 1 C5 2 E5 2|D5 6 r 2"""
acA="Dm Dm Gm Dm A7 A7 Dm Dm".split(); acB1="F F C7 C7 C7 C7 F A7".split(); acB2="F F Bb Bb Gm A7 Dm Dm".split(); acC="Dm E Dm E Dm E Am Dm".split()
FORMA=[(A1,acA,'cl'),(A2,acA,'cl'),(B1,acB1,'ac'),(B2,acB2,'ac'),(C1,acC,'tb'),(C1,acC,'cl'),(A1,acA,'ac'),(A2,acA,'am')]
CH={'Dm':(38,45,[57,62,65]),'Gm':(43,38,[58,62,67]),'A7':(45,40,[57,61,67]),'F':(41,36,[57,60,65]),'C7':(36,43,[58,60,64]),'Bb':(34,41,[58,62,65]),'E':(40,47,[56,59,64]),'Am':(45,40,[57,60,64])}
SW=int(S16*.10) # ușor legănat
ev={k:[] for k in('bas','tamb','chit','perc','cl','ac','tb')}
def pune(k,t,d,n,v,um=6):
    t=max(0,t+random.randint(-um,um)); ev[k].append((t,'on',n,max(1,min(127,v+random.randint(-5,5))))); ev[k].append((t+max(20,d),'off',n,0))
def poz(bar,s): return bar*BAR+s*S16+(SW if s%2 else 0)
rep=int(sys.argv[1]) if len(sys.argv)>1 else 3
bar=0
for r in range(rep):
  random.seed(7) # fiecare repetare e identică: bucla se închide fără cusătură
  for sec,(mel,ac,cine) in enumerate(FORMA):
    M=linie(mel)
    for i,ch in enumerate(ac):
        rad,cv,tri=CH[ch]; b=bar+i; urm=ac[i+1] if i<7 else None
        pune('bas',poz(b,0),int(S16*3.2),rad,88)
        if i==7: # legătura spre secțiunea următoare
            for s,n in((4,rad+7 if rad<40 else rad-5),(6,45)): pune('bas',poz(b,s),int(S16*1.6),n,74)
        else: pune('bas',poz(b,4),int(S16*2.6),cv,74)
        for s,v in((2,58),(6,52)): # „es-tam”: acordul pe contratimp
            for j,n in enumerate(tri): pune('chit',poz(b,s)+j*7,int(S16*1.1),n,v-j*3,3)
        fig=[tri[0],tri[2],tri[1],tri[2]+0,tri[0]+12,tri[2],tri[1]+12,tri[2]] # țambal: arpegiu ușor
        if sec in(1,3,4,5,7):
            for s in range(0,8): pune('tamb',poz(b,s),int(S16*1.4),fig[s],40 if s%2 else 50)
        elif i%2==1:
            for j,n in enumerate(tri): pune('tamb',poz(b,4)+j*26,S16*4,n+12,50)
        for s,n,v in((0,41,46),(2,38,34),(4,41,34),(6,38,40)): pune('perc',poz(b,s),60,n,v,4) # periuțe
        if sec%2==1: pune('perc',poz(b,7),40,38,20,4)
        s=0
        for nn,d in M[i]:
            if nn:
                n=nota(nn); t=poz(b,s); lung=int(S16*(d*.92 if d>1 else .86)); v=84 if s in(0,4) else 74
                k={'cl':'cl','ac':'ac','tb':'tb','am':'cl'}[cine]
                if d>=3 and k!='tb': # mordent scurt pe notele lungi
                    sus=n+(1 if (n%12) in(4,9,1) else 2); g=34
                    pune(k,t,g,n,v,2); pune(k,t+g,g,sus,v-14,2); pune(k,t+2*g,lung-2*g,n,v-4,2)
                else: pune(k,t,lung,n+(0),v)
                if k=='tb': pune('tb',t+18,lung,n-12,56)
                if cine=='am' and s in(0,4): pune('ac',t,lung,n-(4 if (n-4)%12 in(0,1,2,4,5,7,9,10) else 3),58)
            s+=d
    bar+=8
PROG={'bas':(32,0),'tamb':(15,1),'chit':(24,2),'perc':(40,9),'cl':(71,3),'ac':(21,4),'tb':(15,5)}
def scrie(nume,parti):
    f=mido.MidiFile(ticks_per_beat=TPB); t=mido.MidiTrack(); f.tracks.append(t); t.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM)))
    L=[]
    for p,vol,pan in parti:
        pr,ch=PROG[p]; t.append(mido.Message('program_change',program=pr,channel=ch)); t.append(mido.Message('control_change',control=7,value=vol,channel=ch)); t.append(mido.Message('control_change',control=10,value=pan,channel=ch)); t.append(mido.Message('control_change',control=91,value=46,channel=ch))
        L+=[(a,0 if b=='off' else 1,b,n,v,ch) for a,b,n,v in ev[p]]
    L.sort(key=lambda x:(x[0],x[1])); la=0
    for a,_,b,n,v,ch in L: t.append(mido.Message('note_on' if b=='on' else 'note_off',note=n,velocity=v,channel=ch,time=a-la)); la=a
    f.save(nume+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-g','0.6','-r','44100','-R','1','-C','0','-o','synth.reverb.room-size=0.35','-o','synth.reverb.level=0.35','-F',nume+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',nume+'.mid'],check=True,capture_output=True)
if __name__=='__main__':
    scrie('fond',[('bas',112,64),('chit',78,50),('tamb',60,78),('perc',70,64)])
    scrie('melodie',[('cl',92,60),('ac',78,70),('tb',96,64)])
    T=bar*2*60/BPM; print('măsuri',bar,'durata',T,'bucla',T/rep)
