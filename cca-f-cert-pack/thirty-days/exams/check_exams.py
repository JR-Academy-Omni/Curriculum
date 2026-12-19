#!/usr/bin/env python3
"""Check the three papers in this folder: python3 check_exams.py"""
import json,re,collections,itertools,pathlib,sys
H=pathlib.Path(__file__).parent;P={'stage-day25.json':(15,{1:4,2:3,3:3,4:3,5:2}),'mock-a.json':(60,{1:16,2:11,3:12,4:12,5:9}),'mock-b.json':(60,{1:16,2:11,3:12,4:12,5:9})}
bad=[];allq=[];cjk=re.compile(r'[\u3400-\u9fff]')
STOP=set('the a an to of and in is it for that with on as are be each by or this so but from you your at what which its one when has not only then they can an agent claude model team'.split())
def words(s): return {w for w in re.findall(r'[a-z_]{3,}',s.lower()) if w not in STOP}
def sim(a,b): a,b=words(a),words(b);return len(a&b)/max(1,min(len(a),len(b)))
for f,(n,dist) in P.items():
    d=json.load(open(H/f));qs=d['questions'];e=lambda m:bad.append(f'{f}: {m}')
    if len(qs)!=n or d['totalQuestions']!=n:e(f'{len(qs)} questions, expected {n}')
    if collections.Counter(q['domain'] for q in qs)!=collections.Counter(dist):e('domain split differs')
    ans=collections.Counter(q['correctAnswer'] for q in qs);longest=0
    for q in qs:
        i=q['id'];v=[o['value'] for o in q['options']]
        if v!=list('ABCD'):e(f'{i} options {v}')
        if q['correctAnswer'] not in v:e(f'{i} answer not in options')
        if len({o['label'] for o in q['options']})!=4:e(f'{i} repeated option')
        if set(q['optionExplanations'])!=set(v)-{q['correctAnswer']} or set(q['optionExplanationsEn'])!=set(q['optionExplanations']):e(f'{i} wrong-option notes incomplete')
        for k in('question','questionZh','explanation','explanationEn','topic','guideBasis','reviewDay','difficulty','taskStatement'):
            if not q.get(k):e(f'{i} missing {k}')
        if cjk.search(q['question']+q['explanationEn']+''.join(o['label'] for o in q['options'])) and q['origin']['kind']=='new':e(f'{i} Chinese text in an English field')
        if not q['taskStatement'].startswith(str(q['domain'])):e(f'{i} domain and objective disagree')
        if re.search(r'(?:选项|option|Option)\s*[A-D]\b',q['explanation']+q['explanationEn']+''.join(q['optionExplanations'].values())+''.join(q['optionExplanationsEn'].values())):e(f'{i} note refers to an option letter')
        L=[len(o['label']) for o in q['options']];longest+=L[v.index(q['correctAnswer'])]==max(L)
        allq.append((f,q))
    if max(ans.values())-min(ans.values())>1:e(f'answer positions uneven {dict(ans)}')
    if longest>n*.45:e(f'correct option is the longest in {longest}/{n}')
    print(f"{f}: {n} questions, answers {dict(sorted(ans.items()))}, correct option longest {longest}/{n}, origin {dict(collections.Counter(q['origin']['kind'] for q in qs))}")
ids=[q['id'] for _,q in allq]
if len(ids)!=len(set(ids)):bad.append('repeated ids')
b=[q['origin']['bankId'] for _,q in allq if q['origin']['kind']=='bank']
if len(b)!=len(set(b)):bad.append('bank question used twice')
daily=[]
for p in sorted(H.parent.glob('day-*.md')):
    cur=None
    for l in p.read_text().split('\n'):
        if m:=re.match(r'\*\*(\d)\.\*\*\s*(.+)',l):cur=[f'{p.stem}-{m[1]}',m[2]];daily.append(cur)
        elif cur and (m:=re.match(r'- [A-D]\. (.+)',l)):pass
pairs=[]
for (f1,a),(f2,c) in itertools.combinations(allq,2):
    s=sim(a['question'],c['question'])
    if s>=.5:pairs.append((round(s,2),a['id'],c['id']))
for f,a in allq:
    for i,t in daily:
        s=sim(a['question'],t)
        if s>=.55 and len(words(t))>7:pairs.append((round(s,2),a['id'],i))
for p in sorted(pairs,reverse=True):print('similar wording, read by hand:',*p)
print('\n'.join(bad) if bad else 'all checks passed');sys.exit(bool(bad))
