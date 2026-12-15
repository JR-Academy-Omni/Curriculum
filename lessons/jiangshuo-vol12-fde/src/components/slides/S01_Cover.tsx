import {Page} from '../kit';
import {Brand,Portrait} from '../Show';
import {guests} from '../../data/program';
import CoverScene from '../CoverScene';
export default function S01_Cover(){
  return <Page night>
    <CoverScene/><Brand dark/>
    <div className="coverBody">
      <div className="coverTopic">AI 时代的高薪新岗位</div>
      <h1 className="cover-in"><b>FDE</b><small>Forward Deployed Engineer</small></h1>
      <h2>做什么？怎么转型？</h2>
      <div className="guest-line">{guests.map((g,i)=><div key={g.name}><Portrait id={i}/><span>{g.name}</span></div>)}</div>
    </div>
    <div className="time"><b>12 月 16 日（周三）</b><i/>悉尼时间 20:00<i/>北京时间 17:00<i/>线上直播</div>
  </Page>
}
