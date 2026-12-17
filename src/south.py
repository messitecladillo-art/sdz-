"""South forecourt, the international teaching complex and the tall Wenchang wing."""
from buildings import *
def south():
    group('04 南区｜国际部 · 西立面玻璃门厅')
    with at(162.75,306.8,0,98.5):
        box(0,0,0,49,14.3,1.2,base)
        box(0,-1.75,1.1,47.7,10.75,11.93,'#BAC8CA')
        panel(1,3.71,1.16,23.8,10.15,17,5,'@386369','#698083')
        box(-16.8,1.4,1.04,14.5,11.56,11.8,iv)
        box(-16.8,7.22,1.04,14.48,.1,2.92,base)
        for i in range(9):
            box(-16.8,7.235,4+i*.92,14.56,.05,.025,grout)
        for j in range(3):
            box(0,-6.99,1.32+j*3.6,48,.21,.28,por)
            panel(0,-7.12,2.17+j*3.46,46.55,1.8,19,2)
        for j in range(8):
            x=1.4+j*3.24
            if x<24.7:box(x,6.81,.87,.44,.72,12.04,por)
        box(16,4.8,1.15,16.6,1.9,9.05,'#554D48')
        for j in range(23):box(16,5.91,1.26+j*.39,16.77,.24,.142,'#8B6B53')
        box(15.98,6.19,2.26,12.46,.31,7.05,'#292D2E')
        box(0,.13,12.86,50,15.79,.45,por)
        box(0,.1,13.3,49.7,15.45,.21,roof)
        for k in range(-12,13):box(k*1.94,0,13.5,.075,15.4,.06,base)
        sign('智慧英语课程基地',-16.6,7.33,8.57,10.73,.98,gold)
        sign('Smart English Course Base',-16.6,7.34,7.36,10.45,.59,dark)
        for xx in [-2,2]:
            panel(xx,4.07,1.1,3.93,3.25,3,1,'@22414A',stone)
        stairs(-.8,12.7,0.055,17.61,1.13,5.8,8,'#BBB8AD')
        for k in [-1,1]:
            box(-.8+k*8.9,9.4,.08,.31,6.8,1.32,iv)
    group('04 南区｜国际部 · 北翼')
    with at(201.3,293.45,0,8.5):
        shell(59.8,12.8,5,3.79,'#E4E2D8',4)
        for j in range(4):
            for x in [-25,-13,-1,11,23]:box(x,6.61,4+j*3.78,10.86,.35,.21,silver)
        for i in range(19):
            x=i*2.7-24.3
            box(x,1.71,19.6,2.12,3.2,.35,'#B9CBCE')
    group('04 南区｜文昌苑 · 高层与裙房')
    with at(187.2,370.4,0,8.5):
        # Arcaded dark base with west-facing refectory sign and lighter upper tower.
        box(0,0,.05,56.6,22,7.66,'#585D60')
        for s in [-1,1]:
            with at(0,0,0,0 if s==1 else 180):
                for zz in (1.1,4.49):panel(0,11.02,zz,54.96,2.41,36,2,'@3F545D','#303C41')
                for i in range(23):box(-27.1+i*2.46,11.17,0,.13,.18,7.68,'#373D40')
                for k in range(3):box(0,11.14,3.58+k*.247,56.3,.18,.042,'#748083')
                with at(0,0,0,90):
                    panel(0,28.32,4.24,20.7,2.82,17,2,'@4D6C71','#2D4045')
                    panel(0,28.31,.44,19.8,2.47,16,1,'@32454B',dark)
        with at(0,0,0,90):
            box(0,28.67,2.82,11,.96,.94,'#474345')
            box(0,28.66,.04,6.05,.64,2.87,'@18262C')
            for x in [-5.44,5.44]:box(x,28.71,0,.29,.74,3.49,dark)
            sign('文昌苑食堂',0,29.21,3.34,6.27,.68,'#C8AA6B')
        box(0,0,7.61,57.3,22.74,.4,dark)
        box(0,0,8.01,56.5,21.75,.15,roof)
        # Paired stair towers and horizontal, divided ribbon windows.
        with at(-1.2,-1.0,8.15):
            shell(49.8,15.3,10,3.34,'#DEDFD9',0,aspects=(0,2))
            for side in [-1,1]:
                for x in [-15.58,8.78]:
                    box(x,side*8,0,5.32,1.42,35.2,cool)
                    box(x,side*8,35.2,5.46,1.56,.2,por)
                    for k in range(10):
                        box(x,side*8.737,.99+k*3.34,1.87,.12,1.38,'@45545B')
                        box(x,side*8.815,1.04+k*3.34,.058,.09,1.35,iv)
                box(side*24.97,-1.07,0,1.23,3.34,33.75,'#C3C8C8')
                for j in range(10):
                    box(side*25.64,-.87,j*3.34+.65,.09,1.22,2.42,'@2F4950')
                    for k in range(3):box(side*25.69,-.87,j*3.34+.95+.87*k,.062,1.28,.075,iv)
                for i in [-4,0,4]:
                    box(side*25.08,i+1,0,.36,.17,33.1,stone)
            box(0,.8,34.26,7.95,5.44,2.59,base)
            for j in range(8):
                box(-10+j*3.07,-3,34.25,2.24,3.36,.18,'#4B687C')
    group('04 南区｜玻璃连桥与辅房')
    link(161.2,342.1,4.5,25,5.2,1,95.4)
    with at(220,350,0,8.5):shell(12.6,14.2,3,3.62,'#E5DACA',2)
    link(193.3,350.6,4.25,43,3.81,1,8.5)
    for k in range(5):box(174.3+8*k,347.7+1.19*k,0,.38,.47,4.71,cool)

