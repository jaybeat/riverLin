import { WECHAT } from '../data/homeSections'

/*
 * 公众号的关注二维码，放在 HoverCard 里用（首页开头的“公众号”、文章区块末尾的链接）。
 * 图是微信导出的那张卡片（头像、名字、二维码、“微信扫一扫”的说明都在图里），所以旁边不再配字。
 * 写了宽高：卡片要在图加载完之前就知道自己多高，才能定朝上还是朝下。
 */
export default function WechatQr() {
  return (
    <img
      className="home-card-qr"
      src={WECHAT.qr}
      width={600}
      height={928}
      alt="公众号“林小川说学习”的二维码，用微信扫一扫关注"
    />
  )
}
