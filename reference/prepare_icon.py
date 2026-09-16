import io
import os
from pathlib import Path
from PIL import Image
import requests
from dotenv import load_dotenv

load_dotenv('/app/backend/.env')
image = Image.new('RGBA', (1024, 1024), (248, 230, 191, 255))
bear = Image.open('/app/frontend/assets/storybook/clearing-zen.png')
bear.thumbnail((720, 820), Image.Resampling.LANCZOS)
image.alpha_composite(bear, ((1024 - bear.width) // 2, (1024 - bear.height) // 2))
buffer = io.BytesIO()
image.convert('RGB').save(buffer, 'PNG')
base = (os.getenv('INTEGRATION_PROXY_URL') or '').strip() or 'https://integrations.emergentagent.com'
url = base.rstrip('/') + '/objstore/api/v1/storage'
response = requests.post(url + '/init', json={'emergent_key': os.environ['EMERGENT_LLM_KEY']}, timeout=30)
response.raise_for_status()
headers = {'X-Storage-Key': response.json()['storage_key']}
path = 'honeypot/artwork/user-layers-v2/app-icon.png'
response = requests.put(f'{url}/objects/{path}', headers={**headers, 'Content-Type': 'image/png'}, data=buffer.getvalue(), timeout=60)
response.raise_for_status()
response = requests.get(f'{url}/objects/{path}', headers=headers, timeout=60)
response.raise_for_status()
Path('/app/frontend/assets/storybook/app-icon.png').write_bytes(response.content)
print('Honey Pot app icon stored and bundled')