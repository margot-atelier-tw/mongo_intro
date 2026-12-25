export type Plan = {
  name: string;
  weight: string;
  price: string;
  description: string;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    name: "嚐鮮箱",
    weight: "2.5 kg",
    price: "NT$390",
    description: "約 5–6 顆中型果，適合小家庭嘗鮮試吃。",
  },
  {
    name: "家庭箱",
    weight: "4.5 kg",
    price: "NT$680",
    description: "日常全家享用的經濟選擇，產地直送不過夜。",
    highlight: true,
  },
  {
    name: "禮盒箱",
    weight: "6 kg",
    price: "NT$980",
    description: "精選大顆果實，附提把禮盒，送禮自用兩相宜。",
  },
  {
    name: "箱購優惠",
    weight: "10 kg",
    price: "NT$1,480",
    description: "全家囤貨最划算，適合親友分享或加工製成芒果冰。",
  },
];
