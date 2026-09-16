"""Extract the user's exact bear shapes as PNGs; keep original artwork layers."""
import io
import json
import os
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
import requests
from dotenv import load_dotenv

load_dotenv('/app/backend/.env')
base = (os.getenv('INTEGRATION_PROXY_URL') or '').strip() or 'https://integrations.emergentagent.com'
url = base.rstrip('/') + '/objstore/api/v1/storage'
r = requests.post(url + '/init', json={'emergent_key': os.environ['EMERGENT_LLM_KEY']}, timeout=30)
r.raise_for_status()
headers = {'X-Storage-Key': r.json()['storage_key']}
out = Path('/app/frontend/assets/storybook')
manifest = {}


def store(name, image, fmt='PNG'):
    buffer = io.BytesIO()
    image.save(buffer, format=fmt, **({'quality': 94} if fmt == 'JPEG' else {}))
    ext = 'jpg' if fmt == 'JPEG' else 'png'
    path = f'honeypot/artwork/user-layers-v2/{name}.{ext}'
    response = requests.put(f'{url}/objects/{path}', headers={**headers, 'Content-Type': f'image/{"jpeg" if fmt == "JPEG" else "png"}'}, data=buffer.getvalue(), timeout=60)
    response.raise_for_status()
    manifest[name] = response.json()['path']
    download = requests.get(f'{url}/objects/{manifest[name]}', headers=headers, timeout=60)
    download.raise_for_status()
    (out / f'{name}.{ext}').write_bytes(download.content)


polygons = {
 'clearing': [(309,505),(308,486),(316,472),(333,465),(349,468),(365,487),(465,487),(477,470),(497,464),(516,470),(526,485),(528,508),(519,532),(531,565),(532,606),(512,639),(530,678),(539,727),(543,754),(558,765),(561,789),(547,810),(524,824),(488,833),(425,838),(376,826),(318,820),(288,805),(278,784),(280,765),(301,749),(310,700),(322,661),(328,638),(312,622),(303,598),(307,557),(318,532)],
 'intro': [(168,589),(167,564),(178,546),(199,538),(221,541),(237,560),(291,560),(310,540),(333,539),(354,549),(370,570),(369,593),(354,614),(365,644),(367,677),(352,707),(362,748),(368,794),(391,798),(407,817),(408,847),(389,868),(352,873),(304,871),(275,883),(230,878),(185,869),(154,853),(137,833),(129,807),(139,787),(151,751),(166,719),(179,706),(172,685),(167,652),(173,620)],
 'night': [(207,785),(207,758),(222,738),(241,730),(263,734),(291,750),(319,728),(356,712),(399,708),(450,714),(491,730),(516,750),(535,784),(548,825),(552,849),(574,850),(590,865),(591,886),(579,905),(556,917),(523,918),(508,936),(467,941),(422,938),(387,943),(353,937),(311,942),(274,936),(234,935),(207,923),(189,909),(190,886),(204,875),(205,846),(217,814)],
 'shop': [(335,766),(334,748),(344,733),(361,730),(377,742),(386,752),(414,750),(428,743),(447,747),(467,762),(473,785),(463,806),(470,831),(470,849),(460,866),(482,891),(499,922),(509,948),(521,964),(519,983),(501,998),(470,1004),(424,1003),(383,994),(346,992),(309,981),(288,969),(280,947),(284,927),(301,916),(316,885),(329,864),(318,847),(316,826),(325,799)],
}
positions = {}
for scene, points in polygons.items():
    image = np.array(Image.open(f'/app/reference/{scene}-original.jpg').convert('RGB'))
    shape = np.zeros(image.shape[:2], dtype=np.uint8)
    cv2.fillPoly(shape, [np.array(points, np.int32)], 255)
    outer = cv2.dilate(shape, np.ones((13, 13), np.uint8))
    inner = cv2.erode(shape, np.ones((17, 17), np.uint8))
    mask = np.zeros_like(shape)
    mask[outer > 0] = cv2.GC_PR_BGD
    mask[shape > 0] = cv2.GC_PR_FGD
    mask[inner > 0] = cv2.GC_FGD
    cv2.grabCut(image, mask, None, np.zeros((1,65), np.float64), np.zeros((1,65), np.float64), 4, cv2.GC_INIT_WITH_MASK)
    alpha = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    contours, _ = cv2.findContours(alpha, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    alpha[:] = 0
    cv2.drawContours(alpha, [max(contours, key=cv2.contourArea)], -1, 255, cv2.FILLED)
    x, y, w, h = cv2.boundingRect(alpha)
    positions[scene] = {'x': x, 'y': y, 'width': w, 'height': h}
    clean = cv2.inpaint(image, cv2.dilate(alpha, np.ones((5,5), np.uint8)), 5, cv2.INPAINT_TELEA)
    store(f'{scene}-background', Image.fromarray(clean), 'JPEG')
    # Smooth just the cutout edge, preserving golden muzzle and ear details.
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0.5)
    hsv = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)
    strength = np.clip((160.0 - hsv[:,:,1]) / 45, 0, 1) * np.clip((hsv[:,:,2].astype(float) - 35) / 25, 0, 1)
    lightness = np.mean(image.astype(float), axis=2) / 70
    for bear, color in [('zen', None), ('sage', (112, 73, 46)), ('sun', (179, 139, 87))]:
        rgb = image.copy()
        if color:
            recolored = np.clip(lightness[:,:,None] * np.array(color)[None,None,:], 0, 255).astype(np.uint8)
            rgb = np.clip(image.astype(float) * (1 - strength[:,:,None]) + recolored.astype(float) * strength[:,:,None], 0, 255).astype(np.uint8)
        rgba = np.dstack([rgb, alpha])
        store(f'{scene}-{bear}', Image.fromarray(rgba[y:y+h,x:x+w]))
        blend = alpha.astype(float)[:,:,None] / 255
        composite = np.clip(image * (1 - blend) + rgb * blend, 0, 255).astype(np.uint8)
        store(f'{scene}-{bear}-flat', Image.fromarray(composite), 'JPEG')

# Preserve the supplied parchment/wood artwork while removing baked-in labels.
board = np.array(Image.open('/app/reference/storyboard.png').convert('RGB'))
page = board[860:1385, 22:338].copy()
mask = np.zeros(page.shape[:2], np.uint8)
cv2.rectangle(mask, (58,83), (270,120), 255, -1)
cv2.rectangle(mask, (84,329), (245,380), 255, -1)
page = cv2.inpaint(page, mask, 8, cv2.INPAINT_TELEA)
store('journal-background', Image.fromarray(page), 'JPEG')
store('journal-lines', Image.fromarray(board[1008:1162, 51:311]), 'JPEG')
button = board[630:680, 55:260].copy()
mask = np.zeros(button.shape[:2], np.uint8)
cv2.rectangle(mask, (23,6), (194,37), 255, -1)
store('wood-button', Image.fromarray(cv2.inpaint(button, mask, 7, cv2.INPAINT_TELEA)), 'JPEG')
# Settings cabin uses supplied wood scene; same source as shop, without a bear.
Path('/app/reference/layer-positions.json').write_text(json.dumps(positions, indent=2))
Path('/app/reference/layers-manifest.json').write_text(json.dumps(manifest, indent=2))
print(json.dumps(positions, indent=2))