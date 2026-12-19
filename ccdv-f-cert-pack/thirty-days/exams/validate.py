"""Check the CCDV-F mock papers: counts, domain mix, ids, answers, repeats, answer positions."""
import json,re,sys,collections,pathlib
here=pathlib.Path(__file__).resolve().parent
WANT={'Agents and Workflows':12,'Applications and Integration':14,'Claude Code':6,'Eval, Testing, and Debugging':7,'Model Selection and Optimization':8,'Prompt and Context Engineering':10,'Security and Safety':6,'Tools and MCP':7}
bad=[];seen={};text=[]
def toks(s): return set(re.findall(r'[a-z][a-z_\-]{3,}',s.lower()))
for n in 'ab':
    d=json.load(open(here/f'mock-{n}.json'));Q=d['questions'];t='mock-'+n
    if len(Q)!=70 or d['questionCount']!=70 or d['durationMinutes']!=120: bad.append(t+' count or duration')
    c=collections.Counter(q['examDomain'] for q in Q)
    if dict(c)!=WANT: bad.append(f'{t} domains {dict(c)}')
    for q in Q:
        i=q['id'];v=[o['value'] for o in q['options']]
        if i in seen: bad.append(i+' duplicate id')
        seen[i]=1
        if v!=list('ABCD'): bad.append(i+' option values')
        if ''.join(o['value'] for o in q['options'] if o['isCorrect'])!=q['correctAnswer'] or not q['correctAnswer']: bad.append(i+' answer flags')
        if (q['type']=='multi')!=(len(q['correctAnswer'])>1): bad.append(i+' type')
        if q['type']=='multi' and not re.search(r'\bTWO\b',q['question']): bad.append(i+' must say TWO')
        if len({o['label'] for o in q['options']})<4: bad.append(i+' repeated option')
        if re.search('[\u3400-\u9fff]',q['question']+''.join(o['label'] for o in q['options'])): bad.append(i+' Chinese in English text')
        for k in('questionZh','explanation','explanationEn','objective','references','reviewDays'):
            if not q[k]: bad.append(f'{i} empty {k}')
        if any(not o[k] for o in q['options'] for k in('labelZh','why','whyZh')): bad.append(i+' option field')
        if q['origin']=='question-bank' and not q['bankQuestionId']: bad.append(i+' bank id')
        ca=[o['label'] for o in q['options'] if o['isCorrect']]
        text.append((i,toks(q['question']),toks(' '.join(ca))))
    s=[q for q in Q if q['type']=='single']
    L=sum(max(q['options'],key=lambda o:len(o['label']))['isCorrect'] for q in s)
    print(t,len(Q),'questions;',sum(q['type']=='multi' for q in Q),'multi;',collections.Counter(q['origin'] for q in Q),'; positions',dict(sorted(collections.Counter(q['correctAnswer'] for q in s).items())),'; correct is longest',L,'of',len(s),'; difficulty',dict(sorted(collections.Counter(q['difficulty'] for q in Q).items())))
    print('  ',dict(c))
quiz=[]
for p in sorted(here.parents[2].glob('lessons/thirtydays-ccdv-f-d*-classroom/narration/script.json')):
    for q in json.load(open(p))['summary']['quiz']:
        a=[o['label'] for o in q['options'] if o['id']==q['answer']];quiz.append((p.parts[-3][18:21]+':'+q['id'],toks(q['question']),toks(' '.join(a))))
def sim(a,b): return len(a&b)/max(1,len(a|b))
near=[]
for x in range(len(text)):
    for y in text[x+1:]+quiz:
        s=sim(text[x][1]|text[x][2],y[1]|y[2])
        if s>=.21: near.append((round(s,2),text[x][0],y[0]))
for z in sorted(near,reverse=True)[:25]: print('  similar',z)
print('day quiz items compared:',len(quiz))
print('PROBLEMS' if bad else 'OK',*bad,sep='\n' if bad else ' ')
sys.exit(bool(bad))
