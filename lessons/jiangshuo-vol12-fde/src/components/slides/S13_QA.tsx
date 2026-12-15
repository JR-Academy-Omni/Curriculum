import {Paper,ObjectStage} from '../Show';
export default function S13_QA(){
  return <Paper variant="qa">
    <div className="qa-copy">
      <div className="kicker"><b>观众提问</b><span/> Q &amp; A</div>
      <h1>想转 FDE，<br/>你最<span className="marker">拿不准</span>的是哪一步？</h1>
      <p>在评论区说说你的背景和问题。</p>
      <blockquote>“我做后端开发，没对接过客户，<br/>可以从什么项目开始练？”</blockquote>
    </div>
    <ObjectStage id={9}/>
  </Paper>
}
