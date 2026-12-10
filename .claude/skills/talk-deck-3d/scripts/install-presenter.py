#!/usr/bin/env python3
"""Install the talk-deck-3d presenter runtime (assets/presenter) into a deck; defaults to a read-only plan.

Based on the teacher-supplied talk-deck-presenter-kit 1.0.0 installer; only the source paths differ.
"""
from pathlib import Path
import argparse,datetime,hashlib,json,shutil,sys
K=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 ap=argparse.ArgumentParser(description=__doc__)
 ap.add_argument('--deck',required=True,type=Path,help='Existing deck or shared _template directory')
 ap.add_argument('--scope',choices=['lesson','template'],default='lesson')
 ap.add_argument('--apply',action='store_true',help='Write after compatibility checks; otherwise only print the plan')
 args=ap.parse_args();d=args.deck.resolve();kit=json.loads((K/'assets/presenter/presenter-manifest.json').read_text())
 if not (d/'package.json').is_file():raise ValueError('Target needs a package.json')
 if d.name=='_template' and args.scope!='template':raise ValueError('Use --scope template for the shared _template')
 engine=d/'src/components/SlideEngine.tsx'
 if not engine.exists():raise ValueError('No SlideEngine.tsx found')
 current=sha(engine)
 prev=kit.get('previous_files',{})
 if current not in [kit['compatible_engine_sha256'],kit['files']['src/components/SlideEngine.tsx'],*prev.get('src/components/SlideEngine.tsx',[])]:
  raise ValueError('Engine version differs from supported v2.0.0. Review the supplied patch manually; no files changed.')
 manifest_path=d/'engine-manifest.json'
 original=json.loads(manifest_path.read_text()) if manifest_path.exists() else {'files':{}}
 for name,digest in original.get('files',{}).items():
  p=(d/name).resolve()
  if not p.is_relative_to(d) or not p.is_file() or sha(p)!=digest:raise ValueError('Existing manifest mismatch: '+name)
 for name,digest in kit['files'].items():
  source=K/'assets/presenter'/name;target=d/name
  if sha(source)!=digest:raise ValueError('Kit file checksum mismatch: '+name)
  if name!='src/components/SlideEngine.tsx' and target.exists() and sha(target)!=digest and sha(target) not in prev.get(name,[]):
   raise ValueError('Conflicting destination file: '+name+'. Review/merge it manually; no files changed.')
 files=dict(original.get('files',{}));files.update(kit['files'])
 manifest={'version':kit['runtime_version'],'files':files,'extension':{'base_version':'2.0.0','scope':'template' if args.scope=='template' else 'lesson-local','reason':'Reusable synchronized presenter and audience windows','changes':list(kit['files'])}}
 changed=[name for name,digest in kit['files'].items() if not (d/name).exists() or sha(d/name)!=digest]
 manifest_changed=original!=manifest
 plan={'target':str(d),'scope':args.scope,'write_files':changed,'manifest_change':manifest_changed,'app_modified':False,'dry_run':not args.apply}
 if not args.apply or (not changed and not manifest_changed):print(json.dumps(plan,ensure_ascii=False,indent=2));return
 stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
 backup_root=(d.parent.parent/'.presenter-kit-backups'/d.name) if args.scope=='template' else (d/'.presenter-kit-backups')
 backup=backup_root/stamp;backup.mkdir(parents=True)
 touched=changed+(['engine-manifest.json'] if manifest_changed else [])
 had=[]
 for name in touched:
  p=d/name
  if p.exists():dest=backup/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest);had.append(name)
 (backup/'restore.json').write_text(json.dumps({'original_files':had,'new_files':[n for n in touched if n not in had]},indent=2)+'\n')
 try:
  for name in changed:
   p=d/name;p.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(K/'assets/presenter'/name,p)
  if manifest_changed:manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
 except Exception:
  for name in touched:
   p=d/name
   if name in had:shutil.copy2(backup/name,p)
   elif p.exists():p.unlink()
  raise
 plan['backup']=str(backup);print(json.dumps(plan,ensure_ascii=False,indent=2))
if __name__=='__main__':
 try:main()
 except (ValueError,OSError,KeyError,json.JSONDecodeError) as error:print('ERROR: '+str(error),file=sys.stderr);sys.exit(1)
