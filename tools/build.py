"""Builds the pages. Run after editing: python3 tools/build.py. Raise V when css or js change."""
import os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=2; SITE='https://booburgerdemo.vercel.app/'
e=lambda s:html.escape(s,quote=True)
def T(tag,en,ar,cls='',x=''): return f'<{tag}{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}{" "+x if x else ""} data-en="{e(en)}" data-ar="{e(ar)}">{html.escape(en)}</{tag}>'
S=lambda en,ar:T('span',en,ar)
BELL='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 23.500h24M6.500 20.500a9.500 9.500 0 0 1 19 0zM16 11V7.500M13 7.500h6" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>'
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.7.5-.1 1.500-.6 1.800-1.200s.2-1.100.1-1.200-.2-.2-.4-.3z"/></svg>'
SND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
SOC=(('Instagram','https://www.instagram.com/booburger.lb/','data-ig'),('TikTok','https://www.tiktok.com/@booburgerlb',''),('Facebook','https://www.facebook.com/Booburger.lb',''))
def page(path,title,desc,body,cur='',plain=False,noindex=False,cls=''):
    R='../' if path.count('/') else ''
    if path=='404.html': R='/'
    nav=''.join(f'<a href="{R}{h}"{" aria-current=page" if cur==h else ""}>{S(en,ar)}</a>' for h,en,ar in (('menu/','Menu','المنيو'),('thestory/','The walk','المشوار'),('#branches','Branches','الفروع')))
    head=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" data-r="{R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path.replace("index.html","")}">'}
<meta name="theme-color" content="#14130e">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}img/og.jpg"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="{R}fonts/caprasimo.woff2" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('boo-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}}}catch(e){{}}}})(document.documentElement);window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}}</script>
</head>
<body class="{cls}">
'''
    top='' if plain else f'''<a class="skip" href="#main">{S('Skip to the page','روح عالصفحة')}</a>
<header class="awn" id="awn"><div class="awi">
<a class="brand" href="{R or './'}"><img src="{R}img/logo.webp" alt="" width="44" height="44"><b>Boo Burger</b></a>
<nav class="nav">{nav}</nav>
<div class="awr"><button type="button" class="lang" id="lang" aria-label="العربية">عربي</button><button type="button" class="more" id="more" aria-expanded="false" aria-controls="drop"><i></i><i></i><span class="vh">{S('Open the links','افتح الروابط')}</span></button></div>
</div><div class="drop" id="drop" inert><div>{nav}<a href="{R}order/">{S('Your order','طلبك')}</a></div></div></header>
<p class="note" data-lv-annc hidden></p><p class="note red" data-lv-closed hidden></p>
'''
    end='' if plain else f'''<footer class="foot"><div class="wrap">
<a class="brand" href="{R or './'}"><img src="{R}img/logo.webp" alt="" width="64" height="64" loading="lazy"><b>Boo Burger</b></a>
<div class="fl">{''.join(f'<a href="{u}" target="_blank" rel="noopener" {x}>{n}</a>' for n,u,x in SOC)}</div>
<a class="btn" href="{R}menu/">{S('Order now','اطلب هلّق')}</a>
<p>{S('Monot, Batroun and Saida. Open 24 hours, every day.','مونو، البترون وصيدا. فاتحين 24 ساعة، كل يوم.')}</p>
</div></footer>
<div class="wa" id="wa"><div class="wal" id="wal" inert></div><button type="button" class="wab" id="wab" aria-expanded="false" aria-controls="wal">{WA}<span class="vh">WhatsApp</span></button></div>
<a class="bell" id="bell" href="{R}menu/">{BELL}<span></span></a>
<div class="shout" id="shout" hidden><video playsinline preload="none" poster="{R}img/shout0.webp" src="{R}video/shout.mp4"></video><p>{S('Tray of','صينية')}<br>{S('Happiness!','السعادة!')}</p></div>
<p class="vh" id="say" aria-live="polite"></p>
'''
    foot=f'''<script src="{R}js/data.js?v={V}"></script>
<script src="{R}js/live.js?v={V}" data-site="booburger"></script>
<script src="{R}js/app.js?v={V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path) or '.',exist_ok=True); open(path,'w').write(head+top+f'<main id="main">{body}</main>\n'+end+foot)

home=f'''
<section class="hero"><div class="wrap">
<div class="hv" id="hv"><video id="hvid" muted playsinline preload="auto" poster="img/shout0.webp" src="video/shout.mp4" aria-label="Ibrahim lands the tray on the counter and shouts"></video><button type="button" class="snd" id="snd">{SND}{S('Hear the shout','اسمع الصرخة')}</button></div>
<div class="hc">{T('h1','A kilo of wings, a kilo of shrimp, one loud tray.','كيلو جوانح، كيلو قريدس، وصرخة.')}
<p>{S('The Tray of Happiness is ','صينية السعادة ')}<b class="pr" data-price="tray">$33</b>{S(', with fries and a soft drink. In Monot, Batroun and Saida, open 24 hours.','، مع بطاطا ومشروب. بمونو، البترون وصيدا، فاتحين 24 ساعة.')}</p>
<div class="cta"><a class="btn big" href="menu/">{S('Order now','اطلب هلّق')}</a></div></div>
</div></section>

<section class="offers" data-lv-offers hidden><div class="wrap">{T('h2','Today’s offers','عروض اليوم')}<div class="ofl" data-lv-list></div></div></section>

<section class="who"><div class="wrap">
<div class="wq rv">{T('h2','Who’s eating?','مين عم ياكل؟')}<div class="wop" id="wop" role="radiogroup" aria-label="Who is eating"></div></div>
<div class="wt rv" id="wt"></div>
</div></section>

<section class="kilo"><div class="kh wrap">{T('h2','Meat, wings and shrimp by the kilo','لحمة، جوانح وقريدس بالكيلو','rv')}</div><div class="kg" id="kg"></div></section>

<section class="fac"><div class="fa rv"><p id="fa"></p></div><div class="arches" id="arches"></div>
<div class="wrap c rv"><a class="btn dk" href="menu/#burgers">{S('All the burgers','كل البرغر')}</a></div></section>

<section class="walk"><div class="wv"><video muted loop playsinline preload="none" data-play poster="img/walk2.webp" src="video/walk.mp4"></video></div>
<div class="wrap rv">{T('h2','Ibrahim walked from Beirut to Saida.','إبراهيم مشي من بيروت لصيدا.')}
<p>{S('The Saida branch was opening, so he went there on foot. People joined him the whole way.','كان فرع صيدا عم يفتح، فراح لهونيك عإجريه. والعالم لحقتو كل الطريق.')}</p>
<a class="btn lm" href="thestory/">{S('See the walk','شوف المشوار')}</a></div></section>

<section class="brs" id="branches"><div class="wrap">
<div class="bv rv"><video muted loop playsinline preload="none" data-play poster="img/place.webp" src="video/place.mp4"></video></div>
<div class="bl">{T('h2','Hungry at 4 AM? We’re open.','جوعان الساعة 4 الصبح؟ فاتحين.','rv')}<div id="brs"></div></div>
</div></section>
'''
page('index.html','Boo Burger | Burgers, wings and shrimp by the kilo in Monot, Batroun and Saida','Kilo wings from $14, burgers from $6.50 and the $33 Tray of Happiness. Open 24 hours in Monot, Batroun and Saida. Order on WhatsApp.',home,cls='home')

menu=f'''
<h1 class="vh">{S('Boo Burger menu','منيو بو برغر')}</h1>
<div class="mn"><div class="win" id="win"><div class="wph" id="wph"></div>
<button type="button" class="ix" id="ix" aria-expanded="false" aria-controls="ixl"><span></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<div class="ixl" id="ixl"></div></div>
<div class="ml" id="ml"></div></div>
'''
page('menu/index.html','Menu and prices | Boo Burger, Lebanon','The full Boo Burger menu with prices: wings and shrimp by the kilo, burgers, fries, salads, drinks and shisha. Order on WhatsApp, day or night.',menu,'menu/',cls='mpage')

order=f'''
<div class="ord"><h1 class="vh">{S('Your order','طلبك')}</h1>
<div class="emp" id="emp" hidden>{T('h2','Nothing on the tray yet.','الصينية بعدها فاضية.')}<a class="btn big" href="../menu/">{S('Open the menu','افتح المنيو')}</a></div>
<form class="tick" id="tick" hidden novalidate>
<div class="tkh"><b>Boo Burger</b><span id="tkt"></span></div>
<div id="lines"></div><div class="addm" id="addm"></div>
<div class="tot"><span>{S('Total','المجموع')}</span><b class="pr" id="tot"></b><small id="lbp"></small></div>
<fieldset><legend>{S('Which branch?','أي فرع؟')}</legend><div class="chs" id="bpk"></div></fieldset>
<fieldset><legend>{S('How do you want it?','كيف بدّك ياه؟')}</legend><div class="chs">
<label><input type="radio" name="t" value="delivery" checked><span>{S('Delivery','توصيل')}</span></label><label><input type="radio" name="t" value="pickup"><span>{S('Pickup','باخدو أنا')}</span></label><label><input type="radio" name="t" value="table"><span>{S('At my table','عالطاولة')}</span></label></div></fieldset>
<p class="dn" id="dn">{S('The branch tells you the delivery fee and time for your area on WhatsApp, before they start cooking.','الفرع بيخبّرك كلفة التوصيل والوقت لمنطقتك عالواتساب، قبل ما يبلّشوا.')} <span data-lv-delivery hidden></span></p>
<label class="fd"><span data-en="Name" data-ar="الاسم">Name</span><input name="n" autocomplete="name"></label>
<label class="fd" id="af"><span data-en="Area and address" data-ar="المنطقة والعنوان">Area and address</span><input name="a" autocomplete="street-address"></label>
<label class="fd" id="tf" hidden><span data-en="Table number" data-ar="رقم الطاولة">Table number</span><input name="tn" inputmode="numeric"></label>
<label class="fd"><span data-en="Notes (optional)" data-ar="ملاحظات (إذا في)">Notes (optional)</span><textarea name="o" rows="2"></textarea></label>
<p class="err" id="err" role="alert"></p>
<button class="btn big send" id="send">{BELL}{S('Send on WhatsApp','ابعت عالواتساب')}</button>
<p class="cod">{S('Pay cash when you get it.','بتدفع كاش وقت يوصل.')}</p>
</form></div>
'''
page('order/index.html','Your order | Boo Burger','Send your Boo Burger order on WhatsApp to Monot, Batroun or Saida.',order,cls='opage',noindex=True)

st=lambda i,en,ar:f'<figure class="rv"><img src="../img/walk{i}.webp" alt="" loading="lazy" width="1280" height="720"><figcaption>{S(en,ar)}</figcaption></figure>'
story=f'''
<section class="sth"><video id="full" playsinline preload="none" poster="../img/walk1.webp" src="../video/walk-full.mp4"></video><button type="button" class="ply" id="ply"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z" fill="currentColor"/></svg>{S('Watch the film, 1:50','شوف الفيلم، 1:50')}</button></section>
<section class="stc"><div class="wrap">{T('h1','He could have driven.','كان فيه يروح بالسيارة.','rv')}
<p class="rv">{S('Boo Burger was opening in Saida. Ibrahim Farchoukh, who runs the place, left his car in Monot and started walking.','بو برغر كان عم يفتح بصيدا. إبراهيم فرشوخ، صاحب المحل، ترك سيارتو بمونو وبلّش يمشي.')}</p></div>
<div class="stg">{st(2,'People kept joining him along the highway.','عالأوتوستراد، العالم ضلّت تزيد معو.')}{st(3,'Almost there.','قرّبنا.')}{st(5,'Saida was already waiting outside.','صيدا كانت ناطرة برّا.')}{st(4,'He didn’t walk the last few metres.','آخر كم متر ما مشيهن.')}</div>
<div class="wrap c rv">{T('h2','The Saida branch is open 24 hours now.','فرع صيدا فاتح هلّق 24 ساعة.')}<a class="btn big" href="../menu/">{S('Order now','اطلب هلّق')}</a></div></section>
'''
page('thestory/index.html','Ibrahim’s walk from Beirut to Saida | Boo Burger','When Boo Burger opened in Saida, its owner Ibrahim Farchoukh walked there from Beirut. Watch the film.',story,'thestory/',cls='stpage')
page('inhousemenu/index.html','Menu | Boo Burger','Boo Burger table menu.','<div class="tbl"><header><img src="../img/logo.webp" alt="" width="96" height="96"><p>Boo Burger</p></header><div id="tbl"></div></div>',plain=True,noindex=True,cls='tpage')
page('404.html','Page not found | Boo Burger','This page does not exist.',f'<div class="emp">{T("h1","This page isn’t on the menu.","هالصفحة مش عالمنيو.")}<a class="btn big" href="/menu/">{S("Open the menu","افتح المنيو")}</a></div>',cls='opage',noindex=True)
print('ok')
