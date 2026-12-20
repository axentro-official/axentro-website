"""Rebuild the mascot sprite sheets from the source videos (magenta screen).
Output: <name>.webp + <name>.json in OUT, same format the engine reads:
{n, cols, cw, ch, box:[x0,y0,x1,y1] in the 720x1280 normalised frame where the
standing pose is IDLE=[220,464,466,1054]}"""
import sys, os, json, math, subprocess, numpy as np, cv2
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__)); from key import key, bg_stats
V = os.environ.get('AX_VIDEOS', os.path.expanduser('~/Desktop/AI robot videos')) + '/'
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "../../assets/images/mascot/clips")
SCALE = 0.36           # sprite pixels per normalised pixel
P = lambda s: [f for f in os.listdir(V) if f.startswith(s)][0]
ID = ('id',)
def tf(s, tx, ty): return ('tf', s, tx, ty)
SPEC = {
  # name: (video prefix, first frame @24fps, step, frames, transform)
  'idle':     ('Robot_walks_and_peeks', 0, 1, 1, ID),
  'walkoff':  ('Robot_walks_and_peeks', 0, 2, 43, ID),
  'edgepeek': ('Robot_walks_and_peeks', 86, 2, 53, tf(0.32, 0, 1054 - 0.32 * 1279)),
  'walkin':   ('Robot_walking_and_waving', 6, 2, 92, tf(1, 5.5, 15)),
  'knock':    ('Robot_knocks_on_glass', 0, 2, 48, tf(0.534, 343 - 0.534 * 360, 1054 - 0.534 * 1193)),
  'hello':    ('Robot_waves_hello', 0, 2, 48, tf(0.534, 343 - 0.534 * 360, 1054 - 0.534 * 1193)),
  'beckon':   ('Robot_waves_beckoning', 5, 3, 62, ID),
  'bow':      ('Robot_bowing', 0, 3, 52, ID),
  'bye':      ('Robot_waving_goodbye', 0, 2, 81, ID),
  'celebrate':('Robot_celebrating', 0, 2, 55, ID),
  'clap':     ('Robot_claps', 0, 2, 81, ID),
  'coin':     ('Robot_flipping_coin', 0, 2, 78, ID),
  'dance':    ('Robot_dancing', 0, 2, 92, ID),
  'down':     ('Robot_pointing_at_floor', 4, 2, 82, ID),
  'flip':     ('Robot_performs_athletic', 2, 2, 87, ID),
  'fly':      ('Robot_flying', 0, 2, 96, ID),
  'guard':    ('Robot_takes_protective', 10, 2, 65, ID),
  'heart':    ('Robot_making_heart', 9, 2, 78, ID),
  'hint':     ('Robot_pointing_downward_on', 0, 2, 96, ID),
  'idea':     ('Robot_thinking', 36, 2, 71, ID),
  'listen':   ('Robot_listening', 3, 3, 51, ID),
  'look':     ('Robot_looking_around', 10, 2, 75, ID),
  'mail':     ('Robot_pulls_and_tosses', 6, 2, 86, ID),
  'nod':      ('Robot_pointing_downward_a12', 0, 2, 96, ID),
  'phone':    ('Robot_making_phone', 10, 2, 80, ID),
  'point':    ('Robot_points_and', 3, 2, 79, ID),
  'present':  ('Robot_making_welcoming', 4, 3, 45, ID),
  'read':     ('Robot_gesturing', 0, 2, 70, ID),
  'sad':      ('Robot_showing_disappointment', 3, 2, 80, ID),
  'search':   ('Robot_searching', 0, 2, 76, ID),
  'shrug':    ('Robot_scratches', 8, 2, 76, ID),
  'startle':  ('Chrome_robot_gets_startled', 2, 2, 85, ID),
  'thumbs':   ('Robot_giving_thumbs', 0, 2, 32, ID),
  'type':     ('Robot_types_on', 0, 2, 90, ID),
  'wait':     ('Robot_waiting', 0, 2, 80, ID),
  'wake':     ('Chrome_robot_wakes', 6, 2, 84, ID),
  'yawn':     ('Robot_yawning', 20, 2, 75, ID),
  'amazed':   ('Robot_reacting_with_surprise', 0, 2, 96, ID),
  'decline':  ('Robot_declining', 0, 2, 96, ID),
  'highfive': ('Robot_raising_hand', 48, 2, 66, ID),

}
def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 1280, 720, 3)
def build(name):
    vp, t0, step, n, T = SPEC[name]
    F = decode(V + P(vp))
    st = bg_stats(F[0])
    idx = [min(len(F) - 1, t0 + k * step) for k in range(n)]
    frames = []
    for i in idx:
        k = key(F[i], st).astype(np.float32)
        k[..., :3] *= k[..., 3:4] / 255.0          # premultiply
        if T[0] == 'tf':
            s, tx, ty = T[1:]
            M = np.float32([[s, 0, tx], [0, s, ty]])
            k = cv2.warpAffine(k, M, (720, 1280), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR, borderValue=0)
            if s < 0.7:  # INTER_AREA is not honoured by warpAffine: pre-blur against aliasing
                pass
        frames.append(k)
    A = np.stack([f[..., 3] for f in frames]).max(0)
    ys, xs = np.where(A > 12)
    x0, y0, x1, y1 = max(0, xs.min() - 3), max(0, ys.min() - 3), min(720, xs.max() + 4), min(1280, ys.max() + 4)
    bw, bh = x1 - x0, y1 - y0
    cw, ch = max(8, round(bw * SCALE)), max(8, round(bh * SCALE))
    cols = n if n == 1 else max(1, math.ceil(math.sqrt(n * ch / cw)))
    rows = math.ceil(n / cols)
    sheet = np.zeros((rows * ch, cols * cw, 4), np.float32)
    for j, f in enumerate(frames):
        c = f[y0:y1, x0:x1]
        c = cv2.resize(c, (cw, ch), interpolation=cv2.INTER_AREA)
        r_, c_ = divmod(j, cols)
        sheet[r_ * ch:(r_ + 1) * ch, c_ * cw:(c_ + 1) * cw] = c
    a = sheet[..., 3:4]
    rgb = np.where(a > 0, sheet[..., :3] * 255.0 / np.maximum(a, 1e-3), 0)
    out = np.dstack([rgb.clip(0, 255), a.clip(0, 255)]).astype(np.uint8)
    out[out[..., 3] < 6] = 0
    Image.fromarray(out, 'RGBA').save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=70, alpha_quality=70, method=6)
    meta = {'n': n, 'cols': cols, 'cw': cw, 'ch': ch, 'box': [int(x0), int(y0), int(x1), int(y1)]}
    if name == 'idle': meta['idle'] = [int(x0) + 3, int(y0) + 3, int(x1) - 4, int(y1) - 4]
    json.dump(meta, open(os.path.join(OUT, name + '.json'), 'w'), separators=(',', ':'))
    print(name, meta, os.path.getsize(os.path.join(OUT, name + '.webp')) // 1024, 'KB', flush=True)
if __name__ == '__main__':
    names = sys.argv[2:] or list(SPEC)
    for nm in names: build(nm)
