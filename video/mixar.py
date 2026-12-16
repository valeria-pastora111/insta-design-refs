#!/usr/bin/env python3
"""Mixa voz + efeitos + trilha e exporta o MP4 final.
Uso: python3 mixar.py <pasta-do-projeto> [--trilha trilha.mp3] [--saida reels.mp4] [--crf 24]
Precisa de: <pasta>/frames (gravar.js), <pasta>/saida/projeto.json e eventos.json, e o áudio de cada fala
(campo "audio" de cada fala no projeto.js, caminho relativo à pasta do projeto). ffmpeg instalado."""
import json, math, os, subprocess, sys, argparse
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('--trilha'); ap.add_argument('--saida', default='reels.mp4'); ap.add_argument('--crf', default='24')
a = ap.parse_args()
D = os.path.abspath(a.dir); SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx')
P = json.load(open(f'{D}/saida/projeto.json')); EV = json.load(open(f'{D}/saida/eventos.json'))
dur = P['duracao']; fps = P.get('fps', 30); out = f'{D}/saida'
def ff(*args): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args], check=True)
def probe(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
# 1) narração: cada fala entra no seu "inicio"
falas = [f for f in P['falas'] if f.get('audio') and os.path.exists(os.path.join(D, f['audio']))]
for f in P['falas']:
    if f.get('audio') and not os.path.exists(os.path.join(D, f['audio'])): print('AVISO: áudio não encontrado:', f['audio'])
if falas:
    ins, fl = [], []
    for i, f in enumerate(falas):
        ins += ['-i', os.path.join(D, f['audio'])]; d = int(f['inicio'] * 1000)
        fl.append(f'[{i}]aresample=44100,adelay={d}|{d}[n{i}]')
    fl.append(''.join(f'[n{i}]' for i in range(len(falas))) + f'amix=inputs={len(falas)}:normalize=0:duration=longest,apad=whole_dur={dur},atrim=0:{dur},aformat=channel_layouts=stereo[o]')
    ff(*ins, '-filter_complex', ';'.join(fl), '-map', '[o]', f'{out}/narr.wav')
else:
    ff('-f', 'lavfi', '-i', f'anullsrc=r=44100:cl=stereo', '-t', str(dur), f'{out}/narr.wav')
# 2) efeitos sonoros nos instantes do eventos.json
ins, fl = [], []
for i, (n, t, v) in enumerate(EV):
    ins += ['-i', f'{SFX}/{n}.wav']; d = int(max(0, t) * 1000)
    fl.append(f'[{i}]volume={v*0.9},adelay={d}|{d}[a{i}]')
fl.append(''.join(f'[a{i}]' for i in range(len(EV))) + f'amix=inputs={len(EV)}:normalize=0:duration=longest,apad=whole_dur={dur},atrim=0:{dur}[o]')
ff(*ins, '-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-ac', '2', f'{out}/efeitos.wav')
# 3) trilha: repete com crossfade até cobrir a duração, abaixa sob a voz (sidechain)
if a.trilha:
    L = probe(a.trilha); n = max(1, math.ceil((dur - 3) / max(1, L - 3))) if L < dur else 1
    ins = []; [ins.extend(['-i', a.trilha]) for _ in range(n)]
    fl = [f'[{i}]aresample=44100[t{i}]' for i in range(n)]; cur = 't0'
    for i in range(1, n): fl.append(f'[{cur}][t{i}]acrossfade=d=3:c1=tri:c2=tri[x{i}]'); cur = f'x{i}'
    fl.append(f'[{cur}]atrim=0:{dur}[o]'); ff(*ins, '-filter_complex', ';'.join(fl), '-map', '[o]', f'{out}/trilha-longa.wav')
    mix = (f"[0]asplit=2[nv][nk];[2]aformat=channel_layouts=stereo,volume=0.55,afade=t=in:d=1.5,afade=t=out:st={dur-2.4}:d=2.4[m];"
           f"[m][nk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md];[1]volume=0.8[fx];"
           f"[nv][fx][md]amix=inputs=3:normalize=0:duration=longest,atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[o]")
    ff('-i', f'{out}/narr.wav', '-i', f'{out}/efeitos.wav', '-i', f'{out}/trilha-longa.wav', '-filter_complex', mix, '-map', '[o]', f'{out}/mix.wav')
else:
    ff('-i', f'{out}/narr.wav', '-i', f'{out}/efeitos.wav', '-filter_complex', f'[1]volume=0.8[fx];[0][fx]amix=inputs=2:normalize=0:duration=longest,atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[o]', '-map', '[o]', f'{out}/mix.wav')
# 4) exporta
final = os.path.join(out, a.saida)
ff('-framerate', str(fps), '-i', f'{D}/frames/f%04d.jpg', '-i', f'{out}/mix.wav', '-c:v', 'libx264', '-preset', 'slow', '-crf', a.crf, '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final)
print('pronto:', final, f'| {probe(final):.1f}s | {os.path.getsize(final)/1e6:.1f} MB')
