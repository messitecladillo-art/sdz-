"""Low-detail, render-only street context for eye-level views. Omitted from the campus GLB and plan."""
from campus import *
from random import Random
R=Random(1996)
def block(x,y,w,d,n,a):
    c=R.choice(['#B3AC9E','#A6A4A0','#D0C4AF','#CAC9C1','#C4BFB9','#BBA391','#DBD2C4'])
    tint='#7F7972';sill='#C5C2BA';dark='#7E898F'
    with at(x,y,-.75,a):
        z=n*3.12
        box(0,0,0,w,d,z,c)
        box(0,0,z,w+.67,d+.74,.48,sill)
        box(w*.24,0,z+.47,6.33,5.4,2.13,c)
        for face in (0,1,2,3):
            with at(0,0,0,90*face):
                u,v=(w,d) if face%2==0 else (d,w)
                count=max(2,int(u/3.7))
                if face in (0,2):
                    for j in range(n):
                        if j%2==0:box(0,v/2+.035,j*3.12,u+.18,.25,.14,tint)
                        for i in range(count):
                            xx=((i+.5)/count-.5)*(u-1)
                            box(xx,v/2+.033,j*3.12+1.13,2.45,.14,1.54,R.choice(['#7F8C92','#87959A','#7C898F','#9DA4A0']))
                            if (i//2)%2==0 and j>0:
                                box(xx,v/2+.39,3.12*j+.67,2.93,.92,.36,sill)
                                box(xx,v/2+.8,3.12*j+.92,2.85,.07,.45,dark)
                else:
                    for k in range(2):
                        box((k*2-1)*u*.28,v/2,z*.14,.95,.2,z*.86,dark)
                    for j in range(n):box(0,v/2+.09,j*3.12,u,.29,.52,c)
        if n<=7:
            col=R.choice(['#8F776A','#885D50','#65707C','#717B80'])
            for s in [-1,1]:
                poly([(-w/2,-d*.53*s,z+.45),(w/2,-d*.53*s,z+.45),(w/2-.85,0,z+2.4),(-w/2+.85,0,z+2.4)],col)
                poly([(w/2*s,d*.53,z+.45),(w/2*s,-d*.53,z+.45),((w/2-.85)*s,0,z+2.4)],col)
def build():
    R.seed(1996);group('09 街景远景｜非测绘 · 周边城市衬景')
    # Keep the ground beneath the sunken pond clear.
    for x,y,w,d in [(-386,213,780,1800),(583,213,900,1800),(68,-229,128,900),(68,780,128,900)]:
        box(x,y,-4.2,w,d,3.33,'#909894')
    for i in range(-1,11):
        block(-56.5,41+i*42,32,22,R.choice([4,5,5,6,7]),-90)
        block(2+i*36,-13,32,18,R.choice([3,4,5,6]),0)
        block(2+i*36,409+i*5.4,32,19,R.choice([3,4,5,6]),188.5)
        block(365-max(0,i-4)*6.9,26+i*42,34,18,R.choice([6,9,6,7,6]),90)
    for i in range(-1,8):
        block(-104,66*i,42,19,R.choice([9,11,14,7,10]),-90)
        block(i*68,-78,51,20,R.choice([9,11,14,7,10]),0)
        block(430,44*i,36,23,R.choice([8,9,12,14,19]),90)

