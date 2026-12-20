import numpy as np, cv2
def bg_stats(rgb):
    s = np.concatenate([rgb[:60, :].reshape(-1,3), rgb[:, :24].reshape(-1,3)[::5], rgb[:, -24:].reshape(-1,3)[::5]]).astype(np.float32)
    S = s.sum(1, keepdims=True)
    return np.median(s / np.maximum(S, 1), 0), float(np.median(S))
def key(rgb, st=None, lo=0.04, hi=0.10):
    """magenta screen -> rgba (uint8). A pixel is screen when its hue matches the screen AND it is
    not much darker than it: that removes the screen and its soft shadows, but keeps the dark visor
    and dark metal that merely reflect a bit of magenta."""
    bc, bS = st if st else bg_stats(rgb)
    f = rgb.astype(np.float32)
    S = f.sum(2)
    c = f / np.maximum(S, 1)[..., None]
    d = np.sqrt(((c - bc) ** 2).sum(2))
    hue_bg = 1 - np.clip((d - lo) / (hi - lo), 0, 1)
    bright_bg = np.clip((S - 0.38 * bS) / (0.17 * bS), 0, 1)
    a = 1 - hue_bg * bright_bg
    a8 = (a * 255).astype(np.uint8)
    a8 = cv2.morphologyEx(a8, cv2.MORPH_OPEN, np.ones((3,3), np.uint8))
    # small enclosed holes (specular pink glints on the metal) are filled
    hard = (a8 > 128).astype(np.uint8)
    inv = 1 - hard
    n, lab, stats, _ = cv2.connectedComponentsWithStats(inv, connectivity=4)
    h, w = hard.shape
    for i in range(1, n):
        x, y, ww, hh, ar = stats[i]
        touches = x == 0 or y == 0 or x + ww >= w or y + hh >= h
        if not touches and ar < 900:
            a8[lab == i] = 255
    a8 = cv2.GaussianBlur(a8, (3,3), 0)
    a8[a8 < 14] = 0
    R, G, B = f[...,0], f[...,1], f[...,2]
    # despill: the metal is neutral grey, so red and blue may not rise above green
    R2 = np.minimum(R, G * 1.04 + 4); B2 = np.minimum(B, G * 1.08 + 5)
    out = np.dstack([R2, G, B2, a8.astype(np.float32)]).clip(0,255).astype(np.uint8)
    out[a8 == 0, :3] = 0
    return out
