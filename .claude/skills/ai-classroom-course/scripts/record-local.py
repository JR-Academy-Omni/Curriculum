# Local preview only: records every narration and feedback line with the macOS voice into public/audio-local/ (gitignored, never published).
# Usage: python3 record-local.py lessons/<deck>
import json, subprocess, os, sys, glob
deck = sys.argv[1]
n = json.load(open(f'{deck}/narration/script.json'))
out_dir = f'{deck}/public/audio-local'; os.makedirs(out_dir, exist_ok=True)
for f in glob.glob(out_dir + '/*.m4a'): os.remove(f)
jobs = []
for s in n['sections']:
    for g in s['segments']: jobs.append((g['id'], g['text']))
    p = s.get('practice')
    if p:
        for k, v in p['feedback'].items(): jobs.append((f"{p['id']}--{k.replace(':', '-')}", v['text']))
for cid, text in jobs:
    aiff = f'{out_dir}/{cid}.aiff'
    subprocess.run(['say', '-v', 'Tingting', '-r', '205', '-o', aiff, text], check=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', aiff, '-c:a', 'aac', '-b:a', '64k', f'{out_dir}/{cid}.m4a'], check=True)
    os.remove(aiff)
print(deck.split('/')[-1], len(jobs), 'clips')
