"""Isolated authenticated workspace with simulated sync and AI; no live writes."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

origin='http://localhost:8740'
remote={"owner":"planner-test","revision":0,"records":{"d:5-1-0":True,"x:fixture-sentinel":{"keep":"unchanged"}}}
fixture="""window.missionAccount={displayName:'Aashish Test'};
window.accountFetch=async(_,opts={})=>fetch('/test-progress',{method:opts.method||'GET',body:opts.body,headers:{'Content-Type':'application/json'}});
window.watchTimer=async()=>{};
const script=document.createElement('script');script.src='/tracker.js?v=planner1';
script.onload=()=>{document.querySelector('#gate').hidden=true;document.querySelector('#tracker').hidden=false};document.body.append(script);"""
def open_page(ctx):
    page=ctx.new_page(); errors=[]
    page.on('pageerror', lambda e:errors.append(str(e)))
    def sync(route):
        if route.request.method=='POST':
            body=route.request.post_data_json
            if body['revision']!=remote['revision']:return route.fulfill(status=409)
            remote['records'].update(body['patch']);remote['revision']+=1
            return route.fulfill(json={'revision':remote['revision']})
        return route.fulfill(json=remote)
    page.route('**/login.js*',lambda r:r.fulfill(content_type='application/javascript',body=fixture))
    page.route('**/test-progress',sync)
    page.route('https://**',lambda r:r.abort())
    page.add_init_script("""window.puter={auth:{isSignedIn:()=>true},ai:{chat:async()=>{if(window.failAI)throw Error('offline');return {message:{content:'Practice two questions, then review your notes.'}}}}};""")
    page.clock.install(time=__import__('datetime').datetime(2026,12,21,2,0,tzinfo=__import__('datetime').timezone.utc))
    page.goto(origin, wait_until='domcontentloaded')
    page.wait_for_function("typeof ready!=='undefined' && ready")
    return page,errors
def open_planner(page):
    page.evaluate("go(17)")
    expect(page.locator('#study-planner h1')).to_have_text('AI Study Planner')
def check_plan(page):
    assert page.evaluate("""()=>{const p=extras()['sp-day-'+today()].sessions;return p.length>0&&p.every((s,i)=>s.end>s.start&&s.start>=1200&&s.end<=1380&&(!i||p[i-1].end<=s.start))}""")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox'])
    desktop=browser.new_context(viewport={'width':1440,'height':1000},color_scheme='dark')
    page,errors=open_page(desktop)
    page.locator('#workspace-nav button',has_text='AI Study Planner').click()
    expect(page.locator('#study-planner h1')).to_have_text('AI Study Planner')
    check_plan(page)
    page.screenshot(path='/tmp/planner-desktop.png',full_page=True)
    first=page.locator('.sp-session').first
    first.locator('[data-sp=complete]').click()
    expect(page.locator('.sp-session.is-complete')).to_have_count(1)
    page.locator('[data-sp=replan]').click()
    expect(page.locator('.sp-session.is-complete')).to_have_count(1)
    page.locator('.sp-session [data-sp=skip]').first.click()
    expect(page.locator('.sp-badge',has_text='skipped')).to_be_visible()
    page.locator('.sp-session [data-sp=edit]').first.click()
    expect(page.locator('dialog[open]')).to_be_visible()
    # Validate overlapping times.
    page.locator('dialog[open] input[name=start]').fill('07:00')
    page.locator('dialog[open] button[type=submit]').click()
    expect(page.locator('dialog[open] [data-error]')).to_contain_text('inside your availability')
    page.locator('dialog[open] button',has_text='Cancel').click()
    page.locator('[data-sp=screen][data-arg=week]').click()
    expect(page.locator('.sp-day')).to_have_count(7)
    assert page.locator('.sp-week-event').count()>0
    page.screenshot(path='/tmp/planner-week.png',full_page=True)
    page.locator('[data-sp=screen][data-arg=roadmap]').click()
    page.locator('[data-sp=roadgen]').click()
    expect(page.locator('.sp-road-day')).to_have_count(16)
    assert page.locator('.sp-road-day',has_text='Not planned').count()<16
    page.locator('[data-sp=screen][data-arg=readiness]').click()
    expect(page.locator('.sp-ready-value').first).to_have_text('Not assessed')
    assert page.locator('.sp-ready-value').count()==6
    page.locator('[data-sp=screen][data-arg=coach]').click()
    page.locator('#sp-instruction').fill('I only have two hours today. Focus more on DBMS.')
    page.get_by_role('button',name='Apply instruction').click()
    assert page.evaluate("extras()['sp-preferences'].overrides[today()].minutes")==120
    assert page.evaluate("extras()['sp-preferences'].focus.includes(1)")
    assert page.evaluate("""extras()['sp-day-'+today()].sessions.filter(s=>extras()['sp-result-'+s.id]?.status!=='skipped').reduce((a,s)=>a+s.end-s.start,0)<=120""")
    page.locator('[data-sp=screen][data-arg=coach]').click()
    page.locator('#sp-instruction').fill('Help me improve recall.')
    page.locator('[data-sp=ai]').click()
    expect(page.locator('.sp-ai-response')).to_contain_text('Practice two questions')
    page.evaluate('window.failAI=true')
    page.locator('[data-sp=ai]').click()
    expect(page.locator('.sp-ai-response')).to_contain_text('local plan still works')
    page.locator('[data-sp=screen][data-arg=today]').click()
    page.locator('.sp-session [data-sp=start]').first.click()
    expect(page.locator('#forestLive')).to_contain_text('Focusing')
    assert page.evaluate("forestRun && forestRun.topic && forestRun.limit>0")
    page.evaluate("forestRun.elapsed=forestRun.limit;forestRun.started=0;forestFinish()")
    open_planner(page)
    assert page.locator('.sp-session.is-complete').count()>=2
    page.wait_for_function("!busy && !Object.keys(pending).length")
    assert remote['records']['x:fixture-sentinel']=={'keep':'unchanged'}
    assert remote['records']['d:5-1-0'] is True
    # Different device uses same fixture backend and displays synced completions, not browser-local data.
    mobile=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,color_scheme='light')
    phone,merrors=open_page(mobile)
    open_planner(phone)
    assert phone.locator('.sp-session.is-complete').count()>=2
    assert phone.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    phone.screenshot(path='/tmp/planner-mobile.png',full_page=True)
    for screen in ['week','roadmap','readiness','coach']:
        phone.locator('[data-sp=screen][data-arg='+screen+']').click()
        assert phone.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),screen
    assert not errors,errors
    assert not merrors,merrors
    print('PASS: navigation, local scheduler, completion preservation, skip, edit validation, week, roadmap, readiness, local coaching, AI failure, timer, two-device fixture synchronization, mobile overflow.')
    browser.close()
