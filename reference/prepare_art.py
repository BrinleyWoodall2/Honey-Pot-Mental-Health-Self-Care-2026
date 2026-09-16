"""Store supplied non-private artwork in managed storage, bundle offline copies."""
import io
import json
import os
from pathlib import Path
import requests
from PIL import Image
from dotenv import load_dotenv

load_dotenv('/app/backend/.env')
base = (os.environ.get('INTEGRATION_PROXY_URL') or '').strip() or 'https://integrations.emergentagent.com'
url = base.rstrip('/') + '/objstore/api/v1/storage'
response = requests.post(url + '/init', json={'emergent_key': os.environ['EMERGENT_LLM_KEY']}, timeout=30)
response.raise_for_status()
headers = {'X-Storage-Key': response.json()['storage_key']}
source = Image.open('/app/reference/storyboard.png').convert('RGB')
boxes = {'clearing': (24, 95, 495, 617), 'night': (528, 94, 998, 774),
         'shop': (365, 866, 656, 995), 'cabin': (690, 866, 995, 969),
         'paper': (37, 1260, 316, 1364)}
manifest = {}
for name, box in boxes.items():
    output = io.BytesIO()
    source.crop(box).save(output, format='JPEG', quality=90)
    path = f'honeypot/artwork/storybook-v1/{name}.jpg'
    saved = requests.put(f'{url}/objects/{path}', headers={**headers, 'Content-Type': 'image/jpeg'}, data=output.getvalue(), timeout=60)
    saved.raise_for_status()
    manifest[name] = saved.json()['path']
    downloaded = requests.get(f'{url}/objects/{manifest[name]}', headers=headers, timeout=60)
    downloaded.raise_for_status()
    Path(f'/app/frontend/assets/storybook/{name}.jpg').write_bytes(downloaded.content)
Path('/app/reference/artwork-manifest.json').write_text(json.dumps(manifest, indent=2))
print('Stored and bundled', ', '.join(manifest))