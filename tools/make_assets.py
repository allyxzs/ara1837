#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import os, math
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
ACCENT="#4ade80";ACCENT2="#38bdf8";TITLE="ARA 1837 · Group Trip Coordinator";HERO="Group rendezvous pins"
STATS=[('772', 'SHARED'), ('193', 'PER PERSON'), ('3', 'TRANSFERS')];MOTIF=1837
def font(s,b=False):
    p="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if b else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p,s) if os.path.exists(p) else ImageFont.load_default()
def hx(c):return tuple(int(c[i:i+2],16) for i in (1,3,5))
def frame(t=0.0):
    W,H=1200,750;img=Image.new("RGB",(W,H),(7,11,20));d=ImageDraw.Draw(img,"RGBA")
    for y in range(H):d.line([(0,y),(W,y)],fill=(7+8*y//H,11+10*y//H,20+14*y//H))
    d.ellipse([-200,-240,430,330],fill=hx(ACCENT)+(52,));d.ellipse([850,430,1380,920],fill=hx(ACCENT2)+(42,))
    d.rounded_rectangle([48,34,640,92],29,fill=(255,255,255,18),outline=(255,255,255,48))
    d.text((74,49),TITLE,font=font(25,True),fill=(241,245,249))
    for i,lab in enumerate(["EN","PT","ES"]):
        x=928+i*74;d.rounded_rectangle([x,34,x+62,92],29,fill=hx(ACCENT) if i==0 else (255,255,255,20))
        d.text((x+15,51),lab,font=font(20,True),fill=(7,11,20) if i==0 else (226,232,240))
    d.text((52,118),HERO,font=font(31,True),fill=(248,250,252))
    d.rounded_rectangle([48,176,716,692],32,fill=(255,255,255,15),outline=(255,255,255,52),width=2)
    if MOTIF==1836:
        for x in range(80,700,64):d.line([(x,190),(x,680)],fill=(255,255,255,16))
        for y in range(210,690,60):d.line([(60,y),(704,y)],fill=(255,255,255,16))
        pts=[(130,610),(260,500),(390,530),(500,390),(630,300)]
        d.line(pts,fill=hx(ACCENT2),width=7)
        for i,(x,y) in enumerate(pts):
            r=int(34+10*math.sin(t*6.28+i)) if i==3 else 22
            d.ellipse([x-r,y-r,x+r,y+r],fill=hx(ACCENT)+(70,))
            d.ellipse([x-14,y-14,x+14,y+14],fill=hx(ACCENT),outline=(255,255,255),width=4)
        d.text((452,320),"CHECK-IN",font=font(26,True),fill=(255,255,255));d.text((96,642),"HOSTEL",font=font(20,True),fill=(226,232,240));d.text((560,248),"NEXT CITY",font=font(20,True),fill=(226,232,240))
    elif MOTIF==1837:
        cx,cy=382,420
        for (x,y,lab) in [(140,270,"A"),(624,260,"B"),(150,590,"C"),(620,590,"D")]:
            d.line([(x,y),(cx,cy)],fill=hx(ACCENT)+(190,),width=5)
            d.ellipse([x-36,y-36,x+36,y+36],fill=(15,23,42),outline=hx(ACCENT2),width=5)
            d.text((x-11,y-17),lab,font=font(30,True),fill=(255,255,255))
        bob=int(8*math.sin(t*6.28));d.polygon([(cx,cy+86+bob),(cx-46,cy+8+bob),(cx+46,cy+8+bob)],fill=hx(ACCENT))
        d.ellipse([cx-52,cy-72+bob,cx+52,cy+32+bob],fill=hx(ACCENT));d.ellipse([cx-20,cy-42+bob,cx+20,cy-2+bob],fill=(5,46,22))
        d.text((268,640),"MEETING POINT · 18:30",font=font(24,True),fill=(255,255,255))
    else:
        d.rounded_rectangle([292,232,472,318],36,outline=hx(ACCENT2),width=16)
        d.rounded_rectangle([110,306,654,640],38,fill=(17,24,39),outline=hx(ACCENT),width=6)
        d.line([(110,452),(654,452)],fill=hx(ACCENT),width=5)
        d.rounded_rectangle([332,424,432,482],16,fill=hx(ACCENT2));d.ellipse([368,438,396,466],fill=(17,24,39))
        for x,lab,sub in [(150,"09:00 CLIENT","receipts inside"),(420,"PER-DIEM","4 days planned")]:
            d.rounded_rectangle([x,512,x+196,604],16,fill=(255,255,255,26))
            d.text((x+18,530),lab,font=font(22,True),fill=(255,255,255));d.text((x+18,564),sub,font=font(18),fill=(203,213,225))
    for i,(v,lab) in enumerate(STATS):
        y=176+i*176;d.rounded_rectangle([748,y,1152,y+150],28,fill=(255,255,255,16),outline=(255,255,255,44),width=2)
        d.text((784,y+26),v,font=font(58,True),fill=hx(ACCENT));d.text((786,y+102),lab,font=font(21,True),fill=(148,163,184))
    return img
os.makedirs(os.path.join(ROOT,"assets"),exist_ok=True)
frame(0.25).save(os.path.join(ROOT,"assets","print.png"))
frames=[frame(i/12) for i in range(12)]
frames[0].save(os.path.join(ROOT,"assets","demo.gif"),save_all=True,append_images=frames[1:],duration=140,loop=0)
print("wrote assets/print.png assets/demo.gif")
