领奖链接
https://dwz.cn/iFBqibAP

淘宝
https://pages.tmall.com/wow/z/lianmeng/default/route?wh_alimama=true

// https://h5.he.10086.cn/app/ecu/resource/polyme/html/activityArea.html#活动页面

// https://h5.he.10086.cn/app/act/resource/2114/html/equityDay.html#产品体验官 周三权益日
// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140103#5元
setInterval(() => sendReqFun.sendReq({ "reqUrl": "act2114", "method": "lotteryDraw", "code": "21140103" }, ret => console.log(JSON.stringify(ret))), 500);

// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140203#10元
setInterval(() => sendReqFun.sendReq({ "reqUrl": "act2114", "method": "lotteryDraw", "code": "21140203" }, ret => console.log(JSON.stringify(ret))), 500);

// https://h5.he.10086.cn/app/act/resource/2114/html/rightsDetails.html?code=21140303#20元
setInterval(() => sendReqFun.sendReq({ "reqUrl": "act2114", "method": "lotteryDraw", "code": "21140303" }, ret => console.log(JSON.stringify(ret))), 500);

// https://h5.he.10086.cn/app/honey-mall/sd1924/index.html#小羊乐园
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#羊毛商场
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110002&versions=&isVIP=VIP2&poptype=telephone #0.2话费券
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110007&versions=&isVIP=VIP2&poptype=telephone #0.5话费券
// https://h5.he.10086.cn/app/honey-mall/sd1713/index.html#/details?goodsId=110012&versions=&isVIP=VIP2&poptype=telephone #1.0话费券
setInterval(async () => console.log(JSON.stringify([(await axios.get("/app/h5_honey_mall/honeyMall/buyGoods.do", { params: { goodsId: 110002, recordId: "", version: "" } })).data, (await axios.get("/app/h5_honey_mall/honeyMall/buyGoods.do", { params: { goodsId: 110007, recordId: "", version: "" } })).data, (await axios.get("/app/h5_honey_mall/honeyMall/buyGoods.do", { params: { goodsId: 110012, recordId: "", version: "" } })).data])), 500);

结尾