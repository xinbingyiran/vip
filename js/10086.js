领奖链接
https://dwz.cn/iFBqibAP

淘宝
https://pages.tmall.com/wow/z/lianmeng/default/route?wh_alimama=true

// https://h5.he.10086.cn/app/ecu/resource/polyme/html/activityArea.html#活动页面

// https://h5.he.10086.cn/app/act/resource/2114/html/equityDay.html#产品体验官 周三权益日
// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140103#5元
// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140203#10元
// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140303#20元
const runScript = (handle, timeout = 333, pre = 1, post = 5) => setInterval(() => { const time = new Date().getTime() % 3600000 / 1000; if (time > 3600 - pre || time < post) handle(); }, timeout);
const qy = (code) => sendReqFun.sendReq({ "reqUrl": "act2114", "method": "lotteryDraw", "code": code }, ret => console.log(JSON.stringify(ret)));
const qys = ["21140103", "21140203", "21140303"].map(code => () => qy(code));
runScript(qys[2]);

// https://h5.he.10086.cn/app/honey-mall/sd1924/index.html#小羊乐园
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#羊毛商场
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110002&versions=&isVIP=VIP2&poptype=telephone #0.2话费券
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110007&versions=&isVIP=VIP2&poptype=telephone #0.5话费券
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110012&versions=&isVIP=VIP2&poptype=telephone #1.0话费券

const good = (id) => axios.get("/app/h5_honey_mall/honeyMall/buyGoods.do", { params: { goodsId: id, recordId: "", version: "" } });
const goods = [110002, 110007, 110012].map(id => async () => console.log(JSON.stringify((await good(id)).data)));
runScript(goods[2]);

结尾