"""Tạo giọng đọc cho video mở đầu bằng ElevenLabs.
Cách dùng:  ELEVENLABS_API_KEY=... python3 gen_vo.py [--force] [id ...]
Đọc vo_lines.json, ghi vo/<id>.mp3, rồi chạy build.py để nhúng vào game."""
import os, sys, json, urllib.request
here=os.path.dirname(os.path.abspath(__file__))
key=os.environ.get('ELEVENLABS_API_KEY') or sys.exit('Thiếu ELEVENLABS_API_KEY')
cfg=json.load(open(os.path.join(here,'vo_lines.json'),encoding='utf-8'))
force='--force' in sys.argv; only=[a for a in sys.argv[1:] if not a.startswith('--')]
def req(path,body=None):
    r=urllib.request.Request('https://api.elevenlabs.io'+path,data=json.dumps(body).encode() if body else None,headers={'xi-api-key':key,'Content-Type':'application/json','Accept':'*/*'})
    return urllib.request.urlopen(r,timeout=120).read()
voices={v['name'].split(' - ')[0].strip().lower():v['voice_id'] for v in json.loads(req('/v1/voices'))['voices']}
os.makedirs(os.path.join(here,'vo'),exist_ok=True)
SET={'n':{'stability':0.5,'similarity_boost':0.8,'style':0.35,'use_speaker_boost':True},'c':{'stability':0.4,'similarity_boost':0.8,'style':0.5,'use_speaker_boost':True}}
for l in cfg['lines']:
    if only and l['id'] not in only: continue
    out=os.path.join(here,'vo',l['id']+'.mp3')
    if os.path.exists(out) and not force: print('có rồi',l['id']); continue
    vid=voices.get(l['voice'].lower())
    if not vid: print('không thấy giọng',l['voice'],'-> bỏ qua',l['id']); continue
    body={'text':l['text'],'model_id':cfg.get('model','eleven_v3'),'language_code':'vi','voice_settings':SET[l['id'][0]]}
    if body['model_id']=='eleven_v3': body['voice_settings']={'stability':0.5}
    open(out,'wb').write(req(f'/v1/text-to-speech/{vid}?output_format=mp3_44100_128',body)); print('xong',l['id'])
