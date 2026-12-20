"""Browser smoke test against an isolated Firebase/Puter fixture.

Run in this repository with Python Playwright + Chromium and a local web server
serving public/ on 8740. No live credentials, provider calls or cloud writes.
"""
import json, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

origin = "http://localhost:8740"
# Fixture starts with unrelated saved study data and a completed Java topic.
remote = {"owner":"fixture-user", "revision":0, "records":{"d:5-1-0":True,"x:fixture-sentinel":{"keep":"unchanged"}}}
fixture = """window.missionAccount = {displayName:'Test Student'};
window.accountFetch=async(_,opts={})=>fetch('/test-progress',{method:opts.method||'GET',body:opts.body,headers:{'Content-Type':'application/json'}});
window.watchTimer=async()=>{};
const script=document.createElement('script');script.src='/tracker.js?v=stopwatch1';
script.onload=()=>{document.querySelector('#gate').hidden=true;document.querySelector('#tracker').hidden=false};document.body.append(script);"""
# Known answers are fixtures, never sent to real AI and never included in production.
puter = """window.__aiCalls=[]; window.__aiScenario='ok'; window.puter={
auth:{isSignedIn:()=>true,signIn:async()=>{},signOut:async()=>{}},ai:{chat:async(messages,opts)=>{
 const p=messages.at(-1).content;window.__aiCalls.push({p,model:opts.model,stream:opts.stream});
 const topic='Review OOP principles';
 if(window.__aiScenario==='quota')throw {error:{code:'usage_limit',message:'Fixture usage limit'}};
 if(window.__aiScenario==='never')return new Promise(()=>{});
 if(window.__aiScenario==='unavailable'&&opts.model==='gpt-6-luna')throw {error:{code:'model_not_found'}};
 const pack={summary:'OOP organizes programs into classes and objects. Inheritance supports reuse.',
 notes:'Classes contain methods and data.',
 cards:[{q:'What is inheritance?',a:'A class derives accessible members from another class.',topic},{q:'What is abstraction?',a:'Hiding implementation details.',topic}],
 quiz:[{q:'Which keyword extends a class?',type:'mcq',options:['extends','implements'],answer:'extends',explanation:'extends declares a superclass.',topic},{q:'What is abstraction?',type:'short',options:[],answer:'Hiding implementation details.',explanation:'Abstraction exposes essentials.',topic}],
 map:[{from:'Class',relation:'extends',to:'Superclass'}]};
 const keys=p.match(/ONLY these keys in this order: ([a-z, ]+)\\./)?.[1]?.split(', ')||[];
 let v=p.includes('Evaluate this')?'Understanding: 80/100. Good explanation. Include examples.':JSON.stringify(Object.fromEntries(keys.filter(k=>window.__aiScenario!=='partial'||k==='summary').map(k=>[k,pack[k]])));
 await new Promise(r=>setTimeout(r,75));
 return {message:{content:v}};
}}};"""

def routes(page, stale_tracker=False):
    def route_progress(route):
        global remote
        req=route.request
        if req.method=="POST":
            b=req.post_data_json
            if b["owner"]!=remote["owner"]:return route.fulfill(status=403)
            if b["revision"]!=remote["revision"]:return route.fulfill(status=409)
            remote["records"].update(b["patch"]);remote["revision"]+=1
            return route.fulfill(json={"revision":remote["revision"]})
        return route.fulfill(json=remote)
    page.route("**/login.js*",lambda r:r.fulfill(content_type="application/javascript",body=fixture))
    page.route("**/test-progress",route_progress)
    page.route("https://**",lambda r:r.abort())
    page.add_init_script(puter)
    if stale_tracker:
        # Reproduce the exact symptom: new sidebar with a renderer that has
        # no tab-16 branch, such as the URL cached before Revision Hub shipped.
        tracker = Path("public/tracker.js").read_text()
        old = " if(tab===16 && window.RevisionHub){window.RevisionHub.mount($('#view'));wsLiveUpdate();return}"
        assert old in tracker
        page.route("**/tracker.js*", lambda r:r.fulfill(content_type="application/javascript",body=tracker.replace(old,"")))

def open_page(context, stale_tracker=False):
    page=context.new_page();errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    routes(page, stale_tracker);page.goto(origin,wait_until="domcontentloaded")
    page.wait_for_function("typeof ready!=='undefined' && ready")
    return page,errors

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"),headless=True,args=["--no-sandbox"])
    desktop=browser.new_context(viewport={"width":1440,"height":1000},color_scheme="dark")
    page,errors=open_page(desktop)
    before=time.perf_counter();page.locator('#workspace-nav button',has_text='Revision Hub').click()
    expect(page.locator('#revision-hub h1')).to_have_text('Revision Hub')
    print("Hub paint (local fixture): %.0f ms"%((time.perf_counter()-before)*1000),flush=True)
    page.screenshot(path="/tmp/revision-overview.png",full_page=True)
    page.get_by_role('button',name='Start revision',exact=True).click()
    page.locator('#revision-hub [data-action=subject][data-id="5"]').click()
    page.locator('#revision-hub [data-action=chapter][data-id="1"]').click()
    page.get_by_role('button',name='Completed topics',exact=True).click()
    assert page.locator('[data-field=topic][value="0"]').is_checked()
    page.get_by_role('button',name='Continue',exact=True).click()
    page.get_by_role('button',name='Continue',exact=True).click()
    page.locator('[data-field=material][value=map]').check()
    page.get_by_role('button',name='Generate my revision').click()
    expect(page.get_by_text('Revision ready.',exact=False)).to_be_visible(timeout=15000)
    expect(page.locator('#revision-hub h1')).to_have_text('Object-oriented Java')
    assert page.evaluate("window.__aiCalls.length")==1
    expect(page.get_by_text('OOP organizes programs',exact=False).first).to_be_visible()
    assert page.locator('.rh-edge').count()==1
    print("Verified complete generation: one non-streaming fixture request / 5 sections.",flush=True)
    page.screenshot(path="/tmp/revision-generated.png",full_page=True)
    page.get_by_role('button',name='Study flashcards (2)').click()
    expect(page.locator('.rh-face.front strong')).to_have_text('What is inheritance?')
    page.locator('[data-action=flip]').click();expect(page.locator('.rh-flip')).to_have_class('rh-flip flipped')
    page.get_by_role('button',name='Good',exact=True).click()
    page.locator('[data-action=flip]').click();page.get_by_role('button',name='Again',exact=True).click()
    expect(page.get_by_text('Flashcard practice complete.',exact=False)).to_be_visible()
    assert page.evaluate("Object.keys(extras()).filter(k=>k.startsWith('rh-card-')).length")==2
    page.get_by_role('button',name='Continue last revision').click()
    page.get_by_role('button',name='Test yourself (2)').click()
    page.get_by_role('button',name='implements',exact=True).click();page.get_by_role('button',name='Check answer',exact=True).click()
    expect(page.get_by_text('Needs practice',exact=True)).to_be_visible()
    page.get_by_role('button',name='Next question',exact=True).click()
    page.locator('[data-field=quizAnswer]').fill('Hiding implementation details.')
    page.get_by_role('button',name='Check answer',exact=True).click()
    page.get_by_role('button',name='See results',exact=True).click()
    expect(page.get_by_text('50%',exact=True)).to_be_visible()
    page.get_by_role('button',name='Mistake notebook',exact=True).click()
    expect(page.get_by_text('Your answer: implements')).to_be_visible()
    page.get_by_role('button',name='Practice again',exact=True).click()
    page.get_by_role('button',name='extends',exact=True).click();page.get_by_role('button',name='Check answer',exact=True).click()
    page.get_by_role('button',name='See results',exact=True).click()
    expect(page.get_by_text('100%',exact=True)).to_be_visible()
    page.get_by_role('button',name='Mistake notebook',exact=True).click()
    expect(page.get_by_text('Resolved',exact=True)).to_be_visible()
    page.get_by_role('button',name='Brain dump',exact=True).click()
    page.locator('[data-field=tutorTopic]').fill('OOP')
    page.locator('[data-field=tutorAnswer]').fill('Classes contain methods and data.')
    page.get_by_role('button',name='Get feedback',exact=True).click()
    expect(page.get_by_text('Feedback saved.',exact=True)).to_be_visible()
    page.get_by_role('button',name='Teach AI',exact=True).click()
    page.locator('[data-field=tutorTopic]').fill('Classes')
    page.locator('[data-field=tutorAnswer]').fill('A class is a blueprint.')
    page.get_by_role('button',name='Get feedback',exact=True).click()
    expect(page.get_by_text('Feedback saved.',exact=True)).to_be_visible()
    page.get_by_role('button',name='Exam mode',exact=True).click()
    expect(page.locator('#revision-hub h1')).to_have_text('Exam mode')
    expect(page.get_by_text('Priority subjects',exact=True)).to_be_visible()
    # Both timer modes finish via the existing tracker path.
    for mode in ['stopwatch','countdown']:
        page.evaluate("go(4)"); page.evaluate(f"forestSetMode('{mode}');forestToggle()")
        page.wait_for_timeout(1160);page.evaluate("forestFinish()")
        expect(page.locator('#rh-session-prompt')).to_be_visible()
        page.locator('#rh-session-prompt [data-session=skip]').click()
    page.evaluate("go(16)")
    page.get_by_role('button',name='My revisions',exact=True).click()
    expect(page.get_by_text('Object-oriented Java',exact=True).first).to_be_visible()
    page.wait_for_function("Object.keys(pending).length===0")
    assert remote['records']['x:fixture-sentinel']=={"keep":"unchanged"}
    assert remote['records']['d:5-1-0'] is True
    assert len([k for k in remote['records'] if k.startswith('x:session-')])==2
    calls=page.evaluate("window.__aiCalls.length")
    page.get_by_role('button',name='Overview',exact=True).click()
    page.get_by_role('button',name='Continue last revision').click()
    assert page.evaluate("window.__aiCalls.length")==calls
    print("Verified flashcard rating/schedule, 50% quiz, mistake retry 100%, tutor modes, exam mode, both timer saves, cached access and unrelated records.",flush=True)
    # A new context simulates a second device. Mock database persists.
    mobile=browser.new_context(viewport={"width":390,"height":844},color_scheme="light",is_mobile=True,has_touch=True)
    mp,me=open_page(mobile);mp.evaluate("go(16)")
    expect(mp.get_by_text('Continue last revision',exact=True)).to_be_visible()
    assert mp.evaluate("window.__aiCalls.length")==0
    mp.screenshot(path="/tmp/revision-mobile.png",full_page=True)
    assert mp.evaluate("document.documentElement.scrollWidth<=innerWidth")
    mp.get_by_role('button',name='Continue last revision').click()
    expect(mp.get_by_text('OOP organizes programs',exact=False).first).to_be_visible()
    assert mp.evaluate("window.__aiCalls.length")==0
    print("Verified second-context reload, mobile light theme, cached set, no horizontal overflow.",flush=True)
    # A mobile browser can zoom out to accommodate overflowing content, making
    # scrollWidth <= innerWidth falsely pass. Compare to the actual viewport
    # configured by the browser and check individual content rectangles.
    def check_phone(p,width,area=""):
        dimensions=p.evaluate("""() => {
            const rect=(s)=>{const r=document.querySelector(s).getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}};
            return {inner:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,
              scale:visualViewport?.scale, hub:rect('#revision-hub'), topbar:rect('.ws-topbar'),
              tabs:[...document.querySelectorAll('.rh-tabs button')].map(b=>{const r=b.getBoundingClientRect();return {left:r.left,right:r.right,height:r.height}})};
        }""")
        assert abs(dimensions['inner']-width)<=1, (width,area,dimensions)
        assert dimensions['scroll']<=width+1, (width,area,dimensions)
        assert abs(dimensions['scale']-1)<.03, (width,area,dimensions)
        assert dimensions['hub']['left']>=0 and dimensions['hub']['right']<=width+1, (width,area,dimensions)
        assert dimensions['topbar']['width']>=width-1, (width,area,dimensions)
        assert len(dimensions['tabs'])==6
        assert all(x['left']>=0 and x['right']<=width+1 for x in dimensions['tabs']), (width,area,dimensions)
        if width<=760:assert all(x['height']>=44 for x in dimensions['tabs'])
    mp.get_by_role('button',name='Overview',exact=True).click()
    for width in [320,360,390,412,430,540,768]:
        mp.set_viewport_size({"width":width,"height":900})
        check_phone(mp,width,"overview light")
    mp.set_viewport_size({"width":390,"height":844})
    mp.emulate_media(color_scheme="dark")
    mp.screenshot(path="/tmp/revision-mobile-dark.png",full_page=True)
    for name in ['My revisions','Mistake notebook','Exam mode','Brain dump','Teach AI','Overview']:
        mp.get_by_role('button',name=name,exact=True).first.click()
        check_phone(mp,390,name+" dark")
    mp.get_by_role('button',name='Start revision',exact=True).click()
    check_phone(mp,390,"wizard")
    mp.locator('#revision-hub [data-action=subject][data-id="5"]').click()
    check_phone(mp,390,"chapter")
    mp.locator('#revision-hub [data-action=chapter][data-id="1"]').click()
    check_phone(mp,390,"topics")
    mp.get_by_role('button',name='My revisions',exact=True).click()
    mp.get_by_role('button',name='Open',exact=True).first.click()
    check_phone(mp,390,"cached material")
    mp.get_by_role('button',name='Study flashcards (2)').click()
    check_phone(mp,390,"flashcards")
    mp.get_by_role('button',name='My revisions',exact=True).click()
    mp.get_by_role('button',name='Open',exact=True).first.click()
    mp.get_by_role('button',name='Test yourself (2)').click()
    check_phone(mp,390,"quiz")
    print("PASS: mobile 320–768px, real viewport width and scale, all six tabs visible, no page zoom or clipping; dark/light and wizard, material, flashcard, quiz layouts.",flush=True)
    assert not errors, errors
    assert not me, me
    print("PASS: no uncaught browser errors.",flush=True)
    # Regression: stale tracker route fallback must mount the correct hub
    # every time, and still allow switching safely back to Dashboard.
    old_context=browser.new_context(viewport={"width":1440,"height":900},color_scheme="dark")
    old,oe=open_page(old_context,stale_tracker=True)
    hub=old.locator('#workspace-nav button',has_text='Revision Hub')
    hub.click()
    expect(old.locator('#revision-hub h1')).to_have_text('Revision Hub')
    expect(old.locator('#ws-page-label')).to_have_text('Revision Hub')
    expect(old.locator('#dashboard-nepal-time')).to_have_count(0)
    old.evaluate("render()")
    expect(old.locator('#revision-hub h1')).to_have_text('Revision Hub')
    old.locator('#workspace-nav button',has_text='Dashboard').click()
    expect(old.locator('#dashboard-nepal-time')).to_be_visible()
    hub.click()
    expect(old.locator('#revision-hub h1')).to_have_text('Revision Hub')
    assert not oe, oe
    print("PASS: cached old tracker + new sidebar opens Revision Hub on repeated navigation and rerender, never Dashboard.",flush=True)
    # Regression: new mobile revision with a provider usage failure, partial
    # response, then successful resume of the missing sections.
    mp.get_by_role('button',name='Overview',exact=True).click()
    mp.get_by_role('button',name='Start revision',exact=True).click()
    mp.locator('#revision-hub [data-action=subject][data-id="5"]').click()
    mp.locator('#revision-hub [data-action=chapter][data-id="1"]').click()
    mp.get_by_role('button',name='Completed topics',exact=True).click()
    mp.locator('[data-field=notes]').fill('Retry fixture additional notes')
    mp.get_by_role('button',name='Continue',exact=True).click()
    mp.get_by_role('button',name='Continue',exact=True).click()
    mp.evaluate("window.__aiScenario='quota'")
    mp.get_by_role('button',name='Generate my revision').click()
    expect(mp.locator('.rh-ai-error')).to_contain_text('Puter usage limit')
    expect(mp.get_by_role('button',name='Resume generation')).to_be_visible()
    assert mp.evaluate("window.__aiCalls.length")==1
    check_phone(mp,390,"quota recovery")
    mp.screenshot(path="/tmp/revision-error.png",full_page=True)
    mp.evaluate("window.__aiScenario='partial'")
    mp.get_by_role('button',name='Try Gemini').click()
    expect(mp.locator('.rh-ai-error')).to_contain_text('Usable sections are saved')
    expect(mp.locator('.rh-recovery .rh-chip')).to_contain_text('1/')
    assert mp.evaluate("window.__aiCalls.at(-1).model")=='gemini-3.5-flash-lite'
    mp.evaluate("window.__aiScenario='never'")
    mp.get_by_role('button',name='Resume generation').click()
    expect(mp.locator('[data-status]')).to_contain_text('Generating')
    mp.get_by_role('button',name='Cancel',exact=True).click()
    expect(mp.locator('.rh-ai-error')).to_contain_text('Generation stopped')
    mp.evaluate("window.__aiScenario='unavailable'")
    mp.get_by_role('button',name='Resume generation').click()
    expect(mp.get_by_text('Revision ready.',exact=False)).to_be_visible(timeout=15000)
    assert mp.evaluate("window.__aiCalls.at(-1).model")=='gemini-3.5-flash-lite'
    assert 'summary' not in mp.evaluate("window.__aiCalls.at(-1).p").split('ONLY these keys in this order: ')[1].split('.')[0]
    expect(mp.locator('.rh-recovery')).to_have_count(0)
    assert not me, me
    print("PASS: mobile quota error, visible resume and Gemini retry, partial save, cancel, fallback and missing-only resume.",flush=True)
    browser.close()



