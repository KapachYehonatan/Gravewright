"""Turns recorded notes from two public-domain (CC0) libraries into the small set the game plays.
VSCO 2 Community Edition: https://github.com/sgossner/VSCO-2-CE    VCSL: https://github.com/sgossner/VCSL
python3 pack.py <VCSL clone> <VSCO clone> <out dir>   (needs numpy and ffmpeg)"""
import subprocess, sys, os, numpy as np
VC, VS, OUT = sys.argv[1:4]; SR = 32000; os.makedirs(OUT, exist_ok=True)
N = dict(zip(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], range(12)))
midi = lambda n, base: N[n[:-1]] + 12 * (int(n[-1]) + base)   # both libraries count octaves from a different C
ls = {r: subprocess.run(['git', '-C', r, 'ls-tree', '-r', '--name-only', '-z', 'HEAD'], capture_output=True, text=True).stdout.split('\0') for r in (VC, VS)}
def note(r, end): return next(f for f in ls[r] if f.endswith(end))
J = []
for n in ['D1', 'A#1', 'D2', 'F#2', 'A#2', 'D3', 'F#3', 'A#3', 'D4', 'F#4', 'A#4', 'D5']: J.append((VC, f'EWHarp_Normal_{n}_v2_RR1.wav', 'harp', midi(n, 2), 4.2, 'p'))
for n in ['C1', 'E1', 'G1', 'B1', 'D2', 'F2', 'A2', 'C3', 'E3', 'G3']: J.append((VS, f'Cello Section/susvib/susvib_{n}_v1_1.wav', 'cello', midi(n, 2), 6.4, 's'))
for n in ['C2', 'E2', 'G2', 'B2', 'D3', 'F3', 'A3', 'C4', 'E4']: J.append((VS, f'ViolaEns_susvib_{n}_v1_1.wav', 'viola', midi(n, 2), 6.4, 's'))
for n in ['C3', 'E3', 'G3', 'B3', 'D4', 'F#4', 'A4']: J.append((VC, f'TenRecorder_SusVib_{n}_rr1_Main.wav', 'flute', midi(n, 2), 3.6, 's'))
for n in ['C1', 'E1', 'G1', 'B1', 'D2', 'F2', 'A2', 'C3']: J.append((VS, f'Cello Section/spic/spic_{n}_v1_RR1.wav', 'spic', midi(n, 2), .9, 'p'))
for f, i, d in [('HDrumL_Hit_v3_rr1_Sum.wav', 0, 2.2), ('HDrumL_HitMuted_v3_rr2_Sum.wav', 1, .9), ('HDrumS_Hit_v3_rr1_Sum.wav', 2, 1.4), ('HDrumL_Hit_v2_rr1_Sum.wav', 3, 1.8)]: J.append((VC, f, 'drum', i, d, 'p'))
for f, i in [('EthnicLargeMallet_hit_f_1.wav', 0), ('EthnicLargeMallet_hit_mf_1.wav', 1)]: J.append((VS, f, 'big', i, 1.5, 'p'))
J.append((VC, 'chimes_D4_p_rr1.wav', 'bell', 74, 6.5, 'p')); J.append((VC, 'chimes_D3_pp_rr3.wav', 'bell', 62, 7, 'p'))
tot = 0
for r, end, inst, m, d, how in J:
    f = note(r, end); raw = subprocess.run(['git', '-C', r, 'show', 'HEAD:' + f], capture_output=True).stdout
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=raw, capture_output=True).stdout, 'f4').astype('f8')
    p = np.abs(x).max(); on = max(0, np.argmax(np.abs(x) > p * (.03 if how == 'p' else .12)) - int(.004 * SR)); x = x[on:on + int(d * SR)].copy(); n = len(x)
    x -= x.mean(); k = int(min(d * .45, 1.4) * SR); x[-k:] *= np.linspace(1, 0, k) ** 1.6; x[:32] *= np.linspace(0, 1, 32)
    if how == 's': a = x[int(.4 * SR):int(2.6 * SR)]; x *= .16 / np.sqrt((a ** 2).mean()); g = np.abs(x).max(); x *= min(1, .94 / g)
    else: x *= .8 / np.abs(x).max()
    o = f'{OUT}/{inst}_{m}.mp3'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', o], input=x.tobytes(), check=True); tot += os.path.getsize(o)
print(len(J), 'notes', tot // 1024, 'KB')
