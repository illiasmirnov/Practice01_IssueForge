from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'Evidence'
def test(p):
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def start(q=''):
  p.goto((root/'Web/index.html').as_uri()+'?'+q)
 def shot(name):
  p.screenshot(path=out/(name+'.png'),full_page=True)
 def pick(k,v):
  p.select_option('#'+k,v)
  p.click('#apply-'+k)
 def current(k):
  return p.locator('#'+k+' option:checked').inner_text()
 def ids():
  return p.locator('.code').all_text_contents()
 start()
 shot('S-02-A')
 assert ids()==['ISS-%03d'%i for i in range(1,9)]
 p.click('#important')
 shot('S-02-B')
 assert ids()==['ISS-001','ISS-002','ISS-003','ISS-007']
 print('T-08 PASS',ids())
 p.click('#new')
 shot('M-01')
 assert p.locator('dialog input,dialog textarea').count()==2
 p.fill('textarea','Steps')
 p.click('#create')
 assert p.inner_text('#titleError')=='Title is required'
 shot('M-01-title')
 p.fill('input','New issue')
 p.fill('textarea','')
 p.click('#create')
 assert p.inner_text('#descriptionError')=='Description is required'
 shot('M-01-description')
 print('T-02 PASS both fields')
 p.click('#cancel')
 assert len(ids())==4
 p.click('#new')
 p.fill('input','New issue')
 p.fill('textarea','Steps')
 p.click('#create')
 assert p.inner_text('small')=='ISS-009' and 'Lead' in p.inner_text('.meta') and p.inner_text('.text')=='Steps'
 assert [current(k) for k in ['assignee','priority','status']]==['Unassigned','Not Set','Open']
 assert p.is_disabled('#status')
 shot('S-03-new')
 print('T-01 PASS ISS-009',p.inner_text('.meta'))
 p.click('#back')
 assert len(ids())==4
 p.click('#all')
 assert len(ids())==9
 p.click('#ISS-003')
 shot('S-03')
 assert p.is_disabled('#status')
 print('T-06 PASS Lead disabled on ISS-003')
 assert p.locator('#assignee option:not([disabled])').all_text_contents()==['Member A','Member B','Lead']
 assert p.locator('#priority option:not([disabled])').all_text_contents()==['Low','Normal','High','Critical']
 pick('assignee','Lead')
 assert p.is_enabled('#status')
 pick('priority','Normal')
 p.click('#back')
 p.click('#important')
 assert 'ISS-003' not in ids()
 start('actor=0')
 p.click('#important')
 p.click('#ISS-003')
 assert p.is_disabled('#priority') and p.is_disabled('#assignee')
 shot('S-03-member')
 print('T-03 T-04 PASS role controls, reassignment, priority and filter')
 pick('status','In Progress')
 pick('status','Resolved')
 pick('status','Closed')
 assert p.is_disabled('#status')
 p.click('#back')
 assert len(ids())==3 and 'ISS-003' not in ids()
 p.click('#ISS-001')
 pick('status','In Progress')
 p.click('#back')
 p.click('#ISS-001')
 assert current('status')=='In Progress'
 assert p.evaluate("""()=>{
 const valid=['Open/In Progress','In Progress/Resolved','Resolved/In Progress','Resolved/Closed'];
 for(const status of ['Open','In Progress','Resolved','Closed'])
 for(const assignee of [...people,null])
 for(const u of people)
 for(const dest of ['Open','In Progress','Resolved','Closed','Other']){
 const x={assignee,status};
 if(applyChoice(x,'status',dest,u)!==(assignee===u&&valid.includes(status+'/'+dest)))return false;
 }
 return true
 }""")
 print('T-05 PASS 240 checks incl unknown target, ISS-003 removed, reopen, revisit')
 start('empty')
 assert not ids() and 'No issues yet' in p.inner_text('main')
 shot('S-02-C')
 p.click('#important')
 assert 'No important issues' in p.inner_text('main')
 print('T-09 PASS Cancel, Return, tabs, empty')
 for fail in [True,False]:
  start('issue=3'+('&fail' if fail else ''))
  p.click('#add')
  assert p.inner_text('#saveError')=='Comment is required' and not p.inner_text('#entries')
  shot('S-03-validation')
  p.fill('#comment','Verified in browser.')
  p.click('#add')
  if fail:
   assert not p.inner_text('#entries') and 'could not' in p.inner_text('#saveError')
   shot('S-03-failure')
  else:
   shot('S-03-saved')
   p.click('#back')
   p.click('#ISS-003')
   assert 'Verified in browser.' in p.inner_text('article') and 'Lead' in p.inner_text('article') and p.inner_text('time')
 print('T-07 PASS empty / simulated failure / saved in session')
 for q in ['','issue=3','issue=4','empty','auth','ref']:
  start(q)
  assert not p.locator('input[type=checkbox], input[type=file]').count()
  assert all(x not in p.inner_text('main') for x in ['Delete','Attachments','History','Bulk','AI recommendations'])
 assert not errors,errors
 print('T-10 PASS sampled DOM exclusions, no uncaught errors')
if __name__=='__main__':
 import shutil,os
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('BROWSER_PATH'))
  print('Chromium',b.version)
  test(b.new_page(viewport={'width':1240,'height':860}))
  b.close()
