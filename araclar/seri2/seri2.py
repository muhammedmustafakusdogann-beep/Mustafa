#!/usr/bin/env python3
"""SERİ 2 - "Su Altı Analiz": dikey 4K (2160x3840, 30 fps) Shorts/Reels üretimi.

Kullanım (klasör: su-alti-yuzme/SERI2_SU_ALTI_ANALIZ/_kaynak):
  python3 seri2.py specs.json                    # tüm bölümler (orijinal ses + seslendirmeli)
  python3 seri2.py specs.json 01_vucut_cizgisi   # tek bölüm
  python3 seri2.py specs.json --frames           # dondurma karelerini ızgaralı çıkar (koordinat seçimi)
  python3 seri2.py specs.json --covers           # kapaklar
  python3 seri2.py specs.json --sheet            # bitmiş videolardan kontrol sayfası
  python3 seri2.py specs.json --vo [bölüm]       # sadece seslendirmeyi yeniden üret
Gerekenler: ffmpeg (libass ile), macOS 'say' + "Cem (Enhanced)" sesi, Arial Black.
Çizim koordinatları 1080x1920 düzlemindedir (ASS PlayRes); video 4K'ya ölçeklenir.
Kaynak klipler: SRC klasöründeki dji_export_*.mov dosyaları, isim sırasıyla 1..13 numaralı.
"""
import glob, json, math, os, shutil, subprocess, sys, wave

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.environ.get("SRC", os.path.dirname(ROOT))
CLIPS = sorted(glob.glob(os.path.join(SRC, "dji_export_*.mov")))
FF = shutil.which("ffmpeg") or "ffmpeg"
TMP = os.path.join(ROOT, "_tmp")
SFXD = os.path.join(TMP, "sfx")
VOD = os.path.join(TMP, "vo")
OUT_VO = os.path.join(ROOT, "seslendirmeli")
OUT_COV = os.path.join(ROOT, "kapaklar")
FONTS = "/System/Library/Fonts/Supplemental"
for d in (TMP, SFXD, VOD, OUT_VO, OUT_COV):
    os.makedirs(d, exist_ok=True)

W, H, FPS = 2160, 3840, 30
PW, PH = 1080, 1920
GRADE = ("hqdn3d=1.5:1.5:3:3,"
         "curves=all='0/0.02 0.1/0.15 0.35/0.5 0.65/0.78 1/1',eq=contrast=1.12:saturation=1.40,"
         "colorbalance=rs=-0.04:gs=0.02:bs=0.01:rm=0.06:bm=-0.03:rh=0.02:bh=-0.02")
POST = "cas=0.45,vignette=angle=PI/9"
PUNCH = 0.07
VOICE, RATE = "Cem (Enhanced)", 185
ENC = ["-c:v", "libx264", "-preset", "fast", "-crf", "14", "-pix_fmt", "yuv420p", "-r", str(FPS),
       "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2"]

COL = {"green": "&H006EFF39&", "red": "&H003B3BFF&", "yellow": "&H0000E5FF&",
       "cyan": "&H00FFE500&", "white": "&H00FFFFFF&", "black": "&H00000000&"}

SFX_DEF = {
    "whoosh": "anoisesrc=color=pink:d=0.5:a=0.6:r=48000,highpass=f=400,lowpass=f=4000,"
              "afade=t=in:d=0.3:curve=exp,afade=t=out:st=0.3:d=0.2,volume=0.5",
    "pop": "aevalsrc='0.6*sin(2*PI*(500+900*t)*t)*exp(-25*t)':d=0.18:s=48000",
    "ding": "aevalsrc='0.45*sin(2*PI*1568*t)*exp(-6*t)+0.25*sin(2*PI*2349*t)*exp(-8*t)':d=0.9:s=48000",
    "buzz": "aevalsrc='0.35*sgn(sin(2*PI*110*t))*exp(-5*t)':d=0.45:s=48000,lowpass=f=1200",
    "freeze": "aevalsrc='(random(0)*2-1)*exp(-60*t)*0.8+0.6*sin(2*PI*90*t)*exp(-18*t)':d=0.25:s=48000",
    "draw": "aevalsrc='0.22*sin(2*PI*(700+1600*t)*t)*exp(-4*t)':d=0.35:s=48000",
    "hit": "aevalsrc='0.9*sin(2*PI*(60+40*exp(-20*t))*t)*exp(-7*t)':d=0.6:s=48000",
}


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(" ".join(cmd)[:600]); print(r.stderr[-3000:]); raise SystemExit(1)
    return r


def make_sfx():
    for k, expr in SFX_DEF.items():
        p = os.path.join(SFXD, f"{k}.wav")
        if not os.path.exists(p):
            run([FF, "-hide_banner", "-y", "-f", "lavfi", "-i", expr, "-ac", "2", "-ar", "48000", p])


def atempo_chain(sp):
    parts = []
    while sp > 2.0:
        parts.append("atempo=2.0"); sp /= 2.0
    while sp < 0.5:
        parts.append("atempo=0.5"); sp /= 0.5
    parts.append(f"atempo={sp:.4f}")
    return ",".join(parts)


def crop_f(seg):
    z = seg.get("zoom", 1.0); cx = seg.get("cx", 0.5); cy = seg.get("cy", 0.5)
    return (f"crop=w='min(iw,ih*9/16)/{z}':h='min(iw,ih*9/16)/{z}*16/9'"
            f":x='(iw-ow)*{cx}':y='(ih-oh)*{cy}'")


# ---------------------------------------------------------------- segments
def render_move(i, seg, name):
    src = CLIPS[seg["clip"] - 1]
    ss, ee = seg["start"], seg["end"]; sp = seg.get("speed", 1.0)
    dur = (ee - ss) / sp
    if sp < 0.95:
        v = (f"[0:v]{crop_f(seg)},scale=1080:1920:flags=lanczos,setpts=(PTS-STARTPTS)/{sp},"
             f"minterpolate=fps={FPS}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,"
             f"scale={W}:{H}:flags=lanczos")
    else:
        v = f"[0:v]{crop_f(seg)},scale={W}:{H}:flags=lanczos,setpts=PTS-STARTPTS,fps={FPS}"
    v += f",{GRADE},{POST}"
    if i > 0 and seg.get("punch", True):
        v += (f",zoompan=z='if(lt(on,8),{1 + PUNCH}-{PUNCH}*on/8,1)':x='iw/2-(iw/zoom/2)'"
              f":y='ih/2-(ih/zoom/2)':d=1:s={W}x{H}:fps={FPS}")
        v += ",fade=t=in:st=0:d=0.12:color=white"
    v += ",setsar=1,format=yuv420p[v]"
    vol = seg.get("vol", 1.0)
    a = (f"[0:a]asetpts=PTS-STARTPTS,highpass=f=90,afftdn=nf=-25,{atempo_chain(sp)},"
         f"volume={vol},aresample=48000,apad[a]")
    out = os.path.join(TMP, f"{name}_{i:02d}.mov")
    run([FF, "-hide_banner", "-y", "-ss", str(ss), "-to", str(ee), "-i", src,
         "-filter_complex", v + ";" + a, "-map", "[v]", "-map", "[a]", "-t", f"{dur:.3f}", *ENC, out])
    return out, dur


def freeze_png(seg, w=W, h=H, extra=""):
    src = CLIPS[seg["clip"] - 1]
    p = os.path.join(TMP, f"fr_{seg['clip']}_{seg['t']}_{seg.get('zoom', 1)}_{seg.get('cx', .5)}_{seg.get('cy', .5)}_{w}{extra and '_g'}.png")
    vf = f"{crop_f(seg)},scale={w}:{h}:flags=lanczos,{GRADE},{POST}{extra}"
    run([FF, "-hide_banner", "-y", "-ss", str(seg["t"]), "-i", src, "-frames:v", "1", "-vf", vf, p])
    return p


def render_freeze(i, seg, name):
    png = freeze_png(seg); dur = seg["dur"]
    v = ("[0:v]eq=brightness=-0.04:saturation=0.85,fade=t=in:st=0:d=0.15:color=white,"
         "setsar=1,format=yuv420p[v]")
    out = os.path.join(TMP, f"{name}_{i:02d}.mov")
    run([FF, "-hide_banner", "-y", "-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i", png,
         "-f", "lavfi", "-t", f"{dur:.3f}", "-i", "anullsrc=r=48000:cl=stereo",
         "-filter_complex", v, "-map", "[v]", "-map", "1:a", "-t", f"{dur:.3f}", *ENC, out])
    return out, dur


# ---------------------------------------------------------------- ASS
def ts(t):
    t = max(0.0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def esc(s):
    return s.replace("{", "(").replace("}", ")")


ASS_HEAD = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {PW}
PlayResY: {PH}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Hook,Arial Black,112,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,7,4,8,60,60,330,1
Style: HookY,Arial Black,124,&H0000E5FF,&H0000E5FF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,7,4,8,60,60,330,1
Style: Label,Arial Black,60,&H00FFFFFF,&H00FFFFFF,&H00D07A00,&H00D07A00,1,0,0,0,100,100,1,0,3,18,0,8,80,80,250,1
Style: Bad,Arial Black,62,&H00FFFFFF,&H00FFFFFF,&H003B3BFF,&H003B3BFF,1,0,0,0,100,100,1,0,3,20,0,8,80,80,250,1
Style: Good,Arial Black,62,&H00FFFFFF,&H00FFFFFF,&H0040A020,&H0040A020,1,0,0,0,100,100,1,0,3,20,0,8,80,80,250,1
Style: Info,Arial Black,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,1,0,0,0,100,100,0,0,1,7,4,5,80,80,0,1
Style: Tag,Arial Black,44,&H00FFFFFF,&H00FFFFFF,&H30000000,&H30000000,1,0,0,0,100,100,1,0,3,12,0,5,0,0,0,1
Style: Shape,Arial,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Series,Arial Black,40,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,2,0,1,4,2,8,60,60,130,1
Style: CTA,Arial Black,58,&H00FFFFFF,&H00FFFFFF,&H003C14E6,&H003C14E6,1,0,0,0,100,100,1,0,3,22,0,2,80,80,330,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
YEL = "&H0000E5FF&"


def hl(t):
    import re
    return re.sub(r"\*(.+?)\*", lambda m: r"{\c" + YEL + "}" + m.group(1) + r"{\c&H00FFFFFF&}", t)


def hook_events(lines, dur):
    ev = []
    for k, line in enumerate(lines):
        st = "HookY" if k == len(lines) - 1 else "Hook"
        d = 0.12 * k
        base = 124 if st == "HookY" else 112
        fs = min(base, int(base * 15.0 / max(len(line), 1)))
        anim = (r"{\fs%d\fad(80,200)\fscx40\fscy40\t(%d,%d,\fscx112\fscy112)\t(%d,%d,\fscx100\fscy100)\pos(540,%d)}"
                % (fs, int(d * 1000), int(d * 1000) + 160, int(d * 1000) + 160, int(d * 1000) + 260, 360 + k * 145))
        ev.append(f"Dialogue: 5,{ts(0.05 + d)},{ts(dur)},{st},,0,0,0,,{anim}{esc(line)}")
    return ev


def rect_path(x1, y1, x2, y2, w):
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1
    nx, ny = -dy / L * w / 2, dx / L * w / 2
    p = [(x1 + nx, y1 + ny), (x2 + nx, y2 + ny), (x2 - nx, y2 - ny), (x1 - nx, y1 - ny)]
    return "m %d %d l %d %d %d %d %d %d" % tuple(round(v) for pt in p for v in pt)


def circle_path(cx, cy, r):
    k = 0.5523 * r
    f = lambda *v: " ".join(str(round(x)) for x in v)
    return (f"m {f(cx, cy - r)} b {f(cx + k, cy - r, cx + r, cy - k, cx + r, cy)} "
            f"b {f(cx + r, cy + k, cx + k, cy + r, cx, cy + r)} "
            f"b {f(cx - k, cy + r, cx - r, cy + k, cx - r, cy)} "
            f"b {f(cx - r, cy - k, cx - k, cy - r, cx, cy - r)}")


def shape_events(sh, t0, t1):
    """returns (dialogue lines, [(time, sfx)])"""
    typ = sh["type"]; c = COL[sh.get("color", "yellow")]; p = sh["p"]
    ev, sfx = [], []
    D = lambda layer, a, b, tags, path: f"Dialogue: {layer},{ts(a)},{ts(b)},Shape,,0,0,0,,{{\\an7\\pos(0,0)\\shad0{tags}\\p1}}{path}{{\\p0}}"
    if typ in ("line", "arrow"):
        x1, y1, x2, y2 = p; w = sh.get("w", 12); an = sh.get("anim", 0.45)
        segs = [(x1, y1, x2, y2)]
        if sh.get("dash"):
            L = math.hypot(x2 - x1, y2 - y1); n = max(1, int(L // 56)); segs = []
            for k in range(n):
                a0, a1 = k / n, min(1, k / n + 34 / L)
                segs.append((x1 + (x2 - x1) * a0, y1 + (y2 - y1) * a0, x1 + (x2 - x1) * a1, y1 + (y2 - y1) * a1))
        path = " ".join(rect_path(*s, w) for s in segs)
        if typ == "arrow":
            L = math.hypot(x2 - x1, y2 - y1) or 1; ux, uy = (x2 - x1) / L, (y2 - y1) / L; hs = w * 3.2
            bx, by = x2 - ux * hs, y2 - uy * hs
            path += " m %d %d l %d %d %d %d" % (round(x2 + ux * 4), round(y2 + uy * 4), round(bx - uy * hs * 0.75),
                                                round(by + ux * hs * 0.75), round(bx + uy * hs * 0.75), round(by - ux * hs * 0.75))
        m = w * 4 + 6
        bx0, by0, bx1, by1 = min(x1, x2) - m, min(y1, y2) - m, max(x1, x2) + m, max(y1, y2) + m
        if abs(x2 - x1) >= abs(y2 - y1):
            c0 = (bx0, by0, bx0 + 1, by1) if x2 >= x1 else (bx1 - 1, by0, bx1, by1)
        else:
            c0 = (bx0, by0, bx1, by0 + 1) if y2 >= y1 else (bx0, by1 - 1, bx1, by1)
        clip = r"\clip(%d,%d,%d,%d)\t(0,%d,\clip(%d,%d,%d,%d))" % (*map(round, c0), int(an * 1000), *map(round, (bx0, by0, bx1, by1)))
        ev.append(D(8, t0, t1, rf"\bord4\3c&H000000&\1c{c}{clip}\fad(0,120)", path))
        sfx.append((t0, "draw"))
    elif typ == "dot":
        x, y = p; r = sh.get("r", 17)
        ev.append(D(9, t0, t1, rf"\bord5\3c&H000000&\1c{c}\fad(80,120)", circle_path(x, y, r)))
        for k, (rr, al) in enumerate(((2.0, "40"), (3.0, "90"), (4.0, "D0"))):
            a = t0 + 0.07 * k
            ev.append(D(9, a, a + 0.09, rf"\1a&HFF&\bord4\3c{c}\3a&H{al}&", circle_path(x, y, r * rr)))
        sfx.append((t0, "pop"))
    elif typ == "ring":
        x, y = p; r = sh.get("r", 70); w = sh.get("w", 7)
        ev.append(D(8, t0, t1, rf"\1a&HFF&\bord{w + 4}\3c&H000000&\fad(100,120)", circle_path(x, y, r)))
        ev.append(D(9, t0, t1, rf"\1a&HFF&\bord{w}\3c{c}\fad(100,120)", circle_path(x, y, r)))
        sfx.append((t0, "pop"))
    elif typ == "tag":
        x, y = p
        ev.append(f"Dialogue: 10,{ts(t0)},{ts(t1)},Tag,,0,0,0,,"
                  r"{\an5\pos(%d,%d)\1c%s\fad(80,120)\fscx70\fscy70\t(0,120,\fscx106\fscy106)\t(120,200,\fscx100\fscy100)}%s"
                  % (x, y, c, esc(sh["text"])))
        sfx.append((t0, "pop"))
    return ev, sfx


POS = {"mid": r"\an5\pos(540,860)", "top": r"\an8\pos(540,420)", "low": r"\an2\pos(540,1400)",
       "bottom": r"\an2\pos(540,1560)", "big": r"\an5\pos(540,900)\fs92"}


def build(spec, sp_no, n_total):
    name = spec["name"]; make_sfx()
    tline = 0.0; files = []; ev = []; sfx = []; vo = []
    hd = spec.get("hook_dur", 2.8)
    for i, seg in enumerate(spec["segments"]):
        is_fr = "t" in seg and "start" not in seg
        path, d = (render_freeze if is_fr else render_move)(i, seg, name)
        files.append(path)
        if i > 0:
            sfx.append((tline, "freeze") if is_fr else (max(0, tline - 0.15), "whoosh"))
        if seg.get("label"):
            l0 = max(tline + 0.1, hd if i == 0 else 0); l1 = tline + d - 0.1
            if l1 > l0 + 0.5:
                st = seg.get("label_style", "Label")
                ev.append(f"Dialogue: 3,{ts(l0)},{ts(l1)},{st},,0,0,0,,"
                          r"{\fad(100,150)\fscx80\fscy80\t(0,140,\fscx104\fscy104)\t(140,220,\fscx100\fscy100)}" + esc(seg["label"]))
                if st in ("Good", "Bad"):
                    sfx.append((l0, "ding" if st == "Good" else "buzz"))
        for sh in seg.get("draw", []):
            e, s = shape_events(sh, tline + sh.get("at", 0.35), tline + d - 0.03)
            ev += e; sfx += s
        for tx in seg.get("texts", []):
            a, b = tline + tx["t0"], tline + min(tx["t1"], d - 0.05)
            ev.append(f"Dialogue: 4,{ts(a)},{ts(b)},Info,,0,0,0,,"
                      "{" + POS[tx.get("pos", "low")] + r"\fad(100,120)\fscx85\fscy85\t(0,150,\fscx100\fscy100)}"
                      + hl(esc(tx["text"])).replace("|", r"\N"))
        for (o, line) in seg.get("vo", []):
            vo.append((round(tline + o, 2), line))
        tline += d
    total = tline
    lst = os.path.join(TMP, f"{name}_list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in files))
    cat = os.path.join(TMP, f"{name}_cat.mov")
    run([FF, "-hide_banner", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", cat])
    if spec.get("hook"):
        ev = hook_events(spec["hook"], hd) + ev
        sfx.append((0.03, "hit"))
    ev.append(f"Dialogue: 2,{ts(0)},{ts(total)},Series,,0,0,0,,{{\\alpha&H30&}}" + esc(f"SU ALTI ANALİZ • {sp_no}/{n_total}"))
    if spec.get("cta"):
        c0 = max(total - 2.8, total * 0.85)
        ev.append(f"Dialogue: 6,{ts(c0)},{ts(total)},CTA,,0,0,0,,"
                  r"{\fad(150,0)\fscx70\fscy70\t(0,180,\fscx100\fscy100)}" + esc(spec["cta"]))
        sfx.append((c0, "pop"))
    ass = os.path.join(TMP, f"{name}.ass")
    open(ass, "w").write(ASS_HEAD + "\n".join(ev) + "\n")

    vf = (f"[0:v]drawbox=x=0:y=ih-28:w=iw:h=28:color=black@0.35:t=fill,"
          f"drawbox=x=0:y=ih-28:w='iw*t/{total:.3f}':h=28:color=0x00E5FF@0.95:t=fill,"
          f"subtitles=filename='{ass}':fontsdir='{FONTS}'[v]")
    ins = ["-i", cat]; parts = []; vols = {"whoosh": 0.8, "pop": 0.7, "ding": 0.6, "buzz": 0.6,
                                         "freeze": 0.9, "draw": 0.6, "hit": 0.9}
    for k, (t, s) in enumerate(sorted(sfx)):
        ins += ["-i", os.path.join(SFXD, f"{s}.wav")]; ms = max(0, int(t * 1000))
        parts.append(f"[{k + 1}:a]volume={vols[s]},adelay={ms}|{ms}[s{k}]")
    amb = spec.get("ambient_vol", 0.9)
    af = ";".join(parts + [f"[0:a]volume={amb}[amb]"]) + ";[amb]" + "".join(f"[s{k}]" for k in range(len(sfx))) + \
        f"amix=inputs={len(sfx) + 1}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
    out = os.path.join(ROOT, f"{name}.mp4")
    run([FF, "-hide_banner", "-y", *ins, "-filter_complex", vf + ";" + af, "-map", "[v]", "-map", "[a]",
         "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-profile:v", "high", "-level", "5.1",
         "-x264-params", "aq-mode=3", "-pix_fmt", "yuv420p", "-r", str(FPS), "-g", "60",
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out])
    json.dump({"total": total, "vo": vo}, open(os.path.join(TMP, f"{name}_vo.json"), "w"), ensure_ascii=False, indent=1)
    print(f"OK {out}  {total:.1f}s")
    build_vo(name, vo, total, spec.get("vo_bed", 0.4))
    return out, total


# ---------------------------------------------------------------- voiceover
def wav_dur(p):
    with wave.open(p) as w:
        return w.getnframes() / w.getframerate()


def build_vo(name, lines, total, bed):
    if not lines:
        return
    parts = []; rep = []
    for k, (t0, txt) in enumerate(lines):
        nxt = lines[k + 1][0] if k + 1 < len(lines) else total - 0.15
        slot = nxt - t0 - 0.1
        raw = os.path.join(VOD, f"{name}_{k}.aiff"); wav = os.path.join(VOD, f"{name}_{k}.wav")
        run(["say", "-v", VOICE, "-r", str(RATE), "-o", raw, txt])
        run([FF, "-hide_banner", "-y", "-i", raw, "-af",
             "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
             "silenceremove=start_periods=1:start_threshold=-50dB,areverse,aresample=48000", "-ac", "1", wav])
        d = wav_dur(wav); tempo = 1.0
        if d > slot:
            tempo = d / slot
            fit = os.path.join(VOD, f"{name}_{k}_fit.wav")
            run([FF, "-hide_banner", "-y", "-i", wav, "-af", atempo_chain(tempo), fit]); wav = fit
        parts.append((t0, wav))
        rep.append(f"  {t0:5.1f}s d={d:4.2f} slot={slot:4.2f} tempo={tempo:4.2f}{'  <-- UZUN' if tempo > 1.25 else ''}  {txt}")
    ins, fc = [], []
    for i, (t0, w) in enumerate(parts):
        ins += ["-i", w]; ms = int(t0 * 1000)
        fc.append(f"[{i}:a]adelay={ms}|{ms}[d{i}]")
    fc.append("".join(f"[d{i}]" for i in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,"
              f"apad=whole_dur={total},atrim=0:{total},highpass=f=80,"
              "acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,"
              "equalizer=f=3500:t=q:w=1.2:g=3,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000[vo]")
    vo = os.path.join(VOD, f"{name}_vo.wav")
    run([FF, "-hide_banner", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[vo]", "-ac", "1", vo])
    src = os.path.join(ROOT, f"{name}.mp4"); out = os.path.join(OUT_VO, f"{name}_seslendirmeli.mp4")
    fx = (f"[0:a]volume={bed}[bed0];[1:a]asplit[v1][v2];"
          "[bed0][v1]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[bed];"
          "[bed][v2]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]")
    run([FF, "-hide_banner", "-y", "-i", src, "-i", vo, "-filter_complex", fx, "-map", "0:v", "-map", "[a]",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-movflags", "+faststart", out])
    print(f"OK {out}"); print("\n".join(rep))


# ---------------------------------------------------------------- covers
def cover(spec, no):
    cv = spec["cover"]
    seg = {"clip": cv["clip"], "t": cv["t"], "zoom": cv.get("zoom", 1), "cx": cv.get("cx", .5), "cy": cv.get("cy", .5)}
    png = freeze_png(seg, 1080, 1920)
    lines = cv["lines"]; fsz = []
    for txt, kind in lines:
        fsz.append(min(175, int(930 / (0.82 * max(len(txt), 1)))))
    gap = 46; tot = sum(int(f * 1.05) for f in fsz) + gap * (len(lines) - 1)
    y = cv.get("y", 960) - tot / 2; ev = []
    head = ASS_HEAD.split("[V4+ Styles]")[0] + """[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: W,Arial Black,150,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,10,6,5,0,0,0,1
Style: Y,Arial Black,150,&H00141414,&H00141414,&H0000E5FF,&H0000E5FF,1,0,0,0,100,100,0,0,3,22,0,5,0,0,0,1
Style: B,Arial Black,46,&H00FFFFFF,&H00FFFFFF,&H00D07A00,&H00D07A00,1,0,0,0,100,100,2,0,3,16,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev.append(r"Dialogue: 1,0:00:00.00,0:00:05.00,B,,0,0,0,,{\pos(540,%d)}%s" % (int(y - 90), esc(f"SU ALTI ANALİZ • {no}")))
    for (txt, kind), f in zip(lines, fsz):
        h = int(f * 1.05); st = "Y" if kind == "y" else "W"
        ev.append(r"Dialogue: 2,0:00:00.00,0:00:05.00,%s,,0,0,0,,{\fs%d\pos(540,%d)}%s" % (st, f, int(y + h / 2), esc(txt)))
        y += h + gap
    ass = os.path.join(TMP, f"cover_{spec['name']}.ass"); open(ass, "w").write(head + "\n".join(ev) + "\n")
    out = os.path.join(OUT_COV, f"{spec['name']}_kapak.jpg")
    run([FF, "-hide_banner", "-y", "-i", png, "-vf",
         f"drawbox=x=0:y=ih*0.27:w=iw:h=ih*0.46:color=black@0.38:t=fill,subtitles=filename='{ass}':fontsdir='{FONTS}'",
         "-q:v", "2", out])
    print("OK", out)


# ---------------------------------------------------------------- helpers
def frames(specs):
    """Dondurma karelerini 540x960 ızgaralı (her hücre 108x96 ASS birimi) çıkarır."""
    d = os.path.join(TMP, "frames"); os.makedirs(d, exist_ok=True)
    for sp in specs:
        for i, seg in enumerate(sp["segments"]):
            if "t" in seg and "start" not in seg:
                p = freeze_png(seg, 540, 960, ",drawgrid=w=54:h=48:t=1:c=white@0.45")
                shutil.copy(p, os.path.join(d, f"{sp['name']}_{i:02d}.png")); print(d, sp["name"], i)


def sheet(specs):
    for sp in specs:
        f = os.path.join(ROOT, f"{sp['name']}.mp4")
        run([FF, "-hide_banner", "-y", "-i", f, "-vf", "fps=1/1.5,scale=216:384,tile=10x2", "-frames:v", "1",
             os.path.join(TMP, f"sheet_{sp['name']}.png")])


if __name__ == "__main__":
    specs = json.load(open(sys.argv[1])); args = sys.argv[2:]
    if "--frames" in args:
        frames(specs)
    elif "--covers" in args:
        for k, sp in enumerate(specs):
            cover(sp, k + 1)
    elif "--sheet" in args:
        sheet(specs)
    elif "--vo" in args:  # sadece seslendirmeyi yeniden üret (video hazırsa)
        for sp in specs:
            if len(args) > 1 and sp["name"] not in args:
                continue
            tl, vo = 0.0, []
            for seg in sp["segments"]:
                d = seg["dur"] if ("t" in seg and "start" not in seg) else (seg["end"] - seg["start"]) / seg.get("speed", 1.0)
                vo += [(round(tl + o, 2), line) for o, line in seg.get("vo", [])]
                tl += d
            build_vo(sp["name"], vo, tl, sp.get("vo_bed", 0.4))
    else:
        for k, sp in enumerate(specs):
            if args and sp["name"] not in args:
                continue
            build(sp, k + 1, len(specs))
