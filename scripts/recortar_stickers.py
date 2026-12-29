"""Recorta los 100 stickers de la plancha a WebP transparentes (fila-columna), a 4x."""
import cv2, numpy as np
from pathlib import Path
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent / "assets"
im = cv2.imread(str(R / "fuente/stickers-100.jpg"))
Z = 4
bg = np.array([240, 245, 244])
dist = np.abs(im.astype(int) - bg).max(2)
core = nd.binary_fill_holes(nd.binary_opening(dist > 45, iterations=1))
cl, _ = nd.label(core)
core &= np.bincount(cl.ravel())[cl] >= 40  # quita motas sueltas
# une cada figura con sus adornos (notas, corazones) a traves del borde blanco
lab, n = nd.label(nd.binary_dilation(core, iterations=7))
cells = {}
for i, s in enumerate(nd.find_objects(lab), 1):
    m = (lab == i) & core
    if m.sum() < 30: continue
    cy, cx = nd.center_of_mass(m)
    cells.setdefault((int((cy - 40) // 191.5), int((cx - 40) // 192.5)), []).append(i)
for (r, c), ids in sorted(cells.items()):
    m = np.isin(lab, ids) & core
    ys, xs = np.where(m); p = 14
    y0, y1, x0, x1 = max(ys.min()-p,0), ys.max()+p, max(xs.min()-p,0), xs.max()+p
    crop, mk = im[y0:y1, x0:x1], m[y0:y1, x0:x1].astype(np.uint8) * 255
    size = ((x1-x0)*Z, (y1-y0)*Z)
    big = cv2.resize(crop, size, interpolation=cv2.INTER_LANCZOS4)
    big = np.clip(big*1.6 - cv2.GaussianBlur(big, (0,0), 3)*0.6, 0, 255)
    a = (cv2.GaussianBlur(cv2.resize(mk, size, interpolation=cv2.INTER_CUBIC), (0,0), 3) > 127).astype(np.uint8) * 255
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (45, 45))
    outer = cv2.GaussianBlur(cv2.morphologyEx(cv2.dilate(a, k), cv2.MORPH_CLOSE, k), (0,0), 1.5)
    inn = cv2.GaussianBlur(a, (0,0), 1.2)[..., None] / 255
    rgb = big * inn + 255 * (1 - inn)
    cv2.imwrite(str(R / f"stickers/r{r+1:02d}-c{c+1:02d}.webp"), np.dstack([rgb, outer]).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 92])
print(len(cells))
