import sys,json,subprocess,numpy as np
name=sys.argv[1]
raw=subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/vo/{name}.mp3','-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
hop=1600;n=len(a)//hop+1
r=np.array([np.sqrt(np.mean(a[i*hop:(i+1)*hop]**2)+1e-12) if len(a[i*hop:(i+1)*hop]) else 1e-6 for i in range(n)])
db=20*np.log10(r+1e-9);v=np.clip((db+42)/30,0,1)
json.dump([round(float(x),3) for x in v],open(f'data/{name}.env.json','w'))
print(name,n,float(v.mean()))
