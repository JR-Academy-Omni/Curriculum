import { Page, asset } from '../kit';
import { Brand } from '../Show';
import { previewURL } from '../../data/program';

export default function S14_Preview(){
  return <Page>
    <div className="paper next-episode">
      <div className="grid-paper" aria-hidden/>
      <Brand volume={13}/>
      <article className="preview-copy">
        <div className="kicker"><b>下期预告</b><span/> 线上直播</div>
        <h1 className="cover-in">
          <span>缺口 <em className="marker">5 万人</em>，新人却难入行：</span>
          <strong>Cyber Security</strong>
          <span>还值得转吗？怎么转？</span>
        </h1>
        <div className="preview-time">
          <b>2027 年 1 月 20 日（周三）</b>
          <p>悉尼时间 20:00 <i/> 北京时间 17:00</p>
        </div>
      </article>
      <a className="preview-qr" href={previewURL} target="_blank" rel="noopener noreferrer" aria-label="匠说第 13 期活动报名">
        <img alt="匠说 Vol.13 报名二维码" src={asset('vol13-registration.png')}/>
        <strong>扫码免费报名</strong>
      </a>
    </div>
  </Page>
}
