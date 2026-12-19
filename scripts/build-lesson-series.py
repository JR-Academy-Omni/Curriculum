#!/usr/bin/env python3
"""Write the 30-day classroom series cards into lessons.html from each lesson's narration/script.json.

Run after adding or renaming a lessons/thirtydays-* deck. --check only reports whether the page is current.
"""
from collections import defaultdict
from html import escape
from pathlib import Path
import json, re, sys

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'lessons.html'
START, END = '<!-- series:start (scripts/build-lesson-series.py) -->', '<!-- series:end -->'
TEACHERS = {'xiaofei': '小飞老师'}
# lessons.html is public. These series list only their free days; the paid days open after sign-in (7c0149f3).
FREE_DAYS_ONLY = {'thirtydays-ai-engineer-agent': 3}
# Certification courses without voice and not on sale yet: their decks stay in lessons/ but are not listed.
UNLISTED = {'thirtydays-cca-f', 'thirtydays-ccar-f', 'thirtydays-ccao-f', 'thirtydays-ccdv-f', 'thirtydays-ccdv-p', 'thirtydays-ccar-p'}


def load_series():
    series = defaultdict(list)
    for directory in sorted((ROOT / 'lessons').glob('thirtydays-*-classroom')):
        key, day = re.fullmatch(r'(.+)-d(\d+)-classroom', directory.name).groups()
        if key in UNLISTED or int(day) > FREE_DAYS_ONLY.get(key, 30): continue
        data = json.loads((directory / 'narration/script.json').read_text())
        series[key].append((directory.name, data))
    return series


def card(key, lessons):
    course = lessons[0][1]['course']
    minutes = sum(d['durationMin'] for _, d in lessons)
    pages = sum(len(d['sections']) for _, d in lessons)
    teachers = '、'.join(sorted({TEACHERS.get(d['teacher'], d['teacher']) for _, d in lessons}))
    recorded = sum(d['voiceStatus'] == 'recorded' for _, d in lessons)
    voice = '已配音' if recorded == len(lessons) else '讲稿已写，未配音' if not recorded else f'{recorded}/{len(lessons)} 课已配音'
    free = FREE_DAYS_ONLY.get(key)
    count = f'公开 {len(lessons)} 课' if free else f'{len(lessons)} 课'
    access = f'这里列出免费的 Day 1–{free}，Day {free + 1}–30 登录学习空间后打开' if free else '线上需登录学习空间后打开'
    summary = f'查看 Day 1–{free}' if free else f'查看 {len(lessons)} 课清单'
    rows = '\n'.join(
        f'            <li><a href="./lessons/{slug}/">{escape(d["lesson"])}</a><span>{d["durationMin"]} 分钟 · {len(d["sections"])} 页</span></li>'
        for slug, d in lessons)
    return f'''      <div class="card series-card" data-series="{key}">
        <div class="card-head"><span class="badge">AI 课堂课件 · React</span><span class="badge">{voice}</span></div>
        <h2>{escape(course)}</h2>
        <div class="meta-row"><div class="meta-item">讲师：{teachers}</div><div class="meta-item">时长：{minutes} 分钟（{count}）</div><div class="meta-item">Slide 数：{pages}</div><div class="meta-item">技术栈：React / Vite / Classroom Bridge</div></div>
        <div class="reuse-label">课程映射：{escape(course)}，每天一课；{access}</div>
        <details>
          <summary>{summary}</summary>
          <ol class="series-list">
{rows}
          </ol>
        </details>
      </div>'''


def main():
    series = load_series()
    total = sum(len(v) for v in series.values())
    block = f'''{START}
    <div class="section-title">30 天系列 · AI 课堂课件</div>
    <p class="section-intro">{len(series)} 个系列，共 {total} 课。点开每个系列看逐日清单。</p>
    <div class="grid">
''' + '\n'.join(card(k, v) for k, v in sorted(series.items())) + f'\n    </div>\n    {END}'
    text = PAGE.read_text()
    if text.count(START) != 1 or text.count(END) != 1:
        sys.exit('lessons.html: series markers missing')
    updated = text[:text.index(START)] + block + text[text.index(END) + len(END):]
    if '--check' in sys.argv:
        if updated != text: sys.exit('lessons.html is out of date: run python3 scripts/build-lesson-series.py')
    else:
        PAGE.write_text(updated)
    print(f'OK: {len(series)} series, {total} lessons')


if __name__ == '__main__':
    main()
