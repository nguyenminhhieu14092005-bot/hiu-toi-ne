import sys, os, json, base64, subprocess
here=os.path.dirname(os.path.abspath(__file__))
P=lambda f: os.path.join(here,f)
# voice-over: lines from vo_lines.json, audio from vo/<id>.mp3 when present
vo=json.load(open(P('vo_lines.json'),encoding='utf-8'))
data,dur={},{}
for l in vo['lines']:
    f=P(os.path.join('vo',l['id']+'.mp3'))
    if os.path.exists(f):
        data[l['id']]='data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode()
        try: dur[l['id']]=round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode().strip()),2)
        except Exception: pass
sfx={}
for n in ['sob']:
    f=P(os.path.join('sfx',n+'.mp3'))
    if os.path.exists(f): sfx[n]='data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode()
head='const SFX_DATA='+json.dumps(sfx)+';\n'+'const VO_LINES='+json.dumps(vo['lines'],ensure_ascii=False)+';\nconst VO_DATA='+json.dumps(data)+';\nconst VO_DUR='+json.dumps(dur)+';\n'
js=head+'\n'.join(open(P(f),encoding='utf-8').read() for f in ['part1.js','part2.js','part4.js','part5.js','part3.js','part6.js','part7.js','part8.js','part9.js','part10.js','part11.js','part12.js','part13.js','part14.js','part15.js','part16.js'])
three=open(P('three.iife.js'),encoding='utf-8').read()
html=f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="theme-color" content="#0b0c1c">
<title>Híu tới nè</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>html,body{{margin:0;height:100%;background:#0b0c1c;overflow:hidden;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:none}}#wrap{{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}}
#stage{{position:relative;width:min(100vw,177.78vh);height:min(56.25vw,100vh)}}@supports (height:100dvh){{#stage{{width:min(100vw,177.78dvh);height:min(56.25vw,100dvh)}}#wrap{{height:100dvh}}}}#rot{{display:none;position:fixed;inset:0;z-index:9;background:#0b0c1c;color:#fff;font:800 20px 'Be Vietnam Pro',Arial,sans-serif;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:18px;padding:24px}}#rot .ph{{width:64px;height:104px;border:6px solid #ffd23f;border-radius:14px;animation:rt 1.8s ease-in-out infinite}}@keyframes rt{{0%,30%{{transform:rotate(0)}}60%,100%{{transform:rotate(-90deg)}}}}@media (orientation:portrait) and (pointer:coarse){{#rot{{display:flex}}}}canvas{{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block;border-radius:6px}}#g{{visibility:hidden}}</style></head>
<body><div id="rot"><div class="ph"></div><div>Xoay ngang điện thoại để chơi nhé!</div><div style="font-weight:600;font-size:15px;opacity:.75">Game được thiết kế cho màn hình ngang</div></div><div id="wrap"><div id="stage"><canvas id="g"></canvas><canvas id="c"></canvas></div></div><script>
{three}
</script><script>
{js}
</script></body></html>'''
open(sys.argv[1],'w',encoding='utf-8').write(html)
print('voice files:',len(data),'/',len(vo['lines']))
