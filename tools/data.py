"""Writes js/data.js, the starting menu (US dollars). The live copy is edited in /admin."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
L=lambda e,a:{'en':e,'ar':a}
M=[]
def m(id,cat,en,ar,price,den='',dar='',img=None):
    M.append(dict(id=id,cat=cat,name=L(en,ar),desc=L(den,dar),price=price,opts=None,img=f'img/m/{img}.webp' if img else '',badge='',best=False,hidden=False,soldout=False))
k='kilo'
m('tray',k,'Tray of Happiness','صينية السعادة',33,'1 kg wings and 1 kg shrimp, with fries and a soft drink','كيلو جوانح وكيلو قريدس، مع بطاطا ومشروب','tray')
m('wings1',k,'Wings, 1 kg','جوانح، كيلو',14,'Secret sauce, garlic, BBQ, fries and a soft drink','صوص سرّي، توم، باربكيو، بطاطا ومشروب','wings')
m('wings15',k,'Wings, 1.5 kg','جوانح، كيلو ونص',20.9,'Garlic, BBQ sauce, fries and a soft drink','توم، صوص باربكيو، بطاطا ومشروب','wings')
m('wingsspicy',k,'Spicy wings, 1 kg','جوانح حرّة، كيلو',14,img='wings')
m('wingsbbq',k,'BBQ wings, 1 kg','جوانح باربكيو، كيلو',14,img='bbqwings')
m('wingsbuffalo',k,'Buffalo wings, 1 kg','جوانح بافلو، كيلو',14)
m('shrimphalf',k,'Shrimp, ½ kg','قريدس، نص كيلو',12,'Cocktail sauce and a soft drink','صوص كوكتيل ومشروب','shrimp')
m('shrimp1',k,'Shrimp, 1 kg','قريدس، كيلو',24,'Fries, cocktail sauce and a soft drink','بطاطا، صوص كوكتيل ومشروب','shrimp')
m('shrimpspicy',k,'Spicy shrimp, 1 kg','قريدس حرّ، كيلو',24)
m('makanek',k,'Makanek, ½ kg','مقانق، نص كيلو',17,'Iceberg and mayo sauce','خس آيسبرغ وصوص مايونيز')
m('riyash',k,'Riyash','ريش',30,img='riyash')
m('seafood',k,'Seafood','سي فود',30)
b='burgers'
m('swiss',b,'Swiss Mushroom','سويس مشروم',9,'Beef, mushroom, onion, mozzarella, mayo','لحمة، فطر، بصل، موزاريلا، مايونيز','swiss')
m('lebanese',b,'Lebanese','لبناني',6.5,'Beef, fries inside, coleslaw, ketchup','لحمة، بطاطا جوّا، كول سلو، كاتشب','lebanese')
m('messy',b,'Messy','ميسي',8,'Beef, cheddar, caramelized onion, lettuce, mayo, cocktail','لحمة، شيدر، بصل مكرمل، خس، مايونيز، كوكتيل','messy')
m('juicy',b,'Juice','جوسي',8,'Beef, mozzarella, jalapeño, BBQ, lettuce, tomato, mayo, cocktail','لحمة، موزاريلا، هالابينو، باربكيو، خس، بندورة، مايونيز، كوكتيل','juice')
m('nashville',b,'Nashville Hot Chicken','ناشفيل هوت تشيكن',10,img='nashville')
m('patty',b,'Chicken Patty','تشيكن باتي',8.5,'Chicken patty, lettuce, mayo, cocktail','تشيكن باتي، خس، مايونيز، كوكتيل','chpatty')
m('grilled',b,'Grilled Chicken','دجاج مشوي',7,'Grilled chicken, lettuce, mayo, cocktail','دجاج مشوي، خس، مايونيز، كوكتيل','grilled')
m('bbq',b,'BBQ','باربكيو',7.5,'Beef, mozzarella, BBQ, lettuce, tomato, mayo','لحمة، موزاريلا، باربكيو، خس، بندورة، مايونيز','bbq')
m('american',b,'American','أميركان',7.5,'Beef, cheddar, onion, lettuce, tomato, mayo','لحمة، شيدر، بصل، خس، بندورة، مايونيز','american')
m('cheese',b,'Cheese','تشيز',7.5,img='cheese')
m('spicy',b,'Spicy','سبايسي',8,img='spicy')
s='sides'
m('mix',s,'Mixed appetizers','تشكيلة مقبّلات',12,'Onion rings, cheddar balls, curly fries, mozzarella sticks','حلقات بصل، كرات شيدر، بطاطا كيرلي، أصابع موزاريلا','platter')
m('fries',s,'Fries box','علبة بطاطا',3,img='fries')
m('curly',s,'Curly fries','بطاطا كيرلي',5,img='curly')
m('wedges',s,'Wedges','بطاطا ودجز',5,img='wedges')
m('rings',s,'Onion rings','حلقات بصل',5,img='rings')
m('sticks',s,'Mozzarella sticks','أصابع موزاريلا',6,img='sticks')
m('balls',s,'Cheddar balls','كرات شيدر',6,img='balls')
m('mini',s,'Mini potato','ميني بطاطا',6)
m('harra',s,'Batata harra','بطاطا حرّة',6)
g='salads'
m('fattoush',g,'Fattoush','فتوش',6); m('tabbouleh',g,'Tabbouleh','تبولة',6); m('rocca',g,'Rocca salad','سلطة روكا',6); m('arabic',g,'Arabic salad','سلطة عربية',5)
d='drinks'
m('soft',d,'Soft drink','مشروب غازي',1.5); m('water',d,'Water','مي',1); m('sparkling',d,'Sparkling water','مي فوّارة',2); m('icedtea',d,'Iced tea','آيس تي',2); m('icedcoffee',d,'Iced coffee','آيس كوفي',2)
m('shisha',d,'Shisha','أرغيلة',12)
C=[('kilo','By the kilo','بالكيلو'),('burgers','Burgers','برغر'),('sides','Fried things','مقالي'),('salads','Salads','سلطات'),('drinks','Drinks and shisha','مشروبات وأرغيلة')]
def br(id,en,ar,sen,sar,ph,map,ph2=''): return dict(id=id,name=L(en,ar),street=L(sen,sar),phone=ph,phone2=ph2,map=map)
B=[br('monot','Monot','مونو','Monot Street, Beirut','شارع مونو، بيروت','71 269 566','https://share.google/N6n7sUyI0MMJipxE0'),
   br('batroun','Batroun','البترون','Batroun','البترون','70 446 044','https://www.google.com/maps/search/?api=1&query=Boo+Burger+Batroun'),
   br('saida','Saida','صيدا','Saida','صيدا','81 834 073','https://www.google.com/maps/search/?api=1&query=Boo+Burger+Saida','76 634 621')]
D=dict(cats=[dict(id=a,en=e,ar=r) for a,e,r in C],menu=M,offers=[],info=dict(insta='booburger.lb',branches=B,rate=90000,announce=dict(on=False,en='',ar=''),closed=dict(on=False,en='',ar=''),delivery=L('','')))
open('js/data.js','w').write('/* Boo Burger: starting menu, prices in US dollars. The live copy is edited in /admin. */\nwindow.BOO='+json.dumps(D,ensure_ascii=False,indent=0)+';\n'); print(len(M))
