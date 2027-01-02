/* ===========================================================
   每日热榜 · 数据文件
   -----------------------------------------------------------
   每日更新只需要改这个文件，页面会自动渲染。

   结构：
   window.NEWS_DATA = {
     updatedAt: "2026-11-13 15:40",
     editions: [                     // 最新的放最前面
       {
         date: "2026-11-13",
         weekday: "周五",
         issue: 1,                   // 第几期
         updatedAt: "2026-11-13 15:40",
         sections: [
           {
             id: "ai",               // ai | social | meme
             name: "人工智能",
             desc: "模型、算力与产品落地",
             items: [
               {
                 id: "ai-01",        // 唯一 id，用于记录已读
                 title: "标题",
                 desc: "两到三句话讲清事实",
                 take: "一句判断 / 为什么值得看",
                 tags: ["标签"],
                 links: [
                   {
                     platform: "36氪",        // 平台名
                     type: "深度",            // 深度 | 解读 | 通报 | 热议 | 站内话题 ...
                     url: "https://...",
                     title: "链接的标题（hover 显示）",
                     kind: "article"          // article = 直接可读；topic = 站内搜索结果页
                   }
                 ]
               }
             ]
           }
         ]
       }
     ]
   }

   去重规则（更新时人工/自动都要遵守）：
   1. 先扫一遍 editions 里所有历史 items 的 title 与事件主体；
   2. 同一事件若此前推过、且当日没有实质进展（新数据、新回应、新处置），不再收录；
   3. 同一事件有重大进展才收录，并在 take 里写明"进展：…"。
   =========================================================== */

window.NEWS_DATA = {
  "updatedAt": "2027-01-02 05:48",
  "editions": [
    {
      "date": "2027-01-02",
      "weekday": "周六",
      "issue": 49,
      "updatedAt": "2027-01-02 05:48",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20270102-ai-1",
              "title": "纽约州 AI 安全新法生效：重大安全事件 72 小时内必须上报州政府",
              "desc": "IT之家 1 月 2 日消息，据路透社报道，当地时间 1 月 1 日，美国纽约州州长凯茜 · 霍楚尔宣布，在纽约州开展业务的前沿 AI 开发商一旦发生重大安全事件， 必须在 72 小时内上报州政府主管部门 。发布全新模型或对现有模型作出重大。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "纽约州 AI 安全新法生效：重大安全事件 72 小时内必须上报州政府",
                  "url": "https://www.ithome.com/1/050/853.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：纽约州 AI 安全新法生效：重大安全事件",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BA%BD%E7%BA%A6%E5%B7%9E%20AI%20%E5%AE%89%E5%85%A8%E6%96%B0%E6%B3%95%E7%94%9F%E6%95%88%EF%BC%9A%E9%87%8D%E5%A4%A7%E5%AE%89%E5%85%A8%E4%BA%8B%E4%BB%B6%2072%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：纽约州 AI 安全新法生效：重大安全事件",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BA%BD%E7%BA%A6%E5%B7%9E%20AI%20%E5%AE%89%E5%85%A8%E6%96%B0%E6%B3%95%E7%94%9F%E6%95%88%EF%BC%9A%E9%87%8D%E5%A4%A7%E5%AE%89%E5%85%A8%E4%BA%8B%E4%BB%B6%2072%20"
                }
              ]
            },
            {
              "id": "20270102-ai-2",
              "title": "一家一直盈利的AI Infra企业，竟然把自家推理引擎代码全开源了",
              "desc": "来自量子位的热点：一家一直盈利的AI Infra企业，竟然把自家推理引擎代码全开源了。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "一家一直盈利的AI Infra企业，竟然把自家推理引擎代码全开源了",
                  "url": "https://www.qbitai.com/2027/01/520603.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一家一直盈利的AI Infra企业，竟然",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E5%AE%B6%E4%B8%80%E7%9B%B4%E7%9B%88%E5%88%A9%E7%9A%84AI%20Infra%E4%BC%81%E4%B8%9A%20%E7%AB%9F%E7%84%B6%E6%8A%8A%E8%87%AA%E5%AE%B6%E6%8E%A8"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一家一直盈利的AI Infra企业，竟然",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E5%AE%B6%E4%B8%80%E7%9B%B4%E7%9B%88%E5%88%A9%E7%9A%84AI%20Infra%E4%BC%81%E4%B8%9A%20%E7%AB%9F%E7%84%B6%E6%8A%8A%E8%87%AA%E5%AE%B6%E6%8E%A8"
                }
              ]
            },
            {
              "id": "20270102-ai-3",
              "title": "联接中外、沟通世界 讲好中国故事",
              "desc": "来自百度热搜的热点：联接中外、沟通世界 讲好中国故事。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "联接中外、沟通世界 讲好中国故事",
                  "url": "https://m.baidu.com/s?word=%E8%81%94%E6%8E%A5%E4%B8%AD%E5%A4%96%E3%80%81%E6%B2%9F%E9%80%9A%E4%B8%96%E7%95%8C+%E8%AE%B2%E5%A5%BD%E4%B8%AD%E5%9B%BD%E6%95%85%E4%BA%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：联接中外、沟通世界 讲好中国故事",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%81%94%E6%8E%A5%E4%B8%AD%E5%A4%96%E3%80%81%E6%B2%9F%E9%80%9A%E4%B8%96%E7%95%8C%20%E8%AE%B2%E5%A5%BD%E4%B8%AD%E5%9B%BD%E6%95%85%E4%BA%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：联接中外、沟通世界 讲好中国故事",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%81%94%E6%8E%A5%E4%B8%AD%E5%A4%96%E3%80%81%E6%B2%9F%E9%80%9A%E4%B8%96%E7%95%8C%20%E8%AE%B2%E5%A5%BD%E4%B8%AD%E5%9B%BD%E6%95%85%E4%BA%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20270102-social-1",
              "title": "车厘子为啥变难吃了",
              "desc": "来自百度热搜的热点：车厘子为啥变难吃了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "车厘子为啥变难吃了",
                  "url": "https://m.baidu.com/s?word=%E8%BD%A6%E5%8E%98%E5%AD%90%E4%B8%BA%E5%95%A5%E5%8F%98%E9%9A%BE%E5%90%83%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：车厘子为啥变难吃了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BD%A6%E5%8E%98%E5%AD%90%E4%B8%BA%E5%95%A5%E5%8F%98%E9%9A%BE%E5%90%83%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：车厘子为啥变难吃了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BD%A6%E5%8E%98%E5%AD%90%E4%B8%BA%E5%95%A5%E5%8F%98%E9%9A%BE%E5%90%83%E4%BA%86"
                }
              ]
            },
            {
              "id": "20270102-social-2",
              "title": "沙梨滞销 老君山每天蒸2000斤送游客",
              "desc": "来自百度热搜的热点：沙梨滞销 老君山每天蒸2000斤送游客。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "沙梨滞销 老君山每天蒸2000斤送游客",
                  "url": "https://m.baidu.com/s?word=%E6%B2%99%E6%A2%A8%E6%BB%9E%E9%94%80+%E8%80%81%E5%90%9B%E5%B1%B1%E6%AF%8F%E5%A4%A9%E8%92%B82000%E6%96%A4%E9%80%81%E6%B8%B8%E5%AE%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：沙梨滞销 老君山每天蒸2000斤送游客",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B2%99%E6%A2%A8%E6%BB%9E%E9%94%80%20%E8%80%81%E5%90%9B%E5%B1%B1%E6%AF%8F%E5%A4%A9%E8%92%B82000%E6%96%A4%E9%80%81%E6%B8%B8%E5%AE%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：沙梨滞销 老君山每天蒸2000斤送游客",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B2%99%E6%A2%A8%E6%BB%9E%E9%94%80%20%E8%80%81%E5%90%9B%E5%B1%B1%E6%AF%8F%E5%A4%A9%E8%92%B82000%E6%96%A4%E9%80%81%E6%B8%B8%E5%AE%A2"
                }
              ]
            },
            {
              "id": "20270102-social-3",
              "title": "贾玲 如果把我换成马丽呢",
              "desc": "来自百度热搜的热点：贾玲 如果把我换成马丽呢。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "贾玲 如果把我换成马丽呢",
                  "url": "https://m.baidu.com/s?word=%E8%B4%BE%E7%8E%B2+%E5%A6%82%E6%9E%9C%E6%8A%8A%E6%88%91%E6%8D%A2%E6%88%90%E9%A9%AC%E4%B8%BD%E5%91%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：贾玲 如果把我换成马丽呢",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B4%BE%E7%8E%B2%20%E5%A6%82%E6%9E%9C%E6%8A%8A%E6%88%91%E6%8D%A2%E6%88%90%E9%A9%AC%E4%B8%BD%E5%91%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：贾玲 如果把我换成马丽呢",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B4%BE%E7%8E%B2%20%E5%A6%82%E6%9E%9C%E6%8A%8A%E6%88%91%E6%8D%A2%E6%88%90%E9%A9%AC%E4%B8%BD%E5%91%A2"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20270102-meme-1",
              "title": "俄罗斯民众不畏严寒观看中国烟花",
              "desc": "来自百度热搜的热点：俄罗斯民众不畏严寒观看中国烟花。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "俄罗斯民众不畏严寒观看中国烟花",
                  "url": "https://m.baidu.com/s?word=%E4%BF%84%E7%BD%97%E6%96%AF%E6%B0%91%E4%BC%97%E4%B8%8D%E7%95%8F%E4%B8%A5%E5%AF%92%E8%A7%82%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%83%9F%E8%8A%B1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：俄罗斯民众不畏严寒观看中国烟花",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BF%84%E7%BD%97%E6%96%AF%E6%B0%91%E4%BC%97%E4%B8%8D%E7%95%8F%E4%B8%A5%E5%AF%92%E8%A7%82%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%83%9F%E8%8A%B1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：俄罗斯民众不畏严寒观看中国烟花",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BF%84%E7%BD%97%E6%96%AF%E6%B0%91%E4%BC%97%E4%B8%8D%E7%95%8F%E4%B8%A5%E5%AF%92%E8%A7%82%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%83%9F%E8%8A%B1"
                }
              ]
            },
            {
              "id": "20270102-meme-2",
              "title": "迎新文旅热力全开",
              "desc": "来自百度热搜的热点：迎新文旅热力全开。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "迎新文旅热力全开",
                  "url": "https://m.baidu.com/s?word=%E8%BF%8E%E6%96%B0%E6%96%87%E6%97%85%E7%83%AD%E5%8A%9B%E5%85%A8%E5%BC%80&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：迎新文旅热力全开",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%8E%E6%96%B0%E6%96%87%E6%97%85%E7%83%AD%E5%8A%9B%E5%85%A8%E5%BC%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：迎新文旅热力全开",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%8E%E6%96%B0%E6%96%87%E6%97%85%E7%83%AD%E5%8A%9B%E5%85%A8%E5%BC%80"
                }
              ]
            },
            {
              "id": "20270102-meme-3",
              "title": "手机国补退出后，部分机型降价千元，如何看待这一现象?",
              "desc": "全国统一的手机购新补贴退出后，多家手机厂商赶在春节前推出优惠。此前超出国补价格上限的华为 Mate 90 Pro 和 Pro Max，这次也参加了促销。据第一财经和界面新闻报道，华为的限时优惠从 12 月 31 日持续到 2 月 28 日。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "手机国补退出后，部分机型降价千元，如何看待这一现象?",
                  "url": "https://www.zhihu.com/question/2122291834911208700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：手机国补退出后，部分机型降价千元，如何看",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%89%8B%E6%9C%BA%E5%9B%BD%E8%A1%A5%E9%80%80%E5%87%BA%E5%90%8E%20%E9%83%A8%E5%88%86%E6%9C%BA%E5%9E%8B%E9%99%8D%E4%BB%B7%E5%8D%83%E5%85%83%20%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%BF%99%E4%B8%80%E7%8E%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：手机国补退出后，部分机型降价千元，如何看",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%89%8B%E6%9C%BA%E5%9B%BD%E8%A1%A5%E9%80%80%E5%87%BA%E5%90%8E%20%E9%83%A8%E5%88%86%E6%9C%BA%E5%9E%8B%E9%99%8D%E4%BB%B7%E5%8D%83%E5%85%83%20%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%BF%99%E4%B8%80%E7%8E%B0"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20270102-edu-1",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20270102-edu-2",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20270102-edu-3",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20270102-house-1",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20270102-house-2",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20270102-house-3",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2027-01-01",
      "weekday": "周五",
      "issue": 48,
      "updatedAt": "2027-01-01 06:26",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20270101-ai-1",
              "title": "刚调侃完对手“间谍软件”，OpenAI 就被曝偷传本地代码",
              "desc": "IT之家 1 月 1 日消息，在调侃 Claude Desktop 为“间谍软件”后， OpenAI 公司就被爆出偷传本地代码行为。 网络安全公司 Mooth 昨日（2026 年 12 月 31 日）发布博文，在测试 macOS 版 Cha。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "刚调侃完对手“间谍软件”，OpenAI 就被曝偷传本地代码",
                  "url": "https://www.ithome.com/1/050/743.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刚调侃完对手“间谍软件”，OpenAI ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9A%E8%B0%83%E4%BE%83%E5%AE%8C%E5%AF%B9%E6%89%8B%E2%80%9C%E9%97%B4%E8%B0%8D%E8%BD%AF%E4%BB%B6%E2%80%9D%20OpenAI%20%E5%B0%B1%E8%A2%AB%E6%9B%9D%E5%81%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刚调侃完对手“间谍软件”，OpenAI ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9A%E8%B0%83%E4%BE%83%E5%AE%8C%E5%AF%B9%E6%89%8B%E2%80%9C%E9%97%B4%E8%B0%8D%E8%BD%AF%E4%BB%B6%E2%80%9D%20OpenAI%20%E5%B0%B1%E8%A2%AB%E6%9B%9D%E5%81%B7"
                }
              ]
            },
            {
              "id": "20270101-ai-2",
              "title": "这年头具身大模型的就业面，属实有点广了啊&#8230;",
              "desc": "来自量子位的热点：这年头具身大模型的就业面，属实有点广了啊&#8230;。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "这年头具身大模型的就业面，属实有点广了啊&#8230;",
                  "url": "https://www.qbitai.com/2026/12/520408.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这年头具身大模型的就业面，属实有点广了啊",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E5%B9%B4%E5%A4%B4%E5%85%B7%E8%BA%AB%E5%A4%A7%E6%A8%A1%E5%9E%8B%E7%9A%84%E5%B0%B1%E4%B8%9A%E9%9D%A2%20%E5%B1%9E%E5%AE%9E%E6%9C%89%E7%82%B9%E5%B9%BF%E4%BA%86%E5%95%8A%26%2382"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这年头具身大模型的就业面，属实有点广了啊",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E5%B9%B4%E5%A4%B4%E5%85%B7%E8%BA%AB%E5%A4%A7%E6%A8%A1%E5%9E%8B%E7%9A%84%E5%B0%B1%E4%B8%9A%E9%9D%A2%20%E5%B1%9E%E5%AE%9E%E6%9C%89%E7%82%B9%E5%B9%BF%E4%BA%86%E5%95%8A%26%2382"
                }
              ]
            },
            {
              "id": "20270101-ai-3",
              "title": "感受家国同心的最美画卷",
              "desc": "来自百度热搜的热点：感受家国同心的最美画卷。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "感受家国同心的最美画卷",
                  "url": "https://m.baidu.com/s?word=%E6%84%9F%E5%8F%97%E5%AE%B6%E5%9B%BD%E5%90%8C%E5%BF%83%E7%9A%84%E6%9C%80%E7%BE%8E%E7%94%BB%E5%8D%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：感受家国同心的最美画卷",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%84%9F%E5%8F%97%E5%AE%B6%E5%9B%BD%E5%90%8C%E5%BF%83%E7%9A%84%E6%9C%80%E7%BE%8E%E7%94%BB%E5%8D%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：感受家国同心的最美画卷",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%84%9F%E5%8F%97%E5%AE%B6%E5%9B%BD%E5%90%8C%E5%BF%83%E7%9A%84%E6%9C%80%E7%BE%8E%E7%94%BB%E5%8D%B7"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20270101-social-1",
              "title": "129万抗癌针进医保 降价超100万",
              "desc": "来自百度热搜的热点：129万抗癌针进医保 降价超100万。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "129万抗癌针进医保 降价超100万",
                  "url": "https://m.baidu.com/s?word=129%E4%B8%87%E6%8A%97%E7%99%8C%E9%92%88%E8%BF%9B%E5%8C%BB%E4%BF%9D+%E9%99%8D%E4%BB%B7%E8%B6%85100%E4%B8%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：129万抗癌针进医保 降价超100万",
                  "url": "https://www.zhihu.com/search?type=content&q=129%E4%B8%87%E6%8A%97%E7%99%8C%E9%92%88%E8%BF%9B%E5%8C%BB%E4%BF%9D%20%E9%99%8D%E4%BB%B7%E8%B6%85100%E4%B8%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：129万抗癌针进医保 降价超100万",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=129%E4%B8%87%E6%8A%97%E7%99%8C%E9%92%88%E8%BF%9B%E5%8C%BB%E4%BF%9D%20%E9%99%8D%E4%BB%B7%E8%B6%85100%E4%B8%87"
                }
              ]
            },
            {
              "id": "20270101-social-2",
              "title": "新年贺词金句来了",
              "desc": "来自百度热搜的热点：新年贺词金句来了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "新年贺词金句来了",
                  "url": "https://m.baidu.com/s?word=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%91%E5%8F%A5%E6%9D%A5%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：新年贺词金句来了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%91%E5%8F%A5%E6%9D%A5%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：新年贺词金句来了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%91%E5%8F%A5%E6%9D%A5%E4%BA%86"
                }
              ]
            },
            {
              "id": "20270101-social-3",
              "title": "安徽卫视跨年主持人演员观众都是AI",
              "desc": "来自百度热搜的热点：安徽卫视跨年主持人演员观众都是AI。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "安徽卫视跨年主持人演员观众都是AI",
                  "url": "https://m.baidu.com/s?word=%E5%AE%89%E5%BE%BD%E5%8D%AB%E8%A7%86%E8%B7%A8%E5%B9%B4%E4%B8%BB%E6%8C%81%E4%BA%BA%E6%BC%94%E5%91%98%E8%A7%82%E4%BC%97%E9%83%BD%E6%98%AFAI&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：安徽卫视跨年主持人演员观众都是AI",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AE%89%E5%BE%BD%E5%8D%AB%E8%A7%86%E8%B7%A8%E5%B9%B4%E4%B8%BB%E6%8C%81%E4%BA%BA%E6%BC%94%E5%91%98%E8%A7%82%E4%BC%97%E9%83%BD%E6%98%AFAI"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：安徽卫视跨年主持人演员观众都是AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AE%89%E5%BE%BD%E5%8D%AB%E8%A7%86%E8%B7%A8%E5%B9%B4%E4%B8%BB%E6%8C%81%E4%BA%BA%E6%BC%94%E5%91%98%E8%A7%82%E4%BC%97%E9%83%BD%E6%98%AFAI"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20270101-meme-1",
              "title": "跨年夜游本昌账号突然更新 网友刷屏",
              "desc": "来自百度热搜的热点：跨年夜游本昌账号突然更新 网友刷屏。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "跨年夜游本昌账号突然更新 网友刷屏",
                  "url": "https://m.baidu.com/s?word=%E8%B7%A8%E5%B9%B4%E5%A4%9C%E6%B8%B8%E6%9C%AC%E6%98%8C%E8%B4%A6%E5%8F%B7%E7%AA%81%E7%84%B6%E6%9B%B4%E6%96%B0+%E7%BD%91%E5%8F%8B%E5%88%B7%E5%B1%8F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：跨年夜游本昌账号突然更新 网友刷屏",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B7%A8%E5%B9%B4%E5%A4%9C%E6%B8%B8%E6%9C%AC%E6%98%8C%E8%B4%A6%E5%8F%B7%E7%AA%81%E7%84%B6%E6%9B%B4%E6%96%B0%20%E7%BD%91%E5%8F%8B%E5%88%B7%E5%B1%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：跨年夜游本昌账号突然更新 网友刷屏",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B7%A8%E5%B9%B4%E5%A4%9C%E6%B8%B8%E6%9C%AC%E6%98%8C%E8%B4%A6%E5%8F%B7%E7%AA%81%E7%84%B6%E6%9B%B4%E6%96%B0%20%E7%BD%91%E5%8F%8B%E5%88%B7%E5%B1%8F"
                }
              ]
            },
            {
              "id": "20270101-meme-2",
              "title": "新年贺词里提到哪些事",
              "desc": "来自百度热搜的热点：新年贺词里提到哪些事。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "新年贺词里提到哪些事",
                  "url": "https://m.baidu.com/s?word=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%8C%E6%8F%90%E5%88%B0%E5%93%AA%E4%BA%9B%E4%BA%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：新年贺词里提到哪些事",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%8C%E6%8F%90%E5%88%B0%E5%93%AA%E4%BA%9B%E4%BA%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：新年贺词里提到哪些事",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B0%E5%B9%B4%E8%B4%BA%E8%AF%8D%E9%87%8C%E6%8F%90%E5%88%B0%E5%93%AA%E4%BA%9B%E4%BA%8B"
                }
              ]
            },
            {
              "id": "20270101-meme-3",
              "title": "2026的哪个瞬间，让你重新认识了世界，重新认识了自己？",
              "desc": "这一年，AI 以前所未有的速度改变着世界，但当技术越来越强，我们反而一次次重新看见了「人」。 当一切都在加速，有人开始倡议「慢科研」； 当越来越多人向AI倾诉，我们重新讨论什么才算陪伴； 当创作门槛降低，我们也重新追问：什么是创造？那些不完。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "2026的哪个瞬间，让你重新认识了世界，重新认识了自己？",
                  "url": "https://www.zhihu.com/question/2108257018284700700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：2026的哪个瞬间，让你重新认识了世界，",
                  "url": "https://www.zhihu.com/search?type=content&q=2026%E7%9A%84%E5%93%AA%E4%B8%AA%E7%9E%AC%E9%97%B4%20%E8%AE%A9%E4%BD%A0%E9%87%8D%E6%96%B0%E8%AE%A4%E8%AF%86%E4%BA%86%E4%B8%96%E7%95%8C%20%E9%87%8D%E6%96%B0%E8%AE%A4%E8%AF%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：2026的哪个瞬间，让你重新认识了世界，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=2026%E7%9A%84%E5%93%AA%E4%B8%AA%E7%9E%AC%E9%97%B4%20%E8%AE%A9%E4%BD%A0%E9%87%8D%E6%96%B0%E8%AE%A4%E8%AF%86%E4%BA%86%E4%B8%96%E7%95%8C%20%E9%87%8D%E6%96%B0%E8%AE%A4%E8%AF%86"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20270101-edu-1",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20270101-edu-2",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20270101-edu-3",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20270101-house-1",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20270101-house-2",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20270101-house-3",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-31",
      "weekday": "周四",
      "issue": 47,
      "updatedAt": "2026-12-31 05:57",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261231-ai-1",
              "title": "8192 张昇腾芯片练出 285B AI 大模型：中国电信开源 Xing4.1-Flash，",
              "desc": "IT之家 12 月 31 日消息，中国电信人工智能科技（北京）有限公司星辰 AGI 实验室昨日（12 月 30 日）开源星辰语义大模型 Xing4.1-Flash， 在国产算力与框架上训练，主打智能体与编程场景。 根据官方介绍，Xing4.。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "8192 张昇腾芯片练出 285B AI 大模型：中国电信开源 Xing4.1-",
                  "url": "https://www.ithome.com/1/050/221.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：8192 张昇腾芯片练出 285B AI",
                  "url": "https://www.zhihu.com/search?type=content&q=8192%20%E5%BC%A0%E6%98%87%E8%85%BE%E8%8A%AF%E7%89%87%E7%BB%83%E5%87%BA%20285B%20AI%20%E5%A4%A7%E6%A8%A1%E5%9E%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：8192 张昇腾芯片练出 285B AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=8192%20%E5%BC%A0%E6%98%87%E8%85%BE%E8%8A%AF%E7%89%87%E7%BB%83%E5%87%BA%20285B%20AI%20%E5%A4%A7%E6%A8%A1%E5%9E%8B"
                }
              ]
            },
            {
              "id": "20261231-ai-2",
              "title": "200+任务零样本泛化、89倍效率硬刚GPT-Ada！具身模型“支楞”起来了",
              "desc": "来自量子位的热点：200+任务零样本泛化、89倍效率硬刚GPT-Ada！具身模型“支楞”起来了。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "200+任务零样本泛化、89倍效率硬刚GPT-Ada！具身模型“支楞”起来了",
                  "url": "https://www.qbitai.com/2026/12/520277.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：200+任务零样本泛化、89倍效率硬刚G",
                  "url": "https://www.zhihu.com/search?type=content&q=200%2B%E4%BB%BB%E5%8A%A1%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%B3%9B%E5%8C%96%E3%80%8189%E5%80%8D%E6%95%88%E7%8E%87%E7%A1%AC%E5%88%9AGPT-A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：200+任务零样本泛化、89倍效率硬刚G",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=200%2B%E4%BB%BB%E5%8A%A1%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%B3%9B%E5%8C%96%E3%80%8189%E5%80%8D%E6%95%88%E7%8E%87%E7%A1%AC%E5%88%9AGPT-A"
                }
              ]
            },
            {
              "id": "20261231-ai-3",
              "title": "小米SU7碰撞测试博主「原来是翔翔啊」获刑一年八个月，如何从法律角度解读？给汽车测评行业带来",
              "desc": "IT之家注意到，此案源于2024年8月13日发布的一条对撞测试视频。2024年8月14日报道，汽车博主高若翔（网名“原来是翔翔啊”）发布《当小米SU7撞上一辆极氪007》，称小米SU7碰撞后小电瓶断电、车门无法打开、紧急呼叫未接通。 该视频。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "小米SU7碰撞测试博主「原来是翔翔啊」获刑一年八个月，如何从法律角度解读？给汽车",
                  "url": "https://www.zhihu.com/question/2121887157921118000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：小米SU7碰撞测试博主「原来是翔翔啊」获",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B0%8F%E7%B1%B3SU7%E7%A2%B0%E6%92%9E%E6%B5%8B%E8%AF%95%E5%8D%9A%E4%B8%BB%E3%80%8C%E5%8E%9F%E6%9D%A5%E6%98%AF%E7%BF%94%E7%BF%94%E5%95%8A%E3%80%8D%E8%8E%B7%E5%88%91%E4%B8%80%E5%B9%B4%E5%85%AB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：小米SU7碰撞测试博主「原来是翔翔啊」获",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B0%8F%E7%B1%B3SU7%E7%A2%B0%E6%92%9E%E6%B5%8B%E8%AF%95%E5%8D%9A%E4%B8%BB%E3%80%8C%E5%8E%9F%E6%9D%A5%E6%98%AF%E7%BF%94%E7%BF%94%E5%95%8A%E3%80%8D%E8%8E%B7%E5%88%91%E4%B8%80%E5%B9%B4%E5%85%AB"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261231-social-1",
              "title": "地表最强“跨年CP”",
              "desc": "来自百度热搜的热点：地表最强“跨年CP”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "地表最强“跨年CP”",
                  "url": "https://m.baidu.com/s?word=%E5%9C%B0%E8%A1%A8%E6%9C%80%E5%BC%BA%E2%80%9C%E8%B7%A8%E5%B9%B4CP%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：地表最强“跨年CP”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9C%B0%E8%A1%A8%E6%9C%80%E5%BC%BA%E2%80%9C%E8%B7%A8%E5%B9%B4CP%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：地表最强“跨年CP”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9C%B0%E8%A1%A8%E6%9C%80%E5%BC%BA%E2%80%9C%E8%B7%A8%E5%B9%B4CP%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261231-social-2",
              "title": "美议员：每任总统都坚持一个中国政策",
              "desc": "来自百度热搜的热点：美议员：每任总统都坚持一个中国政策。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "美议员：每任总统都坚持一个中国政策",
                  "url": "https://m.baidu.com/s?word=%E7%BE%8E%E8%AE%AE%E5%91%98%EF%BC%9A%E6%AF%8F%E4%BB%BB%E6%80%BB%E7%BB%9F%E9%83%BD%E5%9D%9A%E6%8C%81%E4%B8%80%E4%B8%AA%E4%B8%AD%E5%9B%BD%E6%94%BF%E7%AD%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：美议员：每任总统都坚持一个中国政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E8%AE%AE%E5%91%98%EF%BC%9A%E6%AF%8F%E4%BB%BB%E6%80%BB%E7%BB%9F%E9%83%BD%E5%9D%9A%E6%8C%81%E4%B8%80%E4%B8%AA%E4%B8%AD%E5%9B%BD%E6%94%BF%E7%AD%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：美议员：每任总统都坚持一个中国政策",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8E%E8%AE%AE%E5%91%98%EF%BC%9A%E6%AF%8F%E4%BB%BB%E6%80%BB%E7%BB%9F%E9%83%BD%E5%9D%9A%E6%8C%81%E4%B8%80%E4%B8%AA%E4%B8%AD%E5%9B%BD%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261231-social-3",
              "title": "2027“国补”政策更精准更有温度",
              "desc": "来自百度热搜的热点：2027“国补”政策更精准更有温度。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "2027“国补”政策更精准更有温度",
                  "url": "https://m.baidu.com/s?word=2027%E2%80%9C%E5%9B%BD%E8%A1%A5%E2%80%9D%E6%94%BF%E7%AD%96%E6%9B%B4%E7%B2%BE%E5%87%86%E6%9B%B4%E6%9C%89%E6%B8%A9%E5%BA%A6&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：2027“国补”政策更精准更有温度",
                  "url": "https://www.zhihu.com/search?type=content&q=2027%E2%80%9C%E5%9B%BD%E8%A1%A5%E2%80%9D%E6%94%BF%E7%AD%96%E6%9B%B4%E7%B2%BE%E5%87%86%E6%9B%B4%E6%9C%89%E6%B8%A9%E5%BA%A6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：2027“国补”政策更精准更有温度",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=2027%E2%80%9C%E5%9B%BD%E8%A1%A5%E2%80%9D%E6%94%BF%E7%AD%96%E6%9B%B4%E7%B2%BE%E5%87%86%E6%9B%B4%E6%9C%89%E6%B8%A9%E5%BA%A6"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261231-meme-1",
              "title": "网友因口渴怀疑自己有胰岛素抵抗，此后满屏都是这种病，如何避免这种「算法确诊」的情况呢？",
              "desc": "周末的时候看到这个帖子很唏嘘，评论区都说这是超强的执行力和自律，搭配了非常糟糕的筛选信息和认知。 但我却能共情她的情况，比如在某些靠算法推荐的平台上，本来只是有点怀疑自己生了病，结果越刷越多，越看越像，连评论区里的症状都能一一对上，甚至觉得。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友因口渴怀疑自己有胰岛素抵抗，此后满屏都是这种病，如何避免这种「算法确诊」的情",
                  "url": "https://www.zhihu.com/question/2120855278413537500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友因口渴怀疑自己有胰岛素抵抗，此后满屏",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E5%9B%A0%E5%8F%A3%E6%B8%B4%E6%80%80%E7%96%91%E8%87%AA%E5%B7%B1%E6%9C%89%E8%83%B0%E5%B2%9B%E7%B4%A0%E6%8A%B5%E6%8A%97%20%E6%AD%A4%E5%90%8E%E6%BB%A1%E5%B1%8F%E9%83%BD%E6%98%AF%E8%BF%99%E7%A7%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友因口渴怀疑自己有胰岛素抵抗，此后满屏",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E5%9B%A0%E5%8F%A3%E6%B8%B4%E6%80%80%E7%96%91%E8%87%AA%E5%B7%B1%E6%9C%89%E8%83%B0%E5%B2%9B%E7%B4%A0%E6%8A%B5%E6%8A%97%20%E6%AD%A4%E5%90%8E%E6%BB%A1%E5%B1%8F%E9%83%BD%E6%98%AF%E8%BF%99%E7%A7%8D"
                }
              ]
            },
            {
              "id": "20261231-meme-2",
              "title": "姑姑20年前旧衣被侄女穿火了",
              "desc": "来自百度热搜的热点：姑姑20年前旧衣被侄女穿火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "姑姑20年前旧衣被侄女穿火了",
                  "url": "https://m.baidu.com/s?word=%E5%A7%91%E5%A7%9120%E5%B9%B4%E5%89%8D%E6%97%A7%E8%A1%A3%E8%A2%AB%E4%BE%84%E5%A5%B3%E7%A9%BF%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：姑姑20年前旧衣被侄女穿火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A7%91%E5%A7%9120%E5%B9%B4%E5%89%8D%E6%97%A7%E8%A1%A3%E8%A2%AB%E4%BE%84%E5%A5%B3%E7%A9%BF%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：姑姑20年前旧衣被侄女穿火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A7%91%E5%A7%9120%E5%B9%B4%E5%89%8D%E6%97%A7%E8%A1%A3%E8%A2%AB%E4%BE%84%E5%A5%B3%E7%A9%BF%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261231-meme-3",
              "title": "如何看待谷歌代码被盗后，网友发现 Hugging Face 上疑似泄露的Gemini 权重是",
              "desc": "12 月 29 日，谷歌发布公告，确认其独立云端测试环境遭入侵，攻击者窃取了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 两款模型的相关代码，但尚未披露模型权重是否被盗。 随后，Hugging Face 上出现了。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待谷歌代码被盗后，网友发现 Hugging Face 上疑似泄露的Gemi",
                  "url": "https://www.zhihu.com/question/2121637234361364500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待谷歌代码被盗后，网友发现 Hug",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%B0%B7%E6%AD%8C%E4%BB%A3%E7%A0%81%E8%A2%AB%E7%9B%97%E5%90%8E%20%E7%BD%91%E5%8F%8B%E5%8F%91%E7%8E%B0%20Hugging"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待谷歌代码被盗后，网友发现 Hug",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%B0%B7%E6%AD%8C%E4%BB%A3%E7%A0%81%E8%A2%AB%E7%9B%97%E5%90%8E%20%E7%BD%91%E5%8F%8B%E5%8F%91%E7%8E%B0%20Hugging"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261231-edu-1",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261231-edu-2",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261231-edu-3",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261231-house-1",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261231-house-2",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            },
            {
              "id": "20261231-house-3",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-30",
      "weekday": "周三",
      "issue": 46,
      "updatedAt": "2026-12-30 05:56",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261230-ai-1",
              "title": "用自研真武 810 练出世界最强音：阿里 Qwen-Audio-4-TTS 模型登顶权威 A",
              "desc": "IT之家 12 月 30 日消息， 阿里巴巴今天（12 月 30 日）发布新一代 Qwen-Audio-4 系列语音模型，涵盖实时交互（Live）、语音合成（TTS）和语音识别（ASR），部分后训练在阿里自研的平头哥真武 AI 芯片上完成。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "用自研真武 810 练出世界最强音：阿里 Qwen-Audio-4-TTS 模型",
                  "url": "https://www.ithome.com/1/049/656.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：用自研真武 810 练出世界最强音：阿里",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%94%A8%E8%87%AA%E7%A0%94%E7%9C%9F%E6%AD%A6%20810%20%E7%BB%83%E5%87%BA%E4%B8%96%E7%95%8C%E6%9C%80%E5%BC%BA%E9%9F%B3%EF%BC%9A%E9%98%BF%E9%87%8C%20Qwe"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：用自研真武 810 练出世界最强音：阿里",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%94%A8%E8%87%AA%E7%A0%94%E7%9C%9F%E6%AD%A6%20810%20%E7%BB%83%E5%87%BA%E4%B8%96%E7%95%8C%E6%9C%80%E5%BC%BA%E9%9F%B3%EF%BC%9A%E9%98%BF%E9%87%8C%20Qwe"
                }
              ]
            },
            {
              "id": "20261230-ai-2",
              "title": "视频模型新源神来了！Sand.ai开源MAGI-2，放出全套代码权重",
              "desc": "来自量子位的热点：视频模型新源神来了！Sand.ai开源MAGI-2，放出全套代码权重。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "视频模型新源神来了！Sand.ai开源MAGI-2，放出全套代码权重",
                  "url": "https://www.qbitai.com/2026/12/520025.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：视频模型新源神来了！Sand.ai开源M",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A7%86%E9%A2%91%E6%A8%A1%E5%9E%8B%E6%96%B0%E6%BA%90%E7%A5%9E%E6%9D%A5%E4%BA%86%20Sand.ai%E5%BC%80%E6%BA%90MAGI-"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：视频模型新源神来了！Sand.ai开源M",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%A7%86%E9%A2%91%E6%A8%A1%E5%9E%8B%E6%96%B0%E6%BA%90%E7%A5%9E%E6%9D%A5%E4%BA%86%20Sand.ai%E5%BC%80%E6%BA%90MAGI-"
                }
              ]
            },
            {
              "id": "20261230-ai-3",
              "title": "南京警方回应「南大碎尸案」仍在持续盯办，30 年命案积案通常如何「盯办」？还有哪些破案突破口",
              "desc": "12月29日，“南大碎尸案”引爆社交媒体。有网友称该案疑似告破，一名91岁男子被捕。 15时40分，记者致电当年家属接待地点，南京市公安局鼓楼分局华侨路派出所，当地警方表示：以官方通报为准，不信谣不传谣。 在这条新闻的评论区，@南京警方 回。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "南京警方回应「南大碎尸案」仍在持续盯办，30 年命案积案通常如何「盯办」？还有哪",
                  "url": "https://www.zhihu.com/question/2121323967889928400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：南京警方回应「南大碎尸案」仍在持续盯办，",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%97%E4%BA%AC%E8%AD%A6%E6%96%B9%E5%9B%9E%E5%BA%94%E3%80%8C%E5%8D%97%E5%A4%A7%E7%A2%8E%E5%B0%B8%E6%A1%88%E3%80%8D%E4%BB%8D%E5%9C%A8%E6%8C%81%E7%BB%AD%E7%9B%AF%E5%8A%9E%2030%20%E5%B9%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：南京警方回应「南大碎尸案」仍在持续盯办，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%97%E4%BA%AC%E8%AD%A6%E6%96%B9%E5%9B%9E%E5%BA%94%E3%80%8C%E5%8D%97%E5%A4%A7%E7%A2%8E%E5%B0%B8%E6%A1%88%E3%80%8D%E4%BB%8D%E5%9C%A8%E6%8C%81%E7%BB%AD%E7%9B%AF%E5%8A%9E%2030%20%E5%B9%B4"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261230-social-1",
              "title": "多国提醒民众备些现金",
              "desc": "来自百度热搜的热点：多国提醒民众备些现金。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "多国提醒民众备些现金",
                  "url": "https://m.baidu.com/s?word=%E5%A4%9A%E5%9B%BD%E6%8F%90%E9%86%92%E6%B0%91%E4%BC%97%E5%A4%87%E4%BA%9B%E7%8E%B0%E9%87%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：多国提醒民众备些现金",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%9A%E5%9B%BD%E6%8F%90%E9%86%92%E6%B0%91%E4%BC%97%E5%A4%87%E4%BA%9B%E7%8E%B0%E9%87%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：多国提醒民众备些现金",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%9A%E5%9B%BD%E6%8F%90%E9%86%92%E6%B0%91%E4%BC%97%E5%A4%87%E4%BA%9B%E7%8E%B0%E9%87%91"
                }
              ]
            },
            {
              "id": "20261230-social-2",
              "title": "古巴驻华大使谈美袭击用中文说6个字",
              "desc": "来自百度热搜的热点：古巴驻华大使谈美袭击用中文说6个字。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "古巴驻华大使谈美袭击用中文说6个字",
                  "url": "https://m.baidu.com/s?word=%E5%8F%A4%E5%B7%B4%E9%A9%BB%E5%8D%8E%E5%A4%A7%E4%BD%BF%E8%B0%88%E7%BE%8E%E8%A2%AD%E5%87%BB%E7%94%A8%E4%B8%AD%E6%96%87%E8%AF%B46%E4%B8%AA%E5%AD%97&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：古巴驻华大使谈美袭击用中文说6个字",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8F%A4%E5%B7%B4%E9%A9%BB%E5%8D%8E%E5%A4%A7%E4%BD%BF%E8%B0%88%E7%BE%8E%E8%A2%AD%E5%87%BB%E7%94%A8%E4%B8%AD%E6%96%87%E8%AF%B46%E4%B8%AA%E5%AD%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：古巴驻华大使谈美袭击用中文说6个字",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8F%A4%E5%B7%B4%E9%A9%BB%E5%8D%8E%E5%A4%A7%E4%BD%BF%E8%B0%88%E7%BE%8E%E8%A2%AD%E5%87%BB%E7%94%A8%E4%B8%AD%E6%96%87%E8%AF%B46%E4%B8%AA%E5%AD%97"
                }
              ]
            },
            {
              "id": "20261230-social-3",
              "title": "从有房住到住好房",
              "desc": "来自百度热搜的热点：从有房住到住好房。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从有房住到住好房",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8E%E6%9C%89%E6%88%BF%E4%BD%8F%E5%88%B0%E4%BD%8F%E5%A5%BD%E6%88%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从有房住到住好房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8E%E6%9C%89%E6%88%BF%E4%BD%8F%E5%88%B0%E4%BD%8F%E5%A5%BD%E6%88%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从有房住到住好房",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8E%E6%9C%89%E6%88%BF%E4%BD%8F%E5%88%B0%E4%BD%8F%E5%A5%BD%E6%88%BF"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261230-meme-1",
              "title": "如何看待小明剑魔起诉前房管荔花猫一审判决被驳回全部请求，法院认定「明狗」与「炫狗」均属玩梗调",
              "desc": "《英雄联盟》主播小明剑魔起诉前房管荔花猫名誉权侵权一案已一审宣判，法院驳回原告全部诉讼请求，案件受理费300元由原告负担。判决书显示，小明剑魔全平台粉丝约180万，具有一定公众影响力，本人也应规范自身在网络中的言行；荔花猫基于曾任直播间房管。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待小明剑魔起诉前房管荔花猫一审判决被驳回全部请求，法院认定「明狗」与「炫狗",
                  "url": "https://www.zhihu.com/question/2121179904939258000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待小明剑魔起诉前房管荔花猫一审判决",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E5%B0%8F%E6%98%8E%E5%89%91%E9%AD%94%E8%B5%B7%E8%AF%89%E5%89%8D%E6%88%BF%E7%AE%A1%E8%8D%94%E8%8A%B1%E7%8C%AB%E4%B8%80%E5%AE%A1%E5%88%A4%E5%86%B3%E8%A2%AB%E9%A9%B3%E5%9B%9E%E5%85%A8"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待小明剑魔起诉前房管荔花猫一审判决",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E5%B0%8F%E6%98%8E%E5%89%91%E9%AD%94%E8%B5%B7%E8%AF%89%E5%89%8D%E6%88%BF%E7%AE%A1%E8%8D%94%E8%8A%B1%E7%8C%AB%E4%B8%80%E5%AE%A1%E5%88%A4%E5%86%B3%E8%A2%AB%E9%A9%B3%E5%9B%9E%E5%85%A8"
                }
              ]
            },
            {
              "id": "20261230-meme-2",
              "title": "热搜年度报告回望2026",
              "desc": "来自百度热搜的热点：热搜年度报告回望2026。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "热搜年度报告回望2026",
                  "url": "https://m.baidu.com/s?word=%E7%83%AD%E6%90%9C%E5%B9%B4%E5%BA%A6%E6%8A%A5%E5%91%8A%E5%9B%9E%E6%9C%9B2026&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：热搜年度报告回望2026",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%83%AD%E6%90%9C%E5%B9%B4%E5%BA%A6%E6%8A%A5%E5%91%8A%E5%9B%9E%E6%9C%9B2026"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：热搜年度报告回望2026",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%83%AD%E6%90%9C%E5%B9%B4%E5%BA%A6%E6%8A%A5%E5%91%8A%E5%9B%9E%E6%9C%9B2026"
                }
              ]
            },
            {
              "id": "20261230-meme-3",
              "title": "羊年还没到 “羊蹄美甲”先火了",
              "desc": "来自百度热搜的热点：羊年还没到 “羊蹄美甲”先火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "羊年还没到 “羊蹄美甲”先火了",
                  "url": "https://m.baidu.com/s?word=%E7%BE%8A%E5%B9%B4%E8%BF%98%E6%B2%A1%E5%88%B0+%E2%80%9C%E7%BE%8A%E8%B9%84%E7%BE%8E%E7%94%B2%E2%80%9D%E5%85%88%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：羊年还没到 “羊蹄美甲”先火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8A%E5%B9%B4%E8%BF%98%E6%B2%A1%E5%88%B0%20%E2%80%9C%E7%BE%8A%E8%B9%84%E7%BE%8E%E7%94%B2%E2%80%9D%E5%85%88%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：羊年还没到 “羊蹄美甲”先火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8A%E5%B9%B4%E8%BF%98%E6%B2%A1%E5%88%B0%20%E2%80%9C%E7%BE%8A%E8%B9%84%E7%BE%8E%E7%94%B2%E2%80%9D%E5%85%88%E7%81%AB%E4%BA%86"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261230-edu-1",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261230-edu-2",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261230-edu-3",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261230-house-1",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261230-house-2",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261230-house-3",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-29",
      "weekday": "周二",
      "issue": 45,
      "updatedAt": "2026-12-29 06:53",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261229-ai-1",
              "title": "定位驱动 AI 基础设施核心算力的旗舰级 GPU，摩尔线程 MTT S6000 发布",
              "desc": "IT之家 12 月 29 日现场消息，在今天上午的摩尔线程 MUSA 开发者大会 · 2026（MDC 2026）活动中，摩尔线程正式发布 驱动 AI 基础设施核心算力的旗舰级 GPU ——MTT S6000。 IT之家从发布会现场获悉，M。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "定位驱动 AI 基础设施核心算力的旗舰级 GPU，摩尔线程 MTT S6000 ",
                  "url": "https://www.ithome.com/1/048/908.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：定位驱动 AI 基础设施核心算力的旗舰级",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AE%9A%E4%BD%8D%E9%A9%B1%E5%8A%A8%20AI%20%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD%E6%A0%B8%E5%BF%83%E7%AE%97%E5%8A%9B%E7%9A%84%E6%97%97%E8%88%B0%E7%BA%A7%20GPU"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：定位驱动 AI 基础设施核心算力的旗舰级",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AE%9A%E4%BD%8D%E9%A9%B1%E5%8A%A8%20AI%20%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD%E6%A0%B8%E5%BF%83%E7%AE%97%E5%8A%9B%E7%9A%84%E6%97%97%E8%88%B0%E7%BA%A7%20GPU"
                }
              ]
            },
            {
              "id": "20261229-ai-2",
              "title": "突发！谷歌给Gemini数学能力上锁，碰这三条红线直接拒答",
              "desc": "来自量子位的热点：突发！谷歌给Gemini数学能力上锁，碰这三条红线直接拒答。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "突发！谷歌给Gemini数学能力上锁，碰这三条红线直接拒答",
                  "url": "https://www.qbitai.com/2026/12/519945.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：突发！谷歌给Gemini数学能力上锁，碰",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%AA%81%E5%8F%91%20%E8%B0%B7%E6%AD%8C%E7%BB%99Gemini%E6%95%B0%E5%AD%A6%E8%83%BD%E5%8A%9B%E4%B8%8A%E9%94%81%20%E7%A2%B0%E8%BF%99%E4%B8%89%E6%9D%A1%E7%BA%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：突发！谷歌给Gemini数学能力上锁，碰",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%AA%81%E5%8F%91%20%E8%B0%B7%E6%AD%8C%E7%BB%99Gemini%E6%95%B0%E5%AD%A6%E8%83%BD%E5%8A%9B%E4%B8%8A%E9%94%81%20%E7%A2%B0%E8%BF%99%E4%B8%89%E6%9D%A1%E7%BA%A2"
                }
              ]
            },
            {
              "id": "20261229-ai-3",
              "title": "步履所至 牵挂绵长",
              "desc": "来自百度热搜的热点：步履所至 牵挂绵长。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "步履所至 牵挂绵长",
                  "url": "https://m.baidu.com/s?word=%E6%AD%A5%E5%B1%A5%E6%89%80%E8%87%B3+%E7%89%B5%E6%8C%82%E7%BB%B5%E9%95%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：步履所至 牵挂绵长",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%AD%A5%E5%B1%A5%E6%89%80%E8%87%B3%20%E7%89%B5%E6%8C%82%E7%BB%B5%E9%95%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：步履所至 牵挂绵长",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%AD%A5%E5%B1%A5%E6%89%80%E8%87%B3%20%E7%89%B5%E6%8C%82%E7%BB%B5%E9%95%BF"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261229-social-1",
              "title": "“鸿茅药酒事件”当事人谭秦东去世",
              "desc": "来自百度热搜的热点：“鸿茅药酒事件”当事人谭秦东去世。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“鸿茅药酒事件”当事人谭秦东去世",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E9%B8%BF%E8%8C%85%E8%8D%AF%E9%85%92%E4%BA%8B%E4%BB%B6%E2%80%9D%E5%BD%93%E4%BA%8B%E4%BA%BA%E8%B0%AD%E7%A7%A6%E4%B8%9C%E5%8E%BB%E4%B8%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“鸿茅药酒事件”当事人谭秦东去世",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E9%B8%BF%E8%8C%85%E8%8D%AF%E9%85%92%E4%BA%8B%E4%BB%B6%E2%80%9D%E5%BD%93%E4%BA%8B%E4%BA%BA%E8%B0%AD%E7%A7%A6%E4%B8%9C%E5%8E%BB%E4%B8%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“鸿茅药酒事件”当事人谭秦东去世",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E9%B8%BF%E8%8C%85%E8%8D%AF%E9%85%92%E4%BA%8B%E4%BB%B6%E2%80%9D%E5%BD%93%E4%BA%8B%E4%BA%BA%E8%B0%AD%E7%A7%A6%E4%B8%9C%E5%8E%BB%E4%B8%96"
                }
              ]
            },
            {
              "id": "20261229-social-2",
              "title": "一组数据感知中国经济发展活力",
              "desc": "来自百度热搜的热点：一组数据感知中国经济发展活力。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "一组数据感知中国经济发展活力",
                  "url": "https://m.baidu.com/s?word=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E6%84%9F%E7%9F%A5%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E5%8F%91%E5%B1%95%E6%B4%BB%E5%8A%9B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一组数据感知中国经济发展活力",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E6%84%9F%E7%9F%A5%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E5%8F%91%E5%B1%95%E6%B4%BB%E5%8A%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一组数据感知中国经济发展活力",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E6%84%9F%E7%9F%A5%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E5%8F%91%E5%B1%95%E6%B4%BB%E5%8A%9B"
                }
              ]
            },
            {
              "id": "20261229-social-3",
              "title": "“夏虫不可语冰”让日本网民震惊瘫坐",
              "desc": "来自百度热搜的热点：“夏虫不可语冰”让日本网民震惊瘫坐。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“夏虫不可语冰”让日本网民震惊瘫坐",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E5%A4%8F%E8%99%AB%E4%B8%8D%E5%8F%AF%E8%AF%AD%E5%86%B0%E2%80%9D%E8%AE%A9%E6%97%A5%E6%9C%AC%E7%BD%91%E6%B0%91%E9%9C%87%E6%83%8A%E7%98%AB%E5%9D%90&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“夏虫不可语冰”让日本网民震惊瘫坐",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E5%A4%8F%E8%99%AB%E4%B8%8D%E5%8F%AF%E8%AF%AD%E5%86%B0%E2%80%9D%E8%AE%A9%E6%97%A5%E6%9C%AC%E7%BD%91%E6%B0%91%E9%9C%87%E6%83%8A%E7%98%AB%E5%9D%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“夏虫不可语冰”让日本网民震惊瘫坐",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E5%A4%8F%E8%99%AB%E4%B8%8D%E5%8F%AF%E8%AF%AD%E5%86%B0%E2%80%9D%E8%AE%A9%E6%97%A5%E6%9C%AC%E7%BD%91%E6%B0%91%E9%9C%87%E6%83%8A%E7%98%AB%E5%9D%90"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261229-meme-1",
              "title": "如何看待海口马拉松鸣枪开跑后，智界 RX 计时车突发故障停在赛道中央，导致选手绕行？",
              "desc": "12月27日，多为网友发布视频称海口马拉松出现乌龙事件，选手出发，智界 RX 计时车却“趴窝”堵在路中间，大量选手只能从两侧绕行，出现拥堵与安全隐患。 视频画面显示，发令枪响之后，计时器已经启动，其余引导车辆正常发车，唯独这辆计时车停在原地。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待海口马拉松鸣枪开跑后，智界 RX 计时车突发故障停在赛道中央，导致选手绕",
                  "url": "https://www.zhihu.com/question/2120593582776239400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待海口马拉松鸣枪开跑后，智界 RX",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B5%B7%E5%8F%A3%E9%A9%AC%E6%8B%89%E6%9D%BE%E9%B8%A3%E6%9E%AA%E5%BC%80%E8%B7%91%E5%90%8E%20%E6%99%BA%E7%95%8C%20RX%20%E8%AE%A1%E6%97%B6%E8%BD%A6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待海口马拉松鸣枪开跑后，智界 RX",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B5%B7%E5%8F%A3%E9%A9%AC%E6%8B%89%E6%9D%BE%E9%B8%A3%E6%9E%AA%E5%BC%80%E8%B7%91%E5%90%8E%20%E6%99%BA%E7%95%8C%20RX%20%E8%AE%A1%E6%97%B6%E8%BD%A6"
                }
              ]
            },
            {
              "id": "20261229-meme-2",
              "title": "北面3398元羽绒服露肚脐",
              "desc": "来自百度热搜的热点：北面3398元羽绒服露肚脐。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "北面3398元羽绒服露肚脐",
                  "url": "https://m.baidu.com/s?word=%E5%8C%97%E9%9D%A23398%E5%85%83%E7%BE%BD%E7%BB%92%E6%9C%8D%E9%9C%B2%E8%82%9A%E8%84%90&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北面3398元羽绒服露肚脐",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E9%9D%A23398%E5%85%83%E7%BE%BD%E7%BB%92%E6%9C%8D%E9%9C%B2%E8%82%9A%E8%84%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：北面3398元羽绒服露肚脐",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8C%97%E9%9D%A23398%E5%85%83%E7%BE%BD%E7%BB%92%E6%9C%8D%E9%9C%B2%E8%82%9A%E8%84%90"
                }
              ]
            },
            {
              "id": "20261229-meme-3",
              "title": "央视怒批狼性文化，国内最早带头推行狼性文化的是哪家公司？让国内的就业环境发生了怎样的变化？",
              "desc": "央视网在25号针对某大厂实习生时间发表评论文章： 央视忍无可忍怒批狼性文化！大家知道是哪家公司先带头的吗？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "央视怒批狼性文化，国内最早带头推行狼性文化的是哪家公司？让国内的就业环境发生了怎",
                  "url": "https://www.zhihu.com/question/2120557990348592600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：央视怒批狼性文化，国内最早带头推行狼性文",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%AE%E8%A7%86%E6%80%92%E6%89%B9%E7%8B%BC%E6%80%A7%E6%96%87%E5%8C%96%20%E5%9B%BD%E5%86%85%E6%9C%80%E6%97%A9%E5%B8%A6%E5%A4%B4%E6%8E%A8%E8%A1%8C%E7%8B%BC%E6%80%A7%E6%96%87%E5%8C%96%E7%9A%84%E6%98%AF%E5%93%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：央视怒批狼性文化，国内最早带头推行狼性文",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%AE%E8%A7%86%E6%80%92%E6%89%B9%E7%8B%BC%E6%80%A7%E6%96%87%E5%8C%96%20%E5%9B%BD%E5%86%85%E6%9C%80%E6%97%A9%E5%B8%A6%E5%A4%B4%E6%8E%A8%E8%A1%8C%E7%8B%BC%E6%80%A7%E6%96%87%E5%8C%96%E7%9A%84%E6%98%AF%E5%93%AA"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261229-edu-1",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            },
            {
              "id": "20261229-edu-2",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261229-edu-3",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261229-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261229-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261229-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-28",
      "weekday": "周一",
      "issue": 44,
      "updatedAt": "2026-12-28 05:54",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261228-ai-1",
              "title": "小鹏极睿智芯与斯年智驾、均联智行达成合作，将基于图灵 AI 芯片推出 L4 级重载物理 AI",
              "desc": "IT之家 12 月 28 日消息，小鹏汽车官方今日宣布，小鹏集团旗下极睿智芯与斯年智驾、均胜电子旗下均联智行正式签署三方战略合作框架协议，将基于小鹏图灵 AI 芯片， 联合开发高算力域控制器并推出 L4 级重载物理 AI 解决方案 。 IT。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "小鹏极睿智芯与斯年智驾、均联智行达成合作，将基于图灵 AI 芯片推出 L4 级重",
                  "url": "https://www.ithome.com/1/048/293.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：小鹏极睿智芯与斯年智驾、均联智行达成合作",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B0%8F%E9%B9%8F%E6%9E%81%E7%9D%BF%E6%99%BA%E8%8A%AF%E4%B8%8E%E6%96%AF%E5%B9%B4%E6%99%BA%E9%A9%BE%E3%80%81%E5%9D%87%E8%81%94%E6%99%BA%E8%A1%8C%E8%BE%BE%E6%88%90%E5%90%88%E4%BD%9C%20%E5%B0%86%E5%9F%BA%E4%BA%8E"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：小鹏极睿智芯与斯年智驾、均联智行达成合作",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B0%8F%E9%B9%8F%E6%9E%81%E7%9D%BF%E6%99%BA%E8%8A%AF%E4%B8%8E%E6%96%AF%E5%B9%B4%E6%99%BA%E9%A9%BE%E3%80%81%E5%9D%87%E8%81%94%E6%99%BA%E8%A1%8C%E8%BE%BE%E6%88%90%E5%90%88%E4%BD%9C%20%E5%B0%86%E5%9F%BA%E4%BA%8E"
                }
              ]
            },
            {
              "id": "20261228-ai-2",
              "title": "237行纯代码干翻神经网络！OpenAI翁家翌颠覆AI圈「常识」",
              "desc": "来自量子位的热点：237行纯代码干翻神经网络！OpenAI翁家翌颠覆AI圈「常识」。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "237行纯代码干翻神经网络！OpenAI翁家翌颠覆AI圈「常识」",
                  "url": "https://www.qbitai.com/2026/12/519778.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：237行纯代码干翻神经网络！OpenAI",
                  "url": "https://www.zhihu.com/search?type=content&q=237%E8%A1%8C%E7%BA%AF%E4%BB%A3%E7%A0%81%E5%B9%B2%E7%BF%BB%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%20OpenAI%E7%BF%81%E5%AE%B6%E7%BF%8C%E9%A2%A0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：237行纯代码干翻神经网络！OpenAI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=237%E8%A1%8C%E7%BA%AF%E4%BB%A3%E7%A0%81%E5%B9%B2%E7%BF%BB%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%20OpenAI%E7%BF%81%E5%AE%B6%E7%BF%8C%E9%A2%A0"
                }
              ]
            },
            {
              "id": "20261228-ai-3",
              "title": "我将无我 不负人民",
              "desc": "来自百度热搜的热点：我将无我 不负人民。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "我将无我 不负人民",
                  "url": "https://m.baidu.com/s?word=%E6%88%91%E5%B0%86%E6%97%A0%E6%88%91+%E4%B8%8D%E8%B4%9F%E4%BA%BA%E6%B0%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：我将无我 不负人民",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%88%91%E5%B0%86%E6%97%A0%E6%88%91%20%E4%B8%8D%E8%B4%9F%E4%BA%BA%E6%B0%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：我将无我 不负人民",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%88%91%E5%B0%86%E6%97%A0%E6%88%91%20%E4%B8%8D%E8%B4%9F%E4%BA%BA%E6%B0%91"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261228-social-1",
              "title": "你蹲的“自家果园”可能是1000块布景",
              "desc": "来自百度热搜的热点：你蹲的“自家果园”可能是1000块布景。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "你蹲的“自家果园”可能是1000块布景",
                  "url": "https://m.baidu.com/s?word=%E4%BD%A0%E8%B9%B2%E7%9A%84%E2%80%9C%E8%87%AA%E5%AE%B6%E6%9E%9C%E5%9B%AD%E2%80%9D%E5%8F%AF%E8%83%BD%E6%98%AF1000%E5%9D%97%E5%B8%83%E6%99%AF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：你蹲的“自家果园”可能是1000块布景",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BD%A0%E8%B9%B2%E7%9A%84%E2%80%9C%E8%87%AA%E5%AE%B6%E6%9E%9C%E5%9B%AD%E2%80%9D%E5%8F%AF%E8%83%BD%E6%98%AF1000%E5%9D%97%E5%B8%83%E6%99%AF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：你蹲的“自家果园”可能是1000块布景",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BD%A0%E8%B9%B2%E7%9A%84%E2%80%9C%E8%87%AA%E5%AE%B6%E6%9E%9C%E5%9B%AD%E2%80%9D%E5%8F%AF%E8%83%BD%E6%98%AF1000%E5%9D%97%E5%B8%83%E6%99%AF"
                }
              ]
            },
            {
              "id": "20261228-social-2",
              "title": "多名学生拿球拍拍打女老师逼至墙角",
              "desc": "来自百度热搜的热点：多名学生拿球拍拍打女老师逼至墙角。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "多名学生拿球拍拍打女老师逼至墙角",
                  "url": "https://m.baidu.com/s?word=%E5%A4%9A%E5%90%8D%E5%AD%A6%E7%94%9F%E6%8B%BF%E7%90%83%E6%8B%8D%E6%8B%8D%E6%89%93%E5%A5%B3%E8%80%81%E5%B8%88%E9%80%BC%E8%87%B3%E5%A2%99%E8%A7%92&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：多名学生拿球拍拍打女老师逼至墙角",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%9A%E5%90%8D%E5%AD%A6%E7%94%9F%E6%8B%BF%E7%90%83%E6%8B%8D%E6%8B%8D%E6%89%93%E5%A5%B3%E8%80%81%E5%B8%88%E9%80%BC%E8%87%B3%E5%A2%99%E8%A7%92"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：多名学生拿球拍拍打女老师逼至墙角",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%9A%E5%90%8D%E5%AD%A6%E7%94%9F%E6%8B%BF%E7%90%83%E6%8B%8D%E6%8B%8D%E6%89%93%E5%A5%B3%E8%80%81%E5%B8%88%E9%80%BC%E8%87%B3%E5%A2%99%E8%A7%92"
                }
              ]
            },
            {
              "id": "20261228-social-3",
              "title": "一片雪花撬动万亿产业",
              "desc": "来自百度热搜的热点：一片雪花撬动万亿产业。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "一片雪花撬动万亿产业",
                  "url": "https://m.baidu.com/s?word=%E4%B8%80%E7%89%87%E9%9B%AA%E8%8A%B1%E6%92%AC%E5%8A%A8%E4%B8%87%E4%BA%BF%E4%BA%A7%E4%B8%9A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一片雪花撬动万亿产业",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E7%89%87%E9%9B%AA%E8%8A%B1%E6%92%AC%E5%8A%A8%E4%B8%87%E4%BA%BF%E4%BA%A7%E4%B8%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一片雪花撬动万亿产业",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E7%89%87%E9%9B%AA%E8%8A%B1%E6%92%AC%E5%8A%A8%E4%B8%87%E4%BA%BF%E4%BA%A7%E4%B8%9A"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261228-meme-1",
              "title": "「求你们都去吃水煮蛋」登上社交平台热搜，水煮蛋有什么营养价值？水煮蛋最好该怎么吃？什么时候吃",
              "desc": "12月15日，话题#我求你们都去吃水煮蛋# 登上微博热搜，引发网友热议。三甲医院医生表示，水煮蛋是鸡蛋诸多做法中营养保留最全面的烹饪方式，但“吃对”比“多吃”更重要。水煮蛋有什么营养价值？水煮蛋最好该怎么吃，什么时候吃？https://mp。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "「求你们都去吃水煮蛋」登上社交平台热搜，水煮蛋有什么营养价值？水煮蛋最好该怎么吃",
                  "url": "https://www.zhihu.com/question/2119179127756539400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：「求你们都去吃水煮蛋」登上社交平台热搜，",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8C%E6%B1%82%E4%BD%A0%E4%BB%AC%E9%83%BD%E5%8E%BB%E5%90%83%E6%B0%B4%E7%85%AE%E8%9B%8B%E3%80%8D%E7%99%BB%E4%B8%8A%E7%A4%BE%E4%BA%A4%E5%B9%B3%E5%8F%B0%E7%83%AD%E6%90%9C%20%E6%B0%B4%E7%85%AE%E8%9B%8B%E6%9C%89"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：「求你们都去吃水煮蛋」登上社交平台热搜，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8C%E6%B1%82%E4%BD%A0%E4%BB%AC%E9%83%BD%E5%8E%BB%E5%90%83%E6%B0%B4%E7%85%AE%E8%9B%8B%E3%80%8D%E7%99%BB%E4%B8%8A%E7%A4%BE%E4%BA%A4%E5%B9%B3%E5%8F%B0%E7%83%AD%E6%90%9C%20%E6%B0%B4%E7%85%AE%E8%9B%8B%E6%9C%89"
                }
              ]
            },
            {
              "id": "20261228-meme-2",
              "title": "《割猪草》唱哭网友 大秋回应走红",
              "desc": "来自百度热搜的热点：《割猪草》唱哭网友 大秋回应走红。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "《割猪草》唱哭网友 大秋回应走红",
                  "url": "https://m.baidu.com/s?word=%E3%80%8A%E5%89%B2%E7%8C%AA%E8%8D%89%E3%80%8B%E5%94%B1%E5%93%AD%E7%BD%91%E5%8F%8B+%E5%A4%A7%E7%A7%8B%E5%9B%9E%E5%BA%94%E8%B5%B0%E7%BA%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：《割猪草》唱哭网友 大秋回应走红",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8A%E5%89%B2%E7%8C%AA%E8%8D%89%E3%80%8B%E5%94%B1%E5%93%AD%E7%BD%91%E5%8F%8B%20%E5%A4%A7%E7%A7%8B%E5%9B%9E%E5%BA%94%E8%B5%B0%E7%BA%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：《割猪草》唱哭网友 大秋回应走红",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8A%E5%89%B2%E7%8C%AA%E8%8D%89%E3%80%8B%E5%94%B1%E5%93%AD%E7%BD%91%E5%8F%8B%20%E5%A4%A7%E7%A7%8B%E5%9B%9E%E5%BA%94%E8%B5%B0%E7%BA%A2"
                }
              ]
            },
            {
              "id": "20261228-meme-3",
              "title": "90秒唱出今年的梗",
              "desc": "来自百度热搜的热点：90秒唱出今年的梗。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "90秒唱出今年的梗",
                  "url": "https://m.baidu.com/s?word=90%E7%A7%92%E5%94%B1%E5%87%BA%E4%BB%8A%E5%B9%B4%E7%9A%84%E6%A2%97&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：90秒唱出今年的梗",
                  "url": "https://www.zhihu.com/search?type=content&q=90%E7%A7%92%E5%94%B1%E5%87%BA%E4%BB%8A%E5%B9%B4%E7%9A%84%E6%A2%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：90秒唱出今年的梗",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=90%E7%A7%92%E5%94%B1%E5%87%BA%E4%BB%8A%E5%B9%B4%E7%9A%84%E6%A2%97"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261228-edu-1",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261228-edu-2",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            },
            {
              "id": "20261228-edu-3",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261228-house-1",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261228-house-2",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261228-house-3",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-27",
      "weekday": "周日",
      "issue": 43,
      "updatedAt": "2026-12-27 05:25",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261227-ai-1",
              "title": "IT早报 1227：多家中国企业反制 Anthropic；华为何刚称余承东临时宣布只做鸿蒙未",
              "desc": "“IT早报”时间，大家好，现在是 2026 年 12 月 27 日星期日，今天的重要科技资讯有： 1. 多家中国企业反制 Anthropic：声湃、蚂蚁 inclusionAI、原点星辉接连出手，限制 Claude 爬取或使用相关资源 因 。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "IT早报 1227：多家中国企业反制 Anthropic；华为何刚称余承东临时宣",
                  "url": "https://www.ithome.com/1/048/001.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：IT早报 1227：多家中国企业反制 A",
                  "url": "https://www.zhihu.com/search?type=content&q=IT%E6%97%A9%E6%8A%A5%201227%EF%BC%9A%E5%A4%9A%E5%AE%B6%E4%B8%AD%E5%9B%BD%E4%BC%81%E4%B8%9A%E5%8F%8D%E5%88%B6%20Anthr"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：IT早报 1227：多家中国企业反制 A",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=IT%E6%97%A9%E6%8A%A5%201227%EF%BC%9A%E5%A4%9A%E5%AE%B6%E4%B8%AD%E5%9B%BD%E4%BC%81%E4%B8%9A%E5%8F%8D%E5%88%B6%20Anthr"
                }
              ]
            },
            {
              "id": "20261227-ai-2",
              "title": "“2027年AI+芯片会像Vibe Coding一样爆发” &#124; 对话北坡",
              "desc": "来自量子位的热点：“2027年AI+芯片会像Vibe Coding一样爆发” &#124; 对话北坡。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "“2027年AI+芯片会像Vibe Coding一样爆发” &#124; 对话北",
                  "url": "https://www.qbitai.com/2026/12/519644.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“2027年AI+芯片会像Vibe Co",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C2027%E5%B9%B4AI%2B%E8%8A%AF%E7%89%87%E4%BC%9A%E5%83%8FVibe%20Coding"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“2027年AI+芯片会像Vibe Co",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C2027%E5%B9%B4AI%2B%E8%8A%AF%E7%89%87%E4%BC%9A%E5%83%8FVibe%20Coding"
                }
              ]
            },
            {
              "id": "20261227-ai-3",
              "title": "13岁少年遭6名同龄人殴打，警方称视频灭失，两个月后却在同学群传播，派出所是否存在失职？应担",
              "desc": "近日，山东淄博的刘先生向华商报大风新闻记者反映，他13岁的儿子小刘遭到多名同龄男生殴打。刘先生回忆，2月9日下午5点多，小刘出门骑车散心，去了张店区儿童公园。“他出去大概半个小时后，突然给我打来电话，说他遭到了殴打。 到达儿童公园后，刘先生。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "13岁少年遭6名同龄人殴打，警方称视频灭失，两个月后却在同学群传播，派出所是否存",
                  "url": "https://www.zhihu.com/question/2120212078267065000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：13岁少年遭6名同龄人殴打，警方称视频灭",
                  "url": "https://www.zhihu.com/search?type=content&q=13%E5%B2%81%E5%B0%91%E5%B9%B4%E9%81%AD6%E5%90%8D%E5%90%8C%E9%BE%84%E4%BA%BA%E6%AE%B4%E6%89%93%20%E8%AD%A6%E6%96%B9%E7%A7%B0%E8%A7%86%E9%A2%91%E7%81%AD%E5%A4%B1%20%E4%B8%A4%E4%B8%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：13岁少年遭6名同龄人殴打，警方称视频灭",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=13%E5%B2%81%E5%B0%91%E5%B9%B4%E9%81%AD6%E5%90%8D%E5%90%8C%E9%BE%84%E4%BA%BA%E6%AE%B4%E6%89%93%20%E8%AD%A6%E6%96%B9%E7%A7%B0%E8%A7%86%E9%A2%91%E7%81%AD%E5%A4%B1%20%E4%B8%A4%E4%B8%AA"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261227-social-1",
              "title": "一组数据看2026中国向上的轨迹",
              "desc": "来自百度热搜的热点：一组数据看2026中国向上的轨迹。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "一组数据看2026中国向上的轨迹",
                  "url": "https://m.baidu.com/s?word=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E7%9C%8B2026%E4%B8%AD%E5%9B%BD%E5%90%91%E4%B8%8A%E7%9A%84%E8%BD%A8%E8%BF%B9&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一组数据看2026中国向上的轨迹",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E7%9C%8B2026%E4%B8%AD%E5%9B%BD%E5%90%91%E4%B8%8A%E7%9A%84%E8%BD%A8%E8%BF%B9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一组数据看2026中国向上的轨迹",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E7%BB%84%E6%95%B0%E6%8D%AE%E7%9C%8B2026%E4%B8%AD%E5%9B%BD%E5%90%91%E4%B8%8A%E7%9A%84%E8%BD%A8%E8%BF%B9"
                }
              ]
            },
            {
              "id": "20261227-social-2",
              "title": "“羡慕江浙沪独生子女”",
              "desc": "来自百度热搜的热点：“羡慕江浙沪独生子女”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“羡慕江浙沪独生子女”",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E7%BE%A1%E6%85%95%E6%B1%9F%E6%B5%99%E6%B2%AA%E7%8B%AC%E7%94%9F%E5%AD%90%E5%A5%B3%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“羡慕江浙沪独生子女”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E7%BE%A1%E6%85%95%E6%B1%9F%E6%B5%99%E6%B2%AA%E7%8B%AC%E7%94%9F%E5%AD%90%E5%A5%B3%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“羡慕江浙沪独生子女”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E7%BE%A1%E6%85%95%E6%B1%9F%E6%B5%99%E6%B2%AA%E7%8B%AC%E7%94%9F%E5%AD%90%E5%A5%B3%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261227-social-3",
              "title": "这种菜被称为“天然消炎药”",
              "desc": "来自百度热搜的热点：这种菜被称为“天然消炎药”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "这种菜被称为“天然消炎药”",
                  "url": "https://m.baidu.com/s?word=%E8%BF%99%E7%A7%8D%E8%8F%9C%E8%A2%AB%E7%A7%B0%E4%B8%BA%E2%80%9C%E5%A4%A9%E7%84%B6%E6%B6%88%E7%82%8E%E8%8D%AF%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这种菜被称为“天然消炎药”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E7%A7%8D%E8%8F%9C%E8%A2%AB%E7%A7%B0%E4%B8%BA%E2%80%9C%E5%A4%A9%E7%84%B6%E6%B6%88%E7%82%8E%E8%8D%AF%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这种菜被称为“天然消炎药”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E7%A7%8D%E8%8F%9C%E8%A2%AB%E7%A7%B0%E4%B8%BA%E2%80%9C%E5%A4%A9%E7%84%B6%E6%B6%88%E7%82%8E%E8%8D%AF%E2%80%9D"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261227-meme-1",
              "title": "黑豹演员莱蒂希娅·赖特称卧推 130 公斤遭网友质疑，该成绩达成难度有多大？",
              "desc": "近日，在《复仇者联盟5》中饰演瓦坎达公主苏睿的女演员莱蒂希娅·赖特（Letitia Wright），因在采访中透露自己的卧推成绩，引发社交媒体和健身圈热议。 采访中，赖特先是表示自己能够卧推230磅（约104公斤），第二次又提到了130公斤。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "黑豹演员莱蒂希娅·赖特称卧推 130 公斤遭网友质疑，该成绩达成难度有多大？",
                  "url": "https://www.zhihu.com/question/2118048594477462500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：黑豹演员莱蒂希娅·赖特称卧推 130 公",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%BB%91%E8%B1%B9%E6%BC%94%E5%91%98%E8%8E%B1%E8%92%82%E5%B8%8C%E5%A8%85%C2%B7%E8%B5%96%E7%89%B9%E7%A7%B0%E5%8D%A7%E6%8E%A8%20130%20%E5%85%AC%E6%96%A4%E9%81%AD%E7%BD%91%E5%8F%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：黑豹演员莱蒂希娅·赖特称卧推 130 公",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%BB%91%E8%B1%B9%E6%BC%94%E5%91%98%E8%8E%B1%E8%92%82%E5%B8%8C%E5%A8%85%C2%B7%E8%B5%96%E7%89%B9%E7%A7%B0%E5%8D%A7%E6%8E%A8%20130%20%E5%85%AC%E6%96%A4%E9%81%AD%E7%BD%91%E5%8F%8B"
                }
              ]
            },
            {
              "id": "20261227-meme-2",
              "title": "古巴已进入备战状态",
              "desc": "来自百度热搜的热点：古巴已进入备战状态。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "古巴已进入备战状态",
                  "url": "https://m.baidu.com/s?word=%E5%8F%A4%E5%B7%B4%E5%B7%B2%E8%BF%9B%E5%85%A5%E5%A4%87%E6%88%98%E7%8A%B6%E6%80%81&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：古巴已进入备战状态",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8F%A4%E5%B7%B4%E5%B7%B2%E8%BF%9B%E5%85%A5%E5%A4%87%E6%88%98%E7%8A%B6%E6%80%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：古巴已进入备战状态",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8F%A4%E5%B7%B4%E5%B7%B2%E8%BF%9B%E5%85%A5%E5%A4%87%E6%88%98%E7%8A%B6%E6%80%81"
                }
              ]
            },
            {
              "id": "20261227-meme-3",
              "title": "古巴领导人最新发声：不会投降",
              "desc": "来自百度热搜的热点：古巴领导人最新发声：不会投降。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "古巴领导人最新发声：不会投降",
                  "url": "https://m.baidu.com/s?word=%E5%8F%A4%E5%B7%B4%E9%A2%86%E5%AF%BC%E4%BA%BA%E6%9C%80%E6%96%B0%E5%8F%91%E5%A3%B0%EF%BC%9A%E4%B8%8D%E4%BC%9A%E6%8A%95%E9%99%8D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：古巴领导人最新发声：不会投降",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8F%A4%E5%B7%B4%E9%A2%86%E5%AF%BC%E4%BA%BA%E6%9C%80%E6%96%B0%E5%8F%91%E5%A3%B0%EF%BC%9A%E4%B8%8D%E4%BC%9A%E6%8A%95%E9%99%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：古巴领导人最新发声：不会投降",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8F%A4%E5%B7%B4%E9%A2%86%E5%AF%BC%E4%BA%BA%E6%9C%80%E6%96%B0%E5%8F%91%E5%A3%B0%EF%BC%9A%E4%B8%8D%E4%BC%9A%E6%8A%95%E9%99%8D"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261227-edu-1",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261227-edu-2",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261227-edu-3",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261227-house-1",
              "title": "人定湖西里：半地下 5.95 万/㎡，便宜都是有理由的",
              "desc": "63.68㎡ 两居成交 378.8 万、单价 5.95 万，是当周全片区最低——因为它是 -1 层。德胜 10 月 34 套成交里顶层 9 套、一层 2 套、半地下 1 套，接近三分之一是「折价房」。",
              "take": "顶层一层不是禁区，但必须想清楚为什么买它、将来卖给谁。",
              "tags": [
                "楼层折价"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：人定湖西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%BA%E5%AE%9A%E6%B9%96%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261227-house-2",
              "title": "议价攻略：在德胜从 -7% 开始谈",
              "desc": "10 月德胜 108 套成交里 99% 低于挂牌价，平均折价 7.2%、中位数 6.4%，平均每套让出约 67 万；高总价盘（阳光丽景均折 10.8%）让利空间更大。另有成交附带「免费住一年」等条件，租金也是钱。",
              "take": "挂牌价只是起点不是答案；谈价同时把「免费住」这类隐性让利也算进去。",
              "tags": [
                "议价策略"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261227-house-3",
              "title": "学位占用：成交记录里「三年级」「六年级」是什么意思",
              "desc": "德胜成交明细中每套都标注「X 年级」，指原业主孩子的学位占用状态——西城小学六年一学位、初中三年一学位。占用中的房子，你家孩子上学时学位可能已被锁，买前必须与业主书面确认并到社区核实。",
              "take": "这是学区房交易里最大的暗雷，宁可多花一周核实，也别赌口头承诺。",
              "tags": [
                "学位占用",
                "避坑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：学区房 学位占用 核实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A6%E5%8C%BA%E6%88%BF%20%E5%AD%A6%E4%BD%8D%E5%8D%A0%E7%94%A8%20%E6%A0%B8%E5%AE%9E"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-26",
      "weekday": "周六",
      "issue": 42,
      "updatedAt": "2026-12-26 05:34",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261226-ai-1",
              "title": "细节拉满：英伟达开源新 AI 智能体，可用代码生成可编辑的 3D 场景",
              "desc": "IT之家 12 月 26 日消息，英伟达研究员 @yukangchen_ 昨日（12 月 25 日）在 X 平台发布推文，宣布推出名为 nano-code2video 的开源 AI 智能体，可直接通过代码生成可编辑的 3D 场景。 研究团队。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "细节拉满：英伟达开源新 AI 智能体，可用代码生成可编辑的 3D 场景",
                  "url": "https://www.ithome.com/1/047/775.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：细节拉满：英伟达开源新 AI 智能体，可",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BB%86%E8%8A%82%E6%8B%89%E6%BB%A1%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%BC%80%E6%BA%90%E6%96%B0%20AI%20%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8F%AF%E7%94%A8%E4%BB%A3%E7%A0%81%E7%94%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：细节拉满：英伟达开源新 AI 智能体，可",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BB%86%E8%8A%82%E6%8B%89%E6%BB%A1%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%BC%80%E6%BA%90%E6%96%B0%20AI%20%E6%99%BA%E8%83%BD%E4%BD%93%20%E5%8F%AF%E7%94%A8%E4%BB%A3%E7%A0%81%E7%94%9F"
                }
              ]
            },
            {
              "id": "20261226-ai-2",
              "title": "腾讯云联合MiniMax完成20余项沙箱优化，为大模型强化学习提速",
              "desc": "来自量子位的热点：腾讯云联合MiniMax完成20余项沙箱优化，为大模型强化学习提速。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "腾讯云联合MiniMax完成20余项沙箱优化，为大模型强化学习提速",
                  "url": "https://www.qbitai.com/2026/12/519501.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：腾讯云联合MiniMax完成20余项沙箱",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%85%BE%E8%AE%AF%E4%BA%91%E8%81%94%E5%90%88MiniMax%E5%AE%8C%E6%88%9020%E4%BD%99%E9%A1%B9%E6%B2%99%E7%AE%B1%E4%BC%98%E5%8C%96%20%E4%B8%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：腾讯云联合MiniMax完成20余项沙箱",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%85%BE%E8%AE%AF%E4%BA%91%E8%81%94%E5%90%88MiniMax%E5%AE%8C%E6%88%9020%E4%BD%99%E9%A1%B9%E6%B2%99%E7%AE%B1%E4%BC%98%E5%8C%96%20%E4%B8%BA"
                }
              ]
            },
            {
              "id": "20261226-ai-3",
              "title": "老百姓的事就是大事",
              "desc": "来自百度热搜的热点：老百姓的事就是大事。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "老百姓的事就是大事",
                  "url": "https://m.baidu.com/s?word=%E8%80%81%E7%99%BE%E5%A7%93%E7%9A%84%E4%BA%8B%E5%B0%B1%E6%98%AF%E5%A4%A7%E4%BA%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：老百姓的事就是大事",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%80%81%E7%99%BE%E5%A7%93%E7%9A%84%E4%BA%8B%E5%B0%B1%E6%98%AF%E5%A4%A7%E4%BA%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：老百姓的事就是大事",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%80%81%E7%99%BE%E5%A7%93%E7%9A%84%E4%BA%8B%E5%B0%B1%E6%98%AF%E5%A4%A7%E4%BA%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261226-social-1",
              "title": "2026这些突破振奋人心",
              "desc": "来自百度热搜的热点：2026这些突破振奋人心。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "2026这些突破振奋人心",
                  "url": "https://m.baidu.com/s?word=2026%E8%BF%99%E4%BA%9B%E7%AA%81%E7%A0%B4%E6%8C%AF%E5%A5%8B%E4%BA%BA%E5%BF%83&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：2026这些突破振奋人心",
                  "url": "https://www.zhihu.com/search?type=content&q=2026%E8%BF%99%E4%BA%9B%E7%AA%81%E7%A0%B4%E6%8C%AF%E5%A5%8B%E4%BA%BA%E5%BF%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：2026这些突破振奋人心",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=2026%E8%BF%99%E4%BA%9B%E7%AA%81%E7%A0%B4%E6%8C%AF%E5%A5%8B%E4%BA%BA%E5%BF%83"
                }
              ]
            },
            {
              "id": "20261226-social-2",
              "title": "演员周连生去世",
              "desc": "来自百度热搜的热点：演员周连生去世。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "演员周连生去世",
                  "url": "https://m.baidu.com/s?word=%E6%BC%94%E5%91%98%E5%91%A8%E8%BF%9E%E7%94%9F%E5%8E%BB%E4%B8%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：演员周连生去世",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%BC%94%E5%91%98%E5%91%A8%E8%BF%9E%E7%94%9F%E5%8E%BB%E4%B8%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：演员周连生去世",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%BC%94%E5%91%98%E5%91%A8%E8%BF%9E%E7%94%9F%E5%8E%BB%E4%B8%96"
                }
              ]
            },
            {
              "id": "20261226-social-3",
              "title": "舅舅出4万供上学 外甥毕业拒还钱",
              "desc": "来自百度热搜的热点：舅舅出4万供上学 外甥毕业拒还钱。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "舅舅出4万供上学 外甥毕业拒还钱",
                  "url": "https://m.baidu.com/s?word=%E8%88%85%E8%88%85%E5%87%BA4%E4%B8%87%E4%BE%9B%E4%B8%8A%E5%AD%A6+%E5%A4%96%E7%94%A5%E6%AF%95%E4%B8%9A%E6%8B%92%E8%BF%98%E9%92%B1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：舅舅出4万供上学 外甥毕业拒还钱",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%88%85%E8%88%85%E5%87%BA4%E4%B8%87%E4%BE%9B%E4%B8%8A%E5%AD%A6%20%E5%A4%96%E7%94%A5%E6%AF%95%E4%B8%9A%E6%8B%92%E8%BF%98%E9%92%B1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：舅舅出4万供上学 外甥毕业拒还钱",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%88%85%E8%88%85%E5%87%BA4%E4%B8%87%E4%BE%9B%E4%B8%8A%E5%AD%A6%20%E5%A4%96%E7%94%A5%E6%AF%95%E4%B8%9A%E6%8B%92%E8%BF%98%E9%92%B1"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261226-meme-1",
              "title": "SpaceX一员工病痛中轻生，其家属称其每周工作80小时无时间接受治疗，哪些信息值得关注？",
              "desc": "12 月 25 日消息，美国 NBC 报道，一名 24 岁 SpaceX 员工因长期高强度工作，于今年 7 月 28 日自杀身亡，其母亲已于当地时间 12 月 22 日向美国联邦法院起诉 SpaceX。 IT之家援引博文介绍，死者名为伊莱贾。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "SpaceX一员工病痛中轻生，其家属称其每周工作80小时无时间接受治疗，哪些信息",
                  "url": "https://www.zhihu.com/question/2119833953964253400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：SpaceX一员工病痛中轻生，其家属称其",
                  "url": "https://www.zhihu.com/search?type=content&q=SpaceX%E4%B8%80%E5%91%98%E5%B7%A5%E7%97%85%E7%97%9B%E4%B8%AD%E8%BD%BB%E7%94%9F%20%E5%85%B6%E5%AE%B6%E5%B1%9E%E7%A7%B0%E5%85%B6%E6%AF%8F%E5%91%A8%E5%B7%A5%E4%BD%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：SpaceX一员工病痛中轻生，其家属称其",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=SpaceX%E4%B8%80%E5%91%98%E5%B7%A5%E7%97%85%E7%97%9B%E4%B8%AD%E8%BD%BB%E7%94%9F%20%E5%85%B6%E5%AE%B6%E5%B1%9E%E7%A7%B0%E5%85%B6%E6%AF%8F%E5%91%A8%E5%B7%A5%E4%BD%9C"
                }
              ]
            },
            {
              "id": "20261226-meme-2",
              "title": "被仅退款商家：平台问题最大",
              "desc": "来自百度热搜的热点：被仅退款商家：平台问题最大。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "被仅退款商家：平台问题最大",
                  "url": "https://m.baidu.com/s?word=%E8%A2%AB%E4%BB%85%E9%80%80%E6%AC%BE%E5%95%86%E5%AE%B6%EF%BC%9A%E5%B9%B3%E5%8F%B0%E9%97%AE%E9%A2%98%E6%9C%80%E5%A4%A7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：被仅退款商家：平台问题最大",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A2%AB%E4%BB%85%E9%80%80%E6%AC%BE%E5%95%86%E5%AE%B6%EF%BC%9A%E5%B9%B3%E5%8F%B0%E9%97%AE%E9%A2%98%E6%9C%80%E5%A4%A7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：被仅退款商家：平台问题最大",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%A2%AB%E4%BB%85%E9%80%80%E6%AC%BE%E5%95%86%E5%AE%B6%EF%BC%9A%E5%B9%B3%E5%8F%B0%E9%97%AE%E9%A2%98%E6%9C%80%E5%A4%A7"
                }
              ]
            },
            {
              "id": "20261226-meme-3",
              "title": "华谊要拍 AI电影《持械入唐》，此前已连续 8 年亏损，这样做是出于哪些考量？AI电影能救华",
              "desc": "12月23日，创业板上市公司华谊兄弟（证券简称ST华谊）公告称，全资子公司华谊兄弟电影有限公司与张汉生、北京挖金客信息科技股份有限公司签署《片单合作协议》，三方约定项目总投资不低于1500万元、不超过2000万元，根据《狄仁杰》影视系列IP。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "华谊要拍 AI电影《持械入唐》，此前已连续 8 年亏损，这样做是出于哪些考量？A",
                  "url": "https://www.zhihu.com/question/2119483626358301000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：华谊要拍 AI电影《持械入唐》，此前已连",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%8E%E8%B0%8A%E8%A6%81%E6%8B%8D%20AI%E7%94%B5%E5%BD%B1%E3%80%8A%E6%8C%81%E6%A2%B0%E5%85%A5%E5%94%90%E3%80%8B%20%E6%AD%A4%E5%89%8D%E5%B7%B2%E8%BF%9E%E7%BB%AD%208%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：华谊要拍 AI电影《持械入唐》，此前已连",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%8E%E8%B0%8A%E8%A6%81%E6%8B%8D%20AI%E7%94%B5%E5%BD%B1%E3%80%8A%E6%8C%81%E6%A2%B0%E5%85%A5%E5%94%90%E3%80%8B%20%E6%AD%A4%E5%89%8D%E5%B7%B2%E8%BF%9E%E7%BB%AD%208%20"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261226-edu-1",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261226-edu-2",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261226-edu-3",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261226-house-1",
              "title": "黄寺大街 24 号院：挂实价的房子谈不动，也最抢手",
              "desc": "60㎡ 挂 539 万成交 528 万，议价仅 2%。10 月成交 4 套。这印证了当前买家的心态：不怕贵，怕不明码标价——虚高挂盘的房子要多挂两三个月再降价，实价房反而成交最快。",
              "take": "反过来用它：挂盘价接近实价的房源，遇到合适的就该果断。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：黄寺大街24号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%BB%84%E5%AF%BA%E5%A4%A7%E8%A1%9724%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261226-house-2",
              "title": "六铺炕一区 / 二区：西师附小划片，「上车票」逻辑的极致",
              "desc": "26.4㎡ 一居成交 425 万、单价 16.1 万/㎡，是当月单价最高——它的逻辑不是每平米值多少，而是 425 万是当周最便宜的上车票。西师附小划片房源本来就少，超小户型是稀有物种。",
              "take": "单价的房价≠房价的贵贱，小户型市场自成一套定价体系。",
              "tags": [
                "西师附小",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：六铺炕二区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%85%AD%E9%93%BA%E7%82%95%E4%BA%8C%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261226-house-3",
              "title": "税费速查：满五唯一、满二、不满二差多少钱",
              "desc": "德胜成交以满五唯一为主（免增值税与个税）；满二免增值税但有个税（或按原值差额）；不满二增值税+个税都要交，成本可差几十万。央产房还需办上市手续，二类经适房补交土地出让金。",
              "take": "同样总价的两套房，税费差出来的钱够装一整个房子，签前先算税。",
              "tags": [
                "税费"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京 二手房 满五唯一 税费",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%20%E4%BA%8C%E6%89%8B%E6%88%BF%20%E6%BB%A1%E4%BA%94%E5%94%AF%E4%B8%80%20%E7%A8%8E%E8%B4%B9"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-25",
      "weekday": "周五",
      "issue": 41,
      "updatedAt": "2026-12-25 05:39",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261225-ai-1",
              "title": "OpenAI算法专家具身创业，突破对齐范式，2个月实现跨本体泛化",
              "desc": "来自量子位的热点：OpenAI算法专家具身创业，突破对齐范式，2个月实现跨本体泛化。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI算法专家具身创业，突破对齐范式，2个月实现跨本体泛化",
                  "url": "https://www.qbitai.com/2026/12/519232.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI算法专家具身创业，突破对齐范",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%E7%AE%97%E6%B3%95%E4%B8%93%E5%AE%B6%E5%85%B7%E8%BA%AB%E5%88%9B%E4%B8%9A%20%E7%AA%81%E7%A0%B4%E5%AF%B9%E9%BD%90%E8%8C%83%E5%BC%8F%202%E4%B8%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI算法专家具身创业，突破对齐范",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%E7%AE%97%E6%B3%95%E4%B8%93%E5%AE%B6%E5%85%B7%E8%BA%AB%E5%88%9B%E4%B8%9A%20%E7%AA%81%E7%A0%B4%E5%AF%B9%E9%BD%90%E8%8C%83%E5%BC%8F%202%E4%B8%AA"
                }
              ]
            },
            {
              "id": "20261225-ai-2",
              "title": "明知故犯？曝多名员工私下承认 Meta 训练 AI 方式会损害内容提供方利益",
              "desc": "IT之家 12 月 25 日消息，当地时间 24 日，据外媒 The Verge 报道，《Entrepreneur》杂志起诉 Meta 侵犯版权一案，又披露了不利于 Meta 的内部材料。一份未删节的法庭文件曝光了 多名 Meta 员工对 。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "明知故犯？曝多名员工私下承认 Meta 训练 AI 方式会损害内容提供方利益",
                  "url": "https://www.ithome.com/1/047/376.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：明知故犯？曝多名员工私下承认 Meta ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%98%8E%E7%9F%A5%E6%95%85%E7%8A%AF%20%E6%9B%9D%E5%A4%9A%E5%90%8D%E5%91%98%E5%B7%A5%E7%A7%81%E4%B8%8B%E6%89%BF%E8%AE%A4%20Meta%20%E8%AE%AD%E7%BB%83%20A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：明知故犯？曝多名员工私下承认 Meta ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%98%8E%E7%9F%A5%E6%95%85%E7%8A%AF%20%E6%9B%9D%E5%A4%9A%E5%90%8D%E5%91%98%E5%B7%A5%E7%A7%81%E4%B8%8B%E6%89%BF%E8%AE%A4%20Meta%20%E8%AE%AD%E7%BB%83%20A"
                }
              ]
            },
            {
              "id": "20261225-ai-3",
              "title": "大食物观 让中国餐桌更丰盛",
              "desc": "来自百度热搜的热点：大食物观 让中国餐桌更丰盛。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "大食物观 让中国餐桌更丰盛",
                  "url": "https://m.baidu.com/s?word=%E5%A4%A7%E9%A3%9F%E7%89%A9%E8%A7%82+%E8%AE%A9%E4%B8%AD%E5%9B%BD%E9%A4%90%E6%A1%8C%E6%9B%B4%E4%B8%B0%E7%9B%9B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大食物观 让中国餐桌更丰盛",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E9%A3%9F%E7%89%A9%E8%A7%82%20%E8%AE%A9%E4%B8%AD%E5%9B%BD%E9%A4%90%E6%A1%8C%E6%9B%B4%E4%B8%B0%E7%9B%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大食物观 让中国餐桌更丰盛",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E9%A3%9F%E7%89%A9%E8%A7%82%20%E8%AE%A9%E4%B8%AD%E5%9B%BD%E9%A4%90%E6%A1%8C%E6%9B%B4%E4%B8%B0%E7%9B%9B"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261225-social-1",
              "title": "医院通报15岁少年做CT摔落后身亡",
              "desc": "来自百度热搜的热点：医院通报15岁少年做CT摔落后身亡。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "医院通报15岁少年做CT摔落后身亡",
                  "url": "https://m.baidu.com/s?word=%E5%8C%BB%E9%99%A2%E9%80%9A%E6%8A%A515%E5%B2%81%E5%B0%91%E5%B9%B4%E5%81%9ACT%E6%91%94%E8%90%BD%E5%90%8E%E8%BA%AB%E4%BA%A1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：医院通报15岁少年做CT摔落后身亡",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%BB%E9%99%A2%E9%80%9A%E6%8A%A515%E5%B2%81%E5%B0%91%E5%B9%B4%E5%81%9ACT%E6%91%94%E8%90%BD%E5%90%8E%E8%BA%AB%E4%BA%A1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：医院通报15岁少年做CT摔落后身亡",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8C%BB%E9%99%A2%E9%80%9A%E6%8A%A515%E5%B2%81%E5%B0%91%E5%B9%B4%E5%81%9ACT%E6%91%94%E8%90%BD%E5%90%8E%E8%BA%AB%E4%BA%A1"
                }
              ]
            },
            {
              "id": "20261225-social-2",
              "title": "城市更新近4.8万个项目落地",
              "desc": "来自百度热搜的热点：城市更新近4.8万个项目落地。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "城市更新近4.8万个项目落地",
                  "url": "https://m.baidu.com/s?word=%E5%9F%8E%E5%B8%82%E6%9B%B4%E6%96%B0%E8%BF%914.8%E4%B8%87%E4%B8%AA%E9%A1%B9%E7%9B%AE%E8%90%BD%E5%9C%B0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：城市更新近4.8万个项目落地",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9F%8E%E5%B8%82%E6%9B%B4%E6%96%B0%E8%BF%914.8%E4%B8%87%E4%B8%AA%E9%A1%B9%E7%9B%AE%E8%90%BD%E5%9C%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：城市更新近4.8万个项目落地",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9F%8E%E5%B8%82%E6%9B%B4%E6%96%B0%E8%BF%914.8%E4%B8%87%E4%B8%AA%E9%A1%B9%E7%9B%AE%E8%90%BD%E5%9C%B0"
                }
              ]
            },
            {
              "id": "20261225-social-3",
              "title": "马斯克：日本正在走向衰亡",
              "desc": "来自百度热搜的热点：马斯克：日本正在走向衰亡。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "马斯克：日本正在走向衰亡",
                  "url": "https://m.baidu.com/s?word=%E9%A9%AC%E6%96%AF%E5%85%8B%EF%BC%9A%E6%97%A5%E6%9C%AC%E6%AD%A3%E5%9C%A8%E8%B5%B0%E5%90%91%E8%A1%B0%E4%BA%A1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：马斯克：日本正在走向衰亡",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A9%AC%E6%96%AF%E5%85%8B%EF%BC%9A%E6%97%A5%E6%9C%AC%E6%AD%A3%E5%9C%A8%E8%B5%B0%E5%90%91%E8%A1%B0%E4%BA%A1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：马斯克：日本正在走向衰亡",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A9%AC%E6%96%AF%E5%85%8B%EF%BC%9A%E6%97%A5%E6%9C%AC%E6%AD%A3%E5%9C%A8%E8%B5%B0%E5%90%91%E8%A1%B0%E4%BA%A1"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261225-meme-1",
              "title": "如何看待河北承德网友匿名举报后个人信息被泄露至被举报单位？",
              "desc": "“匿名投诉河北承德实验中学每月休息日太少，没等来当地教体局的答复。11天后，被投诉中学的校方分管领导却回电解释。”河北承德市民洛女士反映，自己匿名投诉学校，教体局为何把联系方式给了被投诉方学校？ 2026年12月，承德市双滦区教育和体育局答。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待河北承德网友匿名举报后个人信息被泄露至被举报单位？",
                  "url": "https://www.zhihu.com/question/2119444355740128800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待河北承德网友匿名举报后个人信息被",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B2%B3%E5%8C%97%E6%89%BF%E5%BE%B7%E7%BD%91%E5%8F%8B%E5%8C%BF%E5%90%8D%E4%B8%BE%E6%8A%A5%E5%90%8E%E4%B8%AA%E4%BA%BA%E4%BF%A1%E6%81%AF%E8%A2%AB%E6%B3%84%E9%9C%B2%E8%87%B3%E8%A2%AB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待河北承德网友匿名举报后个人信息被",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B2%B3%E5%8C%97%E6%89%BF%E5%BE%B7%E7%BD%91%E5%8F%8B%E5%8C%BF%E5%90%8D%E4%B8%BE%E6%8A%A5%E5%90%8E%E4%B8%AA%E4%BA%BA%E4%BF%A1%E6%81%AF%E8%A2%AB%E6%B3%84%E9%9C%B2%E8%87%B3%E8%A2%AB"
                }
              ]
            },
            {
              "id": "20261225-meme-2",
              "title": "杭州小伙花几十元「罩住自己过冬」，用金属架子和透明塑料薄膜自制「保暖房」，保暖性如何？会有安",
              "desc": "入冬以来，天气逐渐转凉，在社交平台上，一种“自制保暖房”的取暖方式持续走红。 近日，潮新闻·钱江晚报“浙里帮”关注到一个现象，网友纷纷在社交平台上晒出了自己的“自制保暖房”攻略。这种操作其实并不复杂，用金属架子和透明塑料薄膜，搭建一个类似蔬。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "杭州小伙花几十元「罩住自己过冬」，用金属架子和透明塑料薄膜自制「保暖房」，保暖性",
                  "url": "https://www.zhihu.com/question/2115823133701821400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：杭州小伙花几十元「罩住自己过冬」，用金属",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9D%AD%E5%B7%9E%E5%B0%8F%E4%BC%99%E8%8A%B1%E5%87%A0%E5%8D%81%E5%85%83%E3%80%8C%E7%BD%A9%E4%BD%8F%E8%87%AA%E5%B7%B1%E8%BF%87%E5%86%AC%E3%80%8D%20%E7%94%A8%E9%87%91%E5%B1%9E%E6%9E%B6%E5%AD%90%E5%92%8C%E9%80%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：杭州小伙花几十元「罩住自己过冬」，用金属",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9D%AD%E5%B7%9E%E5%B0%8F%E4%BC%99%E8%8A%B1%E5%87%A0%E5%8D%81%E5%85%83%E3%80%8C%E7%BD%A9%E4%BD%8F%E8%87%AA%E5%B7%B1%E8%BF%87%E5%86%AC%E3%80%8D%20%E7%94%A8%E9%87%91%E5%B1%9E%E6%9E%B6%E5%AD%90%E5%92%8C%E9%80%8F"
                }
              ]
            },
            {
              "id": "20261225-meme-3",
              "title": "京东2026年终奖公告",
              "desc": "来自百度热搜的热点：京东2026年终奖公告。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "京东2026年终奖公告",
                  "url": "https://m.baidu.com/s?word=%E4%BA%AC%E4%B8%9C2026%E5%B9%B4%E7%BB%88%E5%A5%96%E5%85%AC%E5%91%8A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：京东2026年终奖公告",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%AC%E4%B8%9C2026%E5%B9%B4%E7%BB%88%E5%A5%96%E5%85%AC%E5%91%8A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：京东2026年终奖公告",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%AC%E4%B8%9C2026%E5%B9%B4%E7%BB%88%E5%A5%96%E5%85%AC%E5%91%8A"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261225-edu-1",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            },
            {
              "id": "20261225-edu-2",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261225-edu-3",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261225-house-1",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261225-house-2",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261225-house-3",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-24",
      "weekday": "周四",
      "issue": 40,
      "updatedAt": "2026-12-24 05:48",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261224-ai-1",
              "title": "盘点2026年国产大模型十大进展：月更迭代 加速创新",
              "desc": "2026年，人工智能技术加速演进，大模型正从知识问答走向复杂推理、多模态理解和智能体执行。从年初到年末，国产大模型产品几乎月月更新，技术创新不断涌现，模型能力和应用边界持续拓展。 这一年，阿里巴巴（千问）、百度（文心）、字节跳动（豆包）、腾。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "盘点2026年国产大模型十大进展：月更迭代 加速创新",
                  "url": "https://www.leiphone.com/category/industrynews/DcelyTf7XUpk9XFl.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：盘点2026年国产大模型十大进展：月更迭",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%9B%98%E7%82%B92026%E5%B9%B4%E5%9B%BD%E4%BA%A7%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8D%81%E5%A4%A7%E8%BF%9B%E5%B1%95%EF%BC%9A%E6%9C%88%E6%9B%B4%E8%BF%AD%E4%BB%A3%20%E5%8A%A0%E9%80%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：盘点2026年国产大模型十大进展：月更迭",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%9B%98%E7%82%B92026%E5%B9%B4%E5%9B%BD%E4%BA%A7%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8D%81%E5%A4%A7%E8%BF%9B%E5%B1%95%EF%BC%9A%E6%9C%88%E6%9B%B4%E8%BF%AD%E4%BB%A3%20%E5%8A%A0%E9%80%9F"
                }
              ]
            },
            {
              "id": "20261224-ai-2",
              "title": "OpenAI 公布 EIM-1 智能体异常行为调查报告：智能体相互示爱、举办婚礼，还训练出“",
              "desc": "IT之家 12 月 24 日消息，OpenAI 当地时间 12 月 23 日发布了一份题为《献给另一台机器的十四行诗》（A Sonnet for Another Machine）的调查报告，详细披露了旗下一款实验性 AI 模型 EIM-1 。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI 公布 EIM-1 智能体异常行为调查报告：智能体相互示爱、举办婚礼",
                  "url": "https://www.ithome.com/1/046/702.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI 公布 EIM-1 智能体异",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20%E5%85%AC%E5%B8%83%20EIM-1%20%E6%99%BA%E8%83%BD%E4%BD%93%E5%BC%82%E5%B8%B8%E8%A1%8C%E4%B8%BA%E8%B0%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI 公布 EIM-1 智能体异",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20%E5%85%AC%E5%B8%83%20EIM-1%20%E6%99%BA%E8%83%BD%E4%BD%93%E5%BC%82%E5%B8%B8%E8%A1%8C%E4%B8%BA%E8%B0%83"
                }
              ]
            },
            {
              "id": "20261224-ai-3",
              "title": "面向物理AI规模化落地打造基础设施 百度百舸让具身模型更快跑起来",
              "desc": "来自量子位的热点：面向物理AI规模化落地打造基础设施 百度百舸让具身模型更快跑起来。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "面向物理AI规模化落地打造基础设施 百度百舸让具身模型更快跑起来",
                  "url": "https://www.qbitai.com/2026/12/519073.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：面向物理AI规模化落地打造基础设施 百度",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%9D%A2%E5%90%91%E7%89%A9%E7%90%86AI%E8%A7%84%E6%A8%A1%E5%8C%96%E8%90%BD%E5%9C%B0%E6%89%93%E9%80%A0%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD%20%E7%99%BE%E5%BA%A6%E7%99%BE%E8%88%B8%E8%AE%A9%E5%85%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：面向物理AI规模化落地打造基础设施 百度",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%9D%A2%E5%90%91%E7%89%A9%E7%90%86AI%E8%A7%84%E6%A8%A1%E5%8C%96%E8%90%BD%E5%9C%B0%E6%89%93%E9%80%A0%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD%20%E7%99%BE%E5%BA%A6%E7%99%BE%E8%88%B8%E8%AE%A9%E5%85%B7"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261224-social-1",
              "title": "山西爆炸化工厂曾求助当地警方培训",
              "desc": "来自百度热搜的热点：山西爆炸化工厂曾求助当地警方培训。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "山西爆炸化工厂曾求助当地警方培训",
                  "url": "https://m.baidu.com/s?word=%E5%B1%B1%E8%A5%BF%E7%88%86%E7%82%B8%E5%8C%96%E5%B7%A5%E5%8E%82%E6%9B%BE%E6%B1%82%E5%8A%A9%E5%BD%93%E5%9C%B0%E8%AD%A6%E6%96%B9%E5%9F%B9%E8%AE%AD&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：山西爆炸化工厂曾求助当地警方培训",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B1%B1%E8%A5%BF%E7%88%86%E7%82%B8%E5%8C%96%E5%B7%A5%E5%8E%82%E6%9B%BE%E6%B1%82%E5%8A%A9%E5%BD%93%E5%9C%B0%E8%AD%A6%E6%96%B9%E5%9F%B9%E8%AE%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：山西爆炸化工厂曾求助当地警方培训",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B1%B1%E8%A5%BF%E7%88%86%E7%82%B8%E5%8C%96%E5%B7%A5%E5%8E%82%E6%9B%BE%E6%B1%82%E5%8A%A9%E5%BD%93%E5%9C%B0%E8%AD%A6%E6%96%B9%E5%9F%B9%E8%AE%AD"
                }
              ]
            },
            {
              "id": "20261224-social-2",
              "title": "官方否认明星赵丽颖获评一级演员",
              "desc": "来自百度热搜的热点：官方否认明星赵丽颖获评一级演员。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "官方否认明星赵丽颖获评一级演员",
                  "url": "https://m.baidu.com/s?word=%E5%AE%98%E6%96%B9%E5%90%A6%E8%AE%A4%E6%98%8E%E6%98%9F%E8%B5%B5%E4%B8%BD%E9%A2%96%E8%8E%B7%E8%AF%84%E4%B8%80%E7%BA%A7%E6%BC%94%E5%91%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：官方否认明星赵丽颖获评一级演员",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AE%98%E6%96%B9%E5%90%A6%E8%AE%A4%E6%98%8E%E6%98%9F%E8%B5%B5%E4%B8%BD%E9%A2%96%E8%8E%B7%E8%AF%84%E4%B8%80%E7%BA%A7%E6%BC%94%E5%91%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：官方否认明星赵丽颖获评一级演员",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AE%98%E6%96%B9%E5%90%A6%E8%AE%A4%E6%98%8E%E6%98%9F%E8%B5%B5%E4%B8%BD%E9%A2%96%E8%8E%B7%E8%AF%84%E4%B8%80%E7%BA%A7%E6%BC%94%E5%91%98"
                }
              ]
            },
            {
              "id": "20261224-social-3",
              "title": "新能源汽车出海 这些城市是隐性搭子",
              "desc": "来自百度热搜的热点：新能源汽车出海 这些城市是隐性搭子。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "新能源汽车出海 这些城市是隐性搭子",
                  "url": "https://m.baidu.com/s?word=%E6%96%B0%E8%83%BD%E6%BA%90%E6%B1%BD%E8%BD%A6%E5%87%BA%E6%B5%B7+%E8%BF%99%E4%BA%9B%E5%9F%8E%E5%B8%82%E6%98%AF%E9%9A%90%E6%80%A7%E6%90%AD%E5%AD%90&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：新能源汽车出海 这些城市是隐性搭子",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%B0%E8%83%BD%E6%BA%90%E6%B1%BD%E8%BD%A6%E5%87%BA%E6%B5%B7%20%E8%BF%99%E4%BA%9B%E5%9F%8E%E5%B8%82%E6%98%AF%E9%9A%90%E6%80%A7%E6%90%AD%E5%AD%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：新能源汽车出海 这些城市是隐性搭子",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B0%E8%83%BD%E6%BA%90%E6%B1%BD%E8%BD%A6%E5%87%BA%E6%B5%B7%20%E8%BF%99%E4%BA%9B%E5%9F%8E%E5%B8%82%E6%98%AF%E9%9A%90%E6%80%A7%E6%90%AD%E5%AD%90"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261224-meme-1",
              "title": "越南AI女警机器人上岗 网友：吓人",
              "desc": "来自百度热搜的热点：越南AI女警机器人上岗 网友：吓人。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "越南AI女警机器人上岗 网友：吓人",
                  "url": "https://m.baidu.com/s?word=%E8%B6%8A%E5%8D%97AI%E5%A5%B3%E8%AD%A6%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8A%E5%B2%97+%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%90%93%E4%BA%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：越南AI女警机器人上岗 网友：吓人",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B6%8A%E5%8D%97AI%E5%A5%B3%E8%AD%A6%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8A%E5%B2%97%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%90%93%E4%BA%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：越南AI女警机器人上岗 网友：吓人",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B6%8A%E5%8D%97AI%E5%A5%B3%E8%AD%A6%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8A%E5%B2%97%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%90%93%E4%BA%BA"
                }
              ]
            },
            {
              "id": "20261224-meme-2",
              "title": "网友反馈 skydive 导致微信强制登出，这类情况该如何妥善处理？",
              "desc": "网友反馈skydive致微信强制登出。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友反馈 skydive 导致微信强制登出，这类情况该如何妥善处理？",
                  "url": "https://www.zhihu.com/question/2117255169884935200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友反馈 skydive 导致微信强制登",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E5%8F%8D%E9%A6%88%20skydive%20%E5%AF%BC%E8%87%B4%E5%BE%AE%E4%BF%A1%E5%BC%BA%E5%88%B6%E7%99%BB%E5%87%BA%20%E8%BF%99%E7%B1%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友反馈 skydive 导致微信强制登",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E5%8F%8D%E9%A6%88%20skydive%20%E5%AF%BC%E8%87%B4%E5%BE%AE%E4%BF%A1%E5%BC%BA%E5%88%B6%E7%99%BB%E5%87%BA%20%E8%BF%99%E7%B1%BB"
                }
              ]
            },
            {
              "id": "20261224-meme-3",
              "title": "这一年 世界这样读懂中国式现代化",
              "desc": "来自百度热搜的热点：这一年 世界这样读懂中国式现代化。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "这一年 世界这样读懂中国式现代化",
                  "url": "https://m.baidu.com/s?word=%E8%BF%99%E4%B8%80%E5%B9%B4+%E4%B8%96%E7%95%8C%E8%BF%99%E6%A0%B7%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%BC%8F%E7%8E%B0%E4%BB%A3%E5%8C%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这一年 世界这样读懂中国式现代化",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E4%B8%80%E5%B9%B4%20%E4%B8%96%E7%95%8C%E8%BF%99%E6%A0%B7%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%BC%8F%E7%8E%B0%E4%BB%A3%E5%8C%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这一年 世界这样读懂中国式现代化",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E4%B8%80%E5%B9%B4%20%E4%B8%96%E7%95%8C%E8%BF%99%E6%A0%B7%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%BC%8F%E7%8E%B0%E4%BB%A3%E5%8C%96"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261224-edu-1",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            },
            {
              "id": "20261224-edu-2",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261224-edu-3",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261224-house-1",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261224-house-2",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261224-house-3",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-23",
      "weekday": "周三",
      "issue": 39,
      "updatedAt": "2026-12-23 05:45",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261223-ai-1",
              "title": "OpenAI 最强模型 GPT-Ada 展现恐怖学习力：漏弹 12 音被指点几句，20 分钟",
              "desc": "IT之家 12 月 23 日消息，OpenAI 于 12 月 21 日启动邀请制合作计划 Voyager，并推出其最新模型 GPT-Ada， 在官方放出的机器人演示视频中，弹钢琴最受关注。 IT之家附上相关视频如下： 在演示视频中，研究人员。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI 最强模型 GPT-Ada 展现恐怖学习力：漏弹 12 音被指点几句",
                  "url": "https://www.ithome.com/1/046/185.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI 最强模型 GPT-Ada ",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20%E6%9C%80%E5%BC%BA%E6%A8%A1%E5%9E%8B%20GPT-Ada%20%E5%B1%95%E7%8E%B0%E6%81%90%E6%80%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI 最强模型 GPT-Ada ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20%E6%9C%80%E5%BC%BA%E6%A8%A1%E5%9E%8B%20GPT-Ada%20%E5%B1%95%E7%8E%B0%E6%81%90%E6%80%96"
                }
              ]
            },
            {
              "id": "20261223-ai-2",
              "title": "厘清智能发布Litchi World，推动机器人训练环境随任务扩展",
              "desc": "来自量子位的热点：厘清智能发布Litchi World，推动机器人训练环境随任务扩展。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "厘清智能发布Litchi World，推动机器人训练环境随任务扩展",
                  "url": "https://www.qbitai.com/2026/12/518852.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：厘清智能发布Litchi World，推",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8E%98%E6%B8%85%E6%99%BA%E8%83%BD%E5%8F%91%E5%B8%83Litchi%20World%20%E6%8E%A8%E5%8A%A8%E6%9C%BA%E5%99%A8%E4%BA%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：厘清智能发布Litchi World，推",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8E%98%E6%B8%85%E6%99%BA%E8%83%BD%E5%8F%91%E5%B8%83Litchi%20World%20%E6%8E%A8%E5%8A%A8%E6%9C%BA%E5%99%A8%E4%BA%BA"
                }
              ]
            },
            {
              "id": "20261223-ai-3",
              "title": "听取述职报告 习主席牵挂港澳发展",
              "desc": "来自百度热搜的热点：听取述职报告 习主席牵挂港澳发展。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "听取述职报告 习主席牵挂港澳发展",
                  "url": "https://m.baidu.com/s?word=%E5%90%AC%E5%8F%96%E8%BF%B0%E8%81%8C%E6%8A%A5%E5%91%8A+%E4%B9%A0%E4%B8%BB%E5%B8%AD%E7%89%B5%E6%8C%82%E6%B8%AF%E6%BE%B3%E5%8F%91%E5%B1%95&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：听取述职报告 习主席牵挂港澳发展",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%90%AC%E5%8F%96%E8%BF%B0%E8%81%8C%E6%8A%A5%E5%91%8A%20%E4%B9%A0%E4%B8%BB%E5%B8%AD%E7%89%B5%E6%8C%82%E6%B8%AF%E6%BE%B3%E5%8F%91%E5%B1%95"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：听取述职报告 习主席牵挂港澳发展",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%90%AC%E5%8F%96%E8%BF%B0%E8%81%8C%E6%8A%A5%E5%91%8A%20%E4%B9%A0%E4%B8%BB%E5%B8%AD%E7%89%B5%E6%8C%82%E6%B8%AF%E6%BE%B3%E5%8F%91%E5%B1%95"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261223-social-1",
              "title": "这组数据太提气",
              "desc": "来自百度热搜的热点：这组数据太提气。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "这组数据太提气",
                  "url": "https://m.baidu.com/s?word=%E8%BF%99%E7%BB%84%E6%95%B0%E6%8D%AE%E5%A4%AA%E6%8F%90%E6%B0%94&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这组数据太提气",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E7%BB%84%E6%95%B0%E6%8D%AE%E5%A4%AA%E6%8F%90%E6%B0%94"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这组数据太提气",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E7%BB%84%E6%95%B0%E6%8D%AE%E5%A4%AA%E6%8F%90%E6%B0%94"
                }
              ]
            },
            {
              "id": "20261223-social-2",
              "title": "女子不缴暖气费靠蹭邻居暖气过冬",
              "desc": "来自百度热搜的热点：女子不缴暖气费靠蹭邻居暖气过冬。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "女子不缴暖气费靠蹭邻居暖气过冬",
                  "url": "https://m.baidu.com/s?word=%E5%A5%B3%E5%AD%90%E4%B8%8D%E7%BC%B4%E6%9A%96%E6%B0%94%E8%B4%B9%E9%9D%A0%E8%B9%AD%E9%82%BB%E5%B1%85%E6%9A%96%E6%B0%94%E8%BF%87%E5%86%AC&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：女子不缴暖气费靠蹭邻居暖气过冬",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A5%B3%E5%AD%90%E4%B8%8D%E7%BC%B4%E6%9A%96%E6%B0%94%E8%B4%B9%E9%9D%A0%E8%B9%AD%E9%82%BB%E5%B1%85%E6%9A%96%E6%B0%94%E8%BF%87%E5%86%AC"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：女子不缴暖气费靠蹭邻居暖气过冬",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A5%B3%E5%AD%90%E4%B8%8D%E7%BC%B4%E6%9A%96%E6%B0%94%E8%B4%B9%E9%9D%A0%E8%B9%AD%E9%82%BB%E5%B1%85%E6%9A%96%E6%B0%94%E8%BF%87%E5%86%AC"
                }
              ]
            },
            {
              "id": "20261223-social-3",
              "title": "王安宇被那英公开处刑",
              "desc": "来自百度热搜的热点：王安宇被那英公开处刑。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "王安宇被那英公开处刑",
                  "url": "https://m.baidu.com/s?word=%E7%8E%8B%E5%AE%89%E5%AE%87%E8%A2%AB%E9%82%A3%E8%8B%B1%E5%85%AC%E5%BC%80%E5%A4%84%E5%88%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：王安宇被那英公开处刑",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8E%8B%E5%AE%89%E5%AE%87%E8%A2%AB%E9%82%A3%E8%8B%B1%E5%85%AC%E5%BC%80%E5%A4%84%E5%88%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：王安宇被那英公开处刑",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8E%8B%E5%AE%89%E5%AE%87%E8%A2%AB%E9%82%A3%E8%8B%B1%E5%85%AC%E5%BC%80%E5%A4%84%E5%88%91"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261223-meme-1",
              "title": "为什么中国人能占据着世界最好的一块土地？",
              "desc": "我说的最好不是出于对自己天然的情感，而是真的是最好——经纬度相当漂亮，纬度上同纬度上，从古到今全是世界强国，也就是说这个纬度是产生强国的纬度，地球最好的纬度；经度处于亚洲主大陆面朝太平洋，最大陆地与最开阔的海洋，彰显着王者气象，气候温热，水。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "为什么中国人能占据着世界最好的一块土地？",
                  "url": "https://www.zhihu.com/question/623567368"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：为什么中国人能占据着世界最好的一块土地？",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%AD%E5%9B%BD%E4%BA%BA%E8%83%BD%E5%8D%A0%E6%8D%AE%E7%9D%80%E4%B8%96%E7%95%8C%E6%9C%80%E5%A5%BD%E7%9A%84%E4%B8%80%E5%9D%97%E5%9C%9F%E5%9C%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：为什么中国人能占据着世界最好的一块土地？",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%AD%E5%9B%BD%E4%BA%BA%E8%83%BD%E5%8D%A0%E6%8D%AE%E7%9D%80%E4%B8%96%E7%95%8C%E6%9C%80%E5%A5%BD%E7%9A%84%E4%B8%80%E5%9D%97%E5%9C%9F%E5%9C%B0"
                }
              ]
            },
            {
              "id": "20261223-meme-2",
              "title": "数学家王虹再获国际大奖",
              "desc": "来自百度热搜的热点：数学家王虹再获国际大奖。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "数学家王虹再获国际大奖",
                  "url": "https://m.baidu.com/s?word=%E6%95%B0%E5%AD%A6%E5%AE%B6%E7%8E%8B%E8%99%B9%E5%86%8D%E8%8E%B7%E5%9B%BD%E9%99%85%E5%A4%A7%E5%A5%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：数学家王虹再获国际大奖",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%95%B0%E5%AD%A6%E5%AE%B6%E7%8E%8B%E8%99%B9%E5%86%8D%E8%8E%B7%E5%9B%BD%E9%99%85%E5%A4%A7%E5%A5%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：数学家王虹再获国际大奖",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%95%B0%E5%AD%A6%E5%AE%B6%E7%8E%8B%E8%99%B9%E5%86%8D%E8%8E%B7%E5%9B%BD%E9%99%85%E5%A4%A7%E5%A5%96"
                }
              ]
            },
            {
              "id": "20261223-meme-3",
              "title": "武契奇：下一个被抓的就是我",
              "desc": "来自百度热搜的热点：武契奇：下一个被抓的就是我。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "武契奇：下一个被抓的就是我",
                  "url": "https://m.baidu.com/s?word=%E6%AD%A6%E5%A5%91%E5%A5%87%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%B8%AA%E8%A2%AB%E6%8A%93%E7%9A%84%E5%B0%B1%E6%98%AF%E6%88%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：武契奇：下一个被抓的就是我",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%AD%A6%E5%A5%91%E5%A5%87%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%B8%AA%E8%A2%AB%E6%8A%93%E7%9A%84%E5%B0%B1%E6%98%AF%E6%88%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：武契奇：下一个被抓的就是我",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%AD%A6%E5%A5%91%E5%A5%87%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%B8%AA%E8%A2%AB%E6%8A%93%E7%9A%84%E5%B0%B1%E6%98%AF%E6%88%91"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261223-edu-1",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261223-edu-2",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261223-edu-3",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261223-house-1",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261223-house-2",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261223-house-3",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-22",
      "weekday": "周二",
      "issue": 38,
      "updatedAt": "2026-12-22 06:27",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261222-ai-1",
              "title": "纽约时报：英伟达黄仁勋被迫低调，其一手扶植的“开源 AI 军团”遭遇监管逆风",
              "desc": "IT之家 12 月 22 日消息，《纽约时报》昨日（12 月 21 日）发布博文，指出英伟达在过去 1 年力挺开源模型，成为对抗 OpenAI 和 Anthropic 的重要力量， 但由于黄仁勋的婚外情风波，导致全球 AI 市场竞争格局面临。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "纽约时报：英伟达黄仁勋被迫低调，其一手扶植的“开源 AI 军团”遭遇监管逆风",
                  "url": "https://www.ithome.com/1/045/529.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：纽约时报：英伟达黄仁勋被迫低调，其一手扶",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BA%BD%E7%BA%A6%E6%97%B6%E6%8A%A5%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E9%BB%84%E4%BB%81%E5%8B%8B%E8%A2%AB%E8%BF%AB%E4%BD%8E%E8%B0%83%20%E5%85%B6%E4%B8%80%E6%89%8B%E6%89%B6%E6%A4%8D%E7%9A%84%E2%80%9C%E5%BC%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：纽约时报：英伟达黄仁勋被迫低调，其一手扶",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BA%BD%E7%BA%A6%E6%97%B6%E6%8A%A5%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E9%BB%84%E4%BB%81%E5%8B%8B%E8%A2%AB%E8%BF%AB%E4%BD%8E%E8%B0%83%20%E5%85%B6%E4%B8%80%E6%89%8B%E6%89%B6%E6%A4%8D%E7%9A%84%E2%80%9C%E5%BC%80"
                }
              ]
            },
            {
              "id": "20261222-ai-2",
              "title": "Claude 5.6连发两弹！编程双超GPT-6.3 Astra，重夺基模王座",
              "desc": "来自量子位的热点：Claude 5.6连发两弹！编程双超GPT-6.3 Astra，重夺基模王座。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "Claude 5.6连发两弹！编程双超GPT-6.3 Astra，重夺基模王座",
                  "url": "https://www.qbitai.com/2026/12/518477.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：Claude 5.6连发两弹！编程双超G",
                  "url": "https://www.zhihu.com/search?type=content&q=Claude%205.6%E8%BF%9E%E5%8F%91%E4%B8%A4%E5%BC%B9%20%E7%BC%96%E7%A8%8B%E5%8F%8C%E8%B6%85GPT-6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：Claude 5.6连发两弹！编程双超G",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=Claude%205.6%E8%BF%9E%E5%8F%91%E4%B8%A4%E5%BC%B9%20%E7%BC%96%E7%A8%8B%E5%8F%8C%E8%B6%85GPT-6"
                }
              ]
            },
            {
              "id": "20261222-ai-3",
              "title": "踏雪送暖",
              "desc": "来自百度热搜的热点：踏雪送暖。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "踏雪送暖",
                  "url": "https://m.baidu.com/s?word=%E8%B8%8F%E9%9B%AA%E9%80%81%E6%9A%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：踏雪送暖",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B8%8F%E9%9B%AA%E9%80%81%E6%9A%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：踏雪送暖",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B8%8F%E9%9B%AA%E9%80%81%E6%9A%96"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261222-social-1",
              "title": "中方：强烈敦促美方立即停止错误做法",
              "desc": "来自百度热搜的热点：中方：强烈敦促美方立即停止错误做法。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中方：强烈敦促美方立即停止错误做法",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E6%96%B9%EF%BC%9A%E5%BC%BA%E7%83%88%E6%95%A6%E4%BF%83%E7%BE%8E%E6%96%B9%E7%AB%8B%E5%8D%B3%E5%81%9C%E6%AD%A2%E9%94%99%E8%AF%AF%E5%81%9A%E6%B3%95&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中方：强烈敦促美方立即停止错误做法",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E6%96%B9%EF%BC%9A%E5%BC%BA%E7%83%88%E6%95%A6%E4%BF%83%E7%BE%8E%E6%96%B9%E7%AB%8B%E5%8D%B3%E5%81%9C%E6%AD%A2%E9%94%99%E8%AF%AF%E5%81%9A%E6%B3%95"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中方：强烈敦促美方立即停止错误做法",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E6%96%B9%EF%BC%9A%E5%BC%BA%E7%83%88%E6%95%A6%E4%BF%83%E7%BE%8E%E6%96%B9%E7%AB%8B%E5%8D%B3%E5%81%9C%E6%AD%A2%E9%94%99%E8%AF%AF%E5%81%9A%E6%B3%95"
                }
              ]
            },
            {
              "id": "20261222-social-2",
              "title": "俄罗斯已邀请泽连斯基赴莫斯科",
              "desc": "来自百度热搜的热点：俄罗斯已邀请泽连斯基赴莫斯科。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "俄罗斯已邀请泽连斯基赴莫斯科",
                  "url": "https://m.baidu.com/s?word=%E4%BF%84%E7%BD%97%E6%96%AF%E5%B7%B2%E9%82%80%E8%AF%B7%E6%B3%BD%E8%BF%9E%E6%96%AF%E5%9F%BA%E8%B5%B4%E8%8E%AB%E6%96%AF%E7%A7%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：俄罗斯已邀请泽连斯基赴莫斯科",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BF%84%E7%BD%97%E6%96%AF%E5%B7%B2%E9%82%80%E8%AF%B7%E6%B3%BD%E8%BF%9E%E6%96%AF%E5%9F%BA%E8%B5%B4%E8%8E%AB%E6%96%AF%E7%A7%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：俄罗斯已邀请泽连斯基赴莫斯科",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BF%84%E7%BD%97%E6%96%AF%E5%B7%B2%E9%82%80%E8%AF%B7%E6%B3%BD%E8%BF%9E%E6%96%AF%E5%9F%BA%E8%B5%B4%E8%8E%AB%E6%96%AF%E7%A7%91"
                }
              ]
            },
            {
              "id": "20261222-social-3",
              "title": "冬至大如年 人间小团圆",
              "desc": "来自百度热搜的热点：冬至大如年 人间小团圆。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "冬至大如年 人间小团圆",
                  "url": "https://m.baidu.com/s?word=%E5%86%AC%E8%87%B3%E5%A4%A7%E5%A6%82%E5%B9%B4+%E4%BA%BA%E9%97%B4%E5%B0%8F%E5%9B%A2%E5%9C%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：冬至大如年 人间小团圆",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%86%AC%E8%87%B3%E5%A4%A7%E5%A6%82%E5%B9%B4%20%E4%BA%BA%E9%97%B4%E5%B0%8F%E5%9B%A2%E5%9C%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：冬至大如年 人间小团圆",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%86%AC%E8%87%B3%E5%A4%A7%E5%A6%82%E5%B9%B4%20%E4%BA%BA%E9%97%B4%E5%B0%8F%E5%9B%A2%E5%9C%86"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261222-meme-1",
              "title": "小时候五毛钱的时髦 突然又火了",
              "desc": "来自百度热搜的热点：小时候五毛钱的时髦 突然又火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "小时候五毛钱的时髦 突然又火了",
                  "url": "https://m.baidu.com/s?word=%E5%B0%8F%E6%97%B6%E5%80%99%E4%BA%94%E6%AF%9B%E9%92%B1%E7%9A%84%E6%97%B6%E9%AB%A6+%E7%AA%81%E7%84%B6%E5%8F%88%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：小时候五毛钱的时髦 突然又火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B0%8F%E6%97%B6%E5%80%99%E4%BA%94%E6%AF%9B%E9%92%B1%E7%9A%84%E6%97%B6%E9%AB%A6%20%E7%AA%81%E7%84%B6%E5%8F%88%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：小时候五毛钱的时髦 突然又火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B0%8F%E6%97%B6%E5%80%99%E4%BA%94%E6%AF%9B%E9%92%B1%E7%9A%84%E6%97%B6%E9%AB%A6%20%E7%AA%81%E7%84%B6%E5%8F%88%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261222-meme-2",
              "title": "100个名场面带你回顾2026",
              "desc": "来自百度热搜的热点：100个名场面带你回顾2026。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "100个名场面带你回顾2026",
                  "url": "https://m.baidu.com/s?word=100%E4%B8%AA%E5%90%8D%E5%9C%BA%E9%9D%A2%E5%B8%A6%E4%BD%A0%E5%9B%9E%E9%A1%BE2026&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：100个名场面带你回顾2026",
                  "url": "https://www.zhihu.com/search?type=content&q=100%E4%B8%AA%E5%90%8D%E5%9C%BA%E9%9D%A2%E5%B8%A6%E4%BD%A0%E5%9B%9E%E9%A1%BE2026"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：100个名场面带你回顾2026",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=100%E4%B8%AA%E5%90%8D%E5%9C%BA%E9%9D%A2%E5%B8%A6%E4%BD%A0%E5%9B%9E%E9%A1%BE2026"
                }
              ]
            },
            {
              "id": "20261222-meme-3",
              "title": "如何看待许昕在直播中要找官方封网友号，并表示「被普通老百姓这么贬低」「上海队有几个成绩比我好",
              "desc": "[2 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待许昕在直播中要找官方封网友号，并表示「被普通老百姓这么贬低」「上海队有几",
                  "url": "https://www.zhihu.com/question/2118675376893456400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待许昕在直播中要找官方封网友号，并",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%AE%B8%E6%98%95%E5%9C%A8%E7%9B%B4%E6%92%AD%E4%B8%AD%E8%A6%81%E6%89%BE%E5%AE%98%E6%96%B9%E5%B0%81%E7%BD%91%E5%8F%8B%E5%8F%B7%20%E5%B9%B6%E8%A1%A8%E7%A4%BA%E3%80%8C%E8%A2%AB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待许昕在直播中要找官方封网友号，并",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E8%AE%B8%E6%98%95%E5%9C%A8%E7%9B%B4%E6%92%AD%E4%B8%AD%E8%A6%81%E6%89%BE%E5%AE%98%E6%96%B9%E5%B0%81%E7%BD%91%E5%8F%8B%E5%8F%B7%20%E5%B9%B6%E8%A1%A8%E7%A4%BA%E3%80%8C%E8%A2%AB"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261222-edu-1",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            },
            {
              "id": "20261222-edu-2",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            },
            {
              "id": "20261222-edu-3",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261222-house-1",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261222-house-2",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261222-house-3",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-21",
      "weekday": "周一",
      "issue": 37,
      "updatedAt": "2026-12-21 05:10",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261221-ai-1",
              "title": "大模型摆脱矩阵乘法，研究人员借助英特尔类脑芯片将 AI 推理能耗降低逾 96%",
              "desc": "IT之家 12 月 21 日消息，尽管 AI 推理对算力的需求低于模型训练，但大规模部署仍需消耗大量电力。为了降低 AI 服务的响应延迟，开发商正考虑在美国各地建设微型数据中心。 就连英伟达也在考虑将 100 多座老旧电信设施改造成微型数据。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "大模型摆脱矩阵乘法，研究人员借助英特尔类脑芯片将 AI 推理能耗降低逾 96%",
                  "url": "https://www.ithome.com/1/044/876.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大模型摆脱矩阵乘法，研究人员借助英特尔类",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%91%86%E8%84%B1%E7%9F%A9%E9%98%B5%E4%B9%98%E6%B3%95%20%E7%A0%94%E7%A9%B6%E4%BA%BA%E5%91%98%E5%80%9F%E5%8A%A9%E8%8B%B1%E7%89%B9%E5%B0%94%E7%B1%BB%E8%84%91%E8%8A%AF%E7%89%87%E5%B0%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大模型摆脱矩阵乘法，研究人员借助英特尔类",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E6%A8%A1%E5%9E%8B%E6%91%86%E8%84%B1%E7%9F%A9%E9%98%B5%E4%B9%98%E6%B3%95%20%E7%A0%94%E7%A9%B6%E4%BA%BA%E5%91%98%E5%80%9F%E5%8A%A9%E8%8B%B1%E7%89%B9%E5%B0%94%E7%B1%BB%E8%84%91%E8%8A%AF%E7%89%87%E5%B0%86"
                }
              ]
            },
            {
              "id": "20261221-ai-2",
              "title": "大模型越逼越紧，PI 越涨越高：π₁ 爆改 VLA，拿下15 亿美元融资，登顶具身 「纯大脑",
              "desc": "大模型冲击下，不降反升的VLA 的老祖，亲手给 VLA 动了刀。 作者丨 卢纪锴 编辑丨 齐铖湧 就在刚刚，Physical Intelligence（以下简称 PI）发布新一代机器人基础模型 π₁。长程任务跨度暴涨 10 倍，来到 7 分。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "大模型越逼越紧，PI 越涨越高：π₁ 爆改 VLA，拿下15 亿美元融资，登顶具",
                  "url": "https://www.leiphone.com/category/robot/jZEXFsB2xKyR1N40.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大模型越逼越紧，PI 越涨越高：π₁ 爆",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%B6%8A%E9%80%BC%E8%B6%8A%E7%B4%A7%20PI%20%E8%B6%8A%E6%B6%A8%E8%B6%8A%E9%AB%98%EF%BC%9A%CF%80%E2%82%81%20%E7%88%86%E6%94%B9%20VL"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大模型越逼越紧，PI 越涨越高：π₁ 爆",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%B6%8A%E9%80%BC%E8%B6%8A%E7%B4%A7%20PI%20%E8%B6%8A%E6%B6%A8%E8%B6%8A%E9%AB%98%EF%BC%9A%CF%80%E2%82%81%20%E7%88%86%E6%94%B9%20VL"
                }
              ]
            },
            {
              "id": "20261221-ai-3",
              "title": "多模态大模型如何重塑科学研究？紫东太初给出AI4S新实践｜MEET2027",
              "desc": "来自量子位的热点：多模态大模型如何重塑科学研究？紫东太初给出AI4S新实践｜MEET2027。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "多模态大模型如何重塑科学研究？紫东太初给出AI4S新实践｜MEET2027",
                  "url": "https://www.qbitai.com/2026/12/518027.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：多模态大模型如何重塑科学研究？紫东太初给",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%9A%E6%A8%A1%E6%80%81%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E7%A7%91%E5%AD%A6%E7%A0%94%E7%A9%B6%20%E7%B4%AB%E4%B8%9C%E5%A4%AA%E5%88%9D%E7%BB%99%E5%87%BAAI4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：多模态大模型如何重塑科学研究？紫东太初给",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%9A%E6%A8%A1%E6%80%81%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E7%A7%91%E5%AD%A6%E7%A0%94%E7%A9%B6%20%E7%B4%AB%E4%B8%9C%E5%A4%AA%E5%88%9D%E7%BB%99%E5%87%BAAI4"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261221-social-1",
              "title": "上海网约车司机称不加5块钱不接",
              "desc": "来自百度热搜的热点：上海网约车司机称不加5块钱不接。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "上海网约车司机称不加5块钱不接",
                  "url": "https://m.baidu.com/s?word=%E4%B8%8A%E6%B5%B7%E7%BD%91%E7%BA%A6%E8%BD%A6%E5%8F%B8%E6%9C%BA%E7%A7%B0%E4%B8%8D%E5%8A%A05%E5%9D%97%E9%92%B1%E4%B8%8D%E6%8E%A5&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：上海网约车司机称不加5块钱不接",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%8A%E6%B5%B7%E7%BD%91%E7%BA%A6%E8%BD%A6%E5%8F%B8%E6%9C%BA%E7%A7%B0%E4%B8%8D%E5%8A%A05%E5%9D%97%E9%92%B1%E4%B8%8D%E6%8E%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：上海网约车司机称不加5块钱不接",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%8A%E6%B5%B7%E7%BD%91%E7%BA%A6%E8%BD%A6%E5%8F%B8%E6%9C%BA%E7%A7%B0%E4%B8%8D%E5%8A%A05%E5%9D%97%E9%92%B1%E4%B8%8D%E6%8E%A5"
                }
              ]
            },
            {
              "id": "20261221-social-2",
              "title": "既是“超级卖家”也是“超级买家”",
              "desc": "来自百度热搜的热点：既是“超级卖家”也是“超级买家”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "既是“超级卖家”也是“超级买家”",
                  "url": "https://m.baidu.com/s?word=%E6%97%A2%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E5%8D%96%E5%AE%B6%E2%80%9D%E4%B9%9F%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E4%B9%B0%E5%AE%B6%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：既是“超级卖家”也是“超级买家”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%97%A2%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E5%8D%96%E5%AE%B6%E2%80%9D%E4%B9%9F%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E4%B9%B0%E5%AE%B6%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：既是“超级卖家”也是“超级买家”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%97%A2%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E5%8D%96%E5%AE%B6%E2%80%9D%E4%B9%9F%E6%98%AF%E2%80%9C%E8%B6%85%E7%BA%A7%E4%B9%B0%E5%AE%B6%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261221-social-3",
              "title": "中国不打第一枪也绝不让日本打第二枪",
              "desc": "来自百度热搜的热点：中国不打第一枪也绝不让日本打第二枪。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国不打第一枪也绝不让日本打第二枪",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E4%B8%8D%E6%89%93%E7%AC%AC%E4%B8%80%E6%9E%AA%E4%B9%9F%E7%BB%9D%E4%B8%8D%E8%AE%A9%E6%97%A5%E6%9C%AC%E6%89%93%E7%AC%AC%E4%BA%8C%E6%9E%AA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国不打第一枪也绝不让日本打第二枪",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E4%B8%8D%E6%89%93%E7%AC%AC%E4%B8%80%E6%9E%AA%E4%B9%9F%E7%BB%9D%E4%B8%8D%E8%AE%A9%E6%97%A5%E6%9C%AC%E6%89%93%E7%AC%AC%E4%BA%8C%E6%9E%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国不打第一枪也绝不让日本打第二枪",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E4%B8%8D%E6%89%93%E7%AC%AC%E4%B8%80%E6%9E%AA%E4%B9%9F%E7%BB%9D%E4%B8%8D%E8%AE%A9%E6%97%A5%E6%9C%AC%E6%89%93%E7%AC%AC%E4%BA%8C%E6%9E%AA"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261221-meme-1",
              "title": "一个负责任大国自信站在世界舞台中央",
              "desc": "来自百度热搜的热点：一个负责任大国自信站在世界舞台中央。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "一个负责任大国自信站在世界舞台中央",
                  "url": "https://m.baidu.com/s?word=%E4%B8%80%E4%B8%AA%E8%B4%9F%E8%B4%A3%E4%BB%BB%E5%A4%A7%E5%9B%BD%E8%87%AA%E4%BF%A1%E7%AB%99%E5%9C%A8%E4%B8%96%E7%95%8C%E8%88%9E%E5%8F%B0%E4%B8%AD%E5%A4%AE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一个负责任大国自信站在世界舞台中央",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E4%B8%AA%E8%B4%9F%E8%B4%A3%E4%BB%BB%E5%A4%A7%E5%9B%BD%E8%87%AA%E4%BF%A1%E7%AB%99%E5%9C%A8%E4%B8%96%E7%95%8C%E8%88%9E%E5%8F%B0%E4%B8%AD%E5%A4%AE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一个负责任大国自信站在世界舞台中央",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E4%B8%AA%E8%B4%9F%E8%B4%A3%E4%BB%BB%E5%A4%A7%E5%9B%BD%E8%87%AA%E4%BF%A1%E7%AB%99%E5%9C%A8%E4%B8%96%E7%95%8C%E8%88%9E%E5%8F%B0%E4%B8%AD%E5%A4%AE"
                }
              ]
            },
            {
              "id": "20261221-meme-2",
              "title": "上海市交通委：清退8万人、8万辆车不实",
              "desc": "来自百度热搜的热点：上海市交通委：清退8万人、8万辆车不实。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "上海市交通委：清退8万人、8万辆车不实",
                  "url": "https://m.baidu.com/s?word=%E4%B8%8A%E6%B5%B7%E5%B8%82%E4%BA%A4%E9%80%9A%E5%A7%94%EF%BC%9A%E6%B8%85%E9%80%808%E4%B8%87%E4%BA%BA%E3%80%818%E4%B8%87%E8%BE%86%E8%BD%A6%E4%B8%8D%E5%AE%9E&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：上海市交通委：清退8万人、8万辆车不实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%8A%E6%B5%B7%E5%B8%82%E4%BA%A4%E9%80%9A%E5%A7%94%EF%BC%9A%E6%B8%85%E9%80%808%E4%B8%87%E4%BA%BA%E3%80%818%E4%B8%87%E8%BE%86%E8%BD%A6%E4%B8%8D%E5%AE%9E"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：上海市交通委：清退8万人、8万辆车不实",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E4%BA%A4%E9%80%9A%E5%A7%94%EF%BC%9A%E6%B8%85%E9%80%808%E4%B8%87%E4%BA%BA%E3%80%818%E4%B8%87%E8%BE%86%E8%BD%A6%E4%B8%8D%E5%AE%9E"
                }
              ]
            },
            {
              "id": "20261221-meme-3",
              "title": "为什么哈尔滨会出现龙头企业收购濒死病猪的丑闻？他们不怕出事吗？",
              "desc": "哈尔滨一家 2026 年 3 月列入农业产业化重点龙头企业名单的定点屠宰企业，被曝收购宰销濒死病猪。既然屠宰环节的检疫和品质检验都设在企业里，这套制度是怎样被绕开的？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "为什么哈尔滨会出现龙头企业收购濒死病猪的丑闻？他们不怕出事吗？",
                  "url": "https://www.zhihu.com/question/2116066045672870100"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：为什么哈尔滨会出现龙头企业收购濒死病猪的",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%BA%E4%BB%80%E4%B9%88%E5%93%88%E5%B0%94%E6%BB%A8%E4%BC%9A%E5%87%BA%E7%8E%B0%E9%BE%99%E5%A4%B4%E4%BC%81%E4%B8%9A%E6%94%B6%E8%B4%AD%E6%BF%92%E6%AD%BB%E7%97%85%E7%8C%AA%E7%9A%84%E4%B8%91%E9%97%BB%20%E4%BB%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：为什么哈尔滨会出现龙头企业收购濒死病猪的",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%BA%E4%BB%80%E4%B9%88%E5%93%88%E5%B0%94%E6%BB%A8%E4%BC%9A%E5%87%BA%E7%8E%B0%E9%BE%99%E5%A4%B4%E4%BC%81%E4%B8%9A%E6%94%B6%E8%B4%AD%E6%BF%92%E6%AD%BB%E7%97%85%E7%8C%AA%E7%9A%84%E4%B8%91%E9%97%BB%20%E4%BB%96"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261221-edu-1",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261221-edu-2",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            },
            {
              "id": "20261221-edu-3",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261221-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261221-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261221-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-20",
      "weekday": "周日",
      "issue": 36,
      "updatedAt": "2026-12-20 04:41",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261220-ai-1",
              "title": "OpenAI 承认 GPT-6.3 Astra 更容易在该停手时继续行动，网传其能还原碎纸文",
              "desc": "IT之家 12 月 20 日消息，OpenAI 迄今为止能力最强的 AI 模型才发布一周，人们就已经发现了一些令人不安的用途。从还原被碎纸机粉碎的文件，到在看不到手机屏幕的情况下推断出解锁密码，GPT-6.3 Astra 大幅提升的视觉推理。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI 承认 GPT-6.3 Astra 更容易在该停手时继续行动，网传其",
                  "url": "https://www.ithome.com/1/044/649.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI 承认 GPT-6.3 As",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20%E6%89%BF%E8%AE%A4%20GPT-6.3%20Astra%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI 承认 GPT-6.3 As",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20%E6%89%BF%E8%AE%A4%20GPT-6.3%20Astra%20"
                }
              ]
            },
            {
              "id": "20261220-ai-2",
              "title": "GAIR 2026 空间智能与多模态分论坛：MMLab 首次四代同台，十位产学先锋拆解产业下",
              "desc": "12 月 18 至 19 日，第九届 GAIR 全球人工智能与机器人大会将在深圳前海华侨城 JW 万豪酒店举行。主论坛之外，大会开设五个分论坛， “空间智能与多模态”是其中之一。 雷峰网雷峰网 2026 年，让 AI 从数字世界走进物理世界。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "GAIR 2026 空间智能与多模态分论坛：MMLab 首次四代同台，十位产学先",
                  "url": "https://www.leiphone.com/category/industrynews/2f7EOzTps7ZZrQun.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：GAIR 2026 空间智能与多模态分论",
                  "url": "https://www.zhihu.com/search?type=content&q=GAIR%202026%20%E7%A9%BA%E9%97%B4%E6%99%BA%E8%83%BD%E4%B8%8E%E5%A4%9A%E6%A8%A1%E6%80%81%E5%88%86%E8%AE%BA%E5%9D%9B%EF%BC%9AMM"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：GAIR 2026 空间智能与多模态分论",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=GAIR%202026%20%E7%A9%BA%E9%97%B4%E6%99%BA%E8%83%BD%E4%B8%8E%E5%A4%9A%E6%A8%A1%E6%80%81%E5%88%86%E8%AE%BA%E5%9D%9B%EF%BC%9AMM"
                }
              ]
            },
            {
              "id": "20261220-ai-3",
              "title": "刚刚，谷歌发布新一代Gemini：为并行开发而生",
              "desc": "来自量子位的热点：刚刚，谷歌发布新一代Gemini：为并行开发而生。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "刚刚，谷歌发布新一代Gemini：为并行开发而生",
                  "url": "https://www.qbitai.com/2026/12/517989.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刚刚，谷歌发布新一代Gemini：为并行",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9A%E5%88%9A%20%E8%B0%B7%E6%AD%8C%E5%8F%91%E5%B8%83%E6%96%B0%E4%B8%80%E4%BB%A3Gemini%EF%BC%9A%E4%B8%BA%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%E8%80%8C%E7%94%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刚刚，谷歌发布新一代Gemini：为并行",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9A%E5%88%9A%20%E8%B0%B7%E6%AD%8C%E5%8F%91%E5%B8%83%E6%96%B0%E4%B8%80%E4%BB%A3Gemini%EF%BC%9A%E4%B8%BA%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%E8%80%8C%E7%94%9F"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261220-social-1",
              "title": "勇立潮头共扬帆",
              "desc": "来自百度热搜的热点：勇立潮头共扬帆。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "勇立潮头共扬帆",
                  "url": "https://m.baidu.com/s?word=%E5%8B%87%E7%AB%8B%E6%BD%AE%E5%A4%B4%E5%85%B1%E6%89%AC%E5%B8%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：勇立潮头共扬帆",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8B%87%E7%AB%8B%E6%BD%AE%E5%A4%B4%E5%85%B1%E6%89%AC%E5%B8%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：勇立潮头共扬帆",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8B%87%E7%AB%8B%E6%BD%AE%E5%A4%B4%E5%85%B1%E6%89%AC%E5%B8%86"
                }
              ]
            },
            {
              "id": "20261220-social-2",
              "title": "广东室友第一次见到大雪不愿进屋",
              "desc": "来自百度热搜的热点：广东室友第一次见到大雪不愿进屋。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "广东室友第一次见到大雪不愿进屋",
                  "url": "https://m.baidu.com/s?word=%E5%B9%BF%E4%B8%9C%E5%AE%A4%E5%8F%8B%E7%AC%AC%E4%B8%80%E6%AC%A1%E8%A7%81%E5%88%B0%E5%A4%A7%E9%9B%AA%E4%B8%8D%E6%84%BF%E8%BF%9B%E5%B1%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：广东室友第一次见到大雪不愿进屋",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B9%BF%E4%B8%9C%E5%AE%A4%E5%8F%8B%E7%AC%AC%E4%B8%80%E6%AC%A1%E8%A7%81%E5%88%B0%E5%A4%A7%E9%9B%AA%E4%B8%8D%E6%84%BF%E8%BF%9B%E5%B1%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：广东室友第一次见到大雪不愿进屋",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B9%BF%E4%B8%9C%E5%AE%A4%E5%8F%8B%E7%AC%AC%E4%B8%80%E6%AC%A1%E8%A7%81%E5%88%B0%E5%A4%A7%E9%9B%AA%E4%B8%8D%E6%84%BF%E8%BF%9B%E5%B1%8B"
                }
              ]
            },
            {
              "id": "20261220-social-3",
              "title": "考研数学",
              "desc": "来自百度热搜的热点：考研数学。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "考研数学",
                  "url": "https://m.baidu.com/s?word=%E8%80%83%E7%A0%94%E6%95%B0%E5%AD%A6&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：考研数学",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%80%83%E7%A0%94%E6%95%B0%E5%AD%A6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：考研数学",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%80%83%E7%A0%94%E6%95%B0%E5%AD%A6"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261220-meme-1",
              "title": "傅园慧又火了",
              "desc": "来自百度热搜的热点：傅园慧又火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "傅园慧又火了",
                  "url": "https://m.baidu.com/s?word=%E5%82%85%E5%9B%AD%E6%85%A7%E5%8F%88%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：傅园慧又火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%82%85%E5%9B%AD%E6%85%A7%E5%8F%88%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：傅园慧又火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%82%85%E5%9B%AD%E6%85%A7%E5%8F%88%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261220-meme-2",
              "title": "这种病冬季高发 比心梗还凶险",
              "desc": "来自百度热搜的热点：这种病冬季高发 比心梗还凶险。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "这种病冬季高发 比心梗还凶险",
                  "url": "https://m.baidu.com/s?word=%E8%BF%99%E7%A7%8D%E7%97%85%E5%86%AC%E5%AD%A3%E9%AB%98%E5%8F%91+%E6%AF%94%E5%BF%83%E6%A2%97%E8%BF%98%E5%87%B6%E9%99%A9&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这种病冬季高发 比心梗还凶险",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E7%A7%8D%E7%97%85%E5%86%AC%E5%AD%A3%E9%AB%98%E5%8F%91%20%E6%AF%94%E5%BF%83%E6%A2%97%E8%BF%98%E5%87%B6%E9%99%A9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这种病冬季高发 比心梗还凶险",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E7%A7%8D%E7%97%85%E5%86%AC%E5%AD%A3%E9%AB%98%E5%8F%91%20%E6%AF%94%E5%BF%83%E6%A2%97%E8%BF%98%E5%87%B6%E9%99%A9"
                }
              ]
            },
            {
              "id": "20261220-meme-3",
              "title": "网友拍到哈尔滨极地公园的企鹅抖个不停，是因为冷吗？为啥企鹅也会被冻得发抖？",
              "desc": "[视频]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友拍到哈尔滨极地公园的企鹅抖个不停，是因为冷吗？为啥企鹅也会被冻得发抖？",
                  "url": "https://www.zhihu.com/question/2116295283046999600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友拍到哈尔滨极地公园的企鹅抖个不停，是",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E6%8B%8D%E5%88%B0%E5%93%88%E5%B0%94%E6%BB%A8%E6%9E%81%E5%9C%B0%E5%85%AC%E5%9B%AD%E7%9A%84%E4%BC%81%E9%B9%85%E6%8A%96%E4%B8%AA%E4%B8%8D%E5%81%9C%20%E6%98%AF%E5%9B%A0%E4%B8%BA%E5%86%B7%E5%90%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友拍到哈尔滨极地公园的企鹅抖个不停，是",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E6%8B%8D%E5%88%B0%E5%93%88%E5%B0%94%E6%BB%A8%E6%9E%81%E5%9C%B0%E5%85%AC%E5%9B%AD%E7%9A%84%E4%BC%81%E9%B9%85%E6%8A%96%E4%B8%AA%E4%B8%8D%E5%81%9C%20%E6%98%AF%E5%9B%A0%E4%B8%BA%E5%86%B7%E5%90%97"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261220-edu-1",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261220-edu-2",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261220-edu-3",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261220-house-1",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261220-house-2",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261220-house-3",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-19",
      "weekday": "周六",
      "issue": 35,
      "updatedAt": "2026-12-19 04:52",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261219-ai-1",
              "title": "腾讯 WorkBuddy 接入阿里最新一代千问大模型 Qwen4-Max，未来面向所有用户开",
              "desc": "IT之家 12 月 19 日消息，腾讯 WorkBuddy 今天（19 日）宣布，内置模型正式接入阿里的 Qwen4-Max。该模型是最新一代千问大模型，拥有 2.4 万亿参数，具备原生视觉能力，支持百万 token 上下文窗口。 据悉，因。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "腾讯 WorkBuddy 接入阿里最新一代千问大模型 Qwen4-Max，未来面",
                  "url": "https://www.ithome.com/1/044/423.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：腾讯 WorkBuddy 接入阿里最新一",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%85%BE%E8%AE%AF%20WorkBuddy%20%E6%8E%A5%E5%85%A5%E9%98%BF%E9%87%8C%E6%9C%80%E6%96%B0%E4%B8%80%E4%BB%A3%E5%8D%83%E9%97%AE%E5%A4%A7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：腾讯 WorkBuddy 接入阿里最新一",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%85%BE%E8%AE%AF%20WorkBuddy%20%E6%8E%A5%E5%85%A5%E9%98%BF%E9%87%8C%E6%9C%80%E6%96%B0%E4%B8%80%E4%BB%A3%E5%8D%83%E9%97%AE%E5%A4%A7"
                }
              ]
            },
            {
              "id": "20261219-ai-2",
              "title": "云图知行张凡：放弃地面采集，押注 AI 生成地图 | 世界模型 50 人",
              "desc": "从高德到腾讯，一位深耕地图行业十余年的亲历者，如何用AI重绘世界地图。 作者丨 李秋悦 编辑丨 吴 彤 地图行业，早已越过了创业的黄金时代。 谷歌、高德、腾讯等地图厂商用十几年乃至几十年积累的地理数据，对一家创业公司而言，如果继续沿用传统路。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "云图知行张凡：放弃地面采集，押注 AI 生成地图 | 世界模型 50 人",
                  "url": "https://www.leiphone.com/category/ai/S2zHeyvKvlk4lrFc.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：云图知行张凡：放弃地面采集，押注 AI ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%91%E5%9B%BE%E7%9F%A5%E8%A1%8C%E5%BC%A0%E5%87%A1%EF%BC%9A%E6%94%BE%E5%BC%83%E5%9C%B0%E9%9D%A2%E9%87%87%E9%9B%86%20%E6%8A%BC%E6%B3%A8%20AI%20%E7%94%9F%E6%88%90%E5%9C%B0%E5%9B%BE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：云图知行张凡：放弃地面采集，押注 AI ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%91%E5%9B%BE%E7%9F%A5%E8%A1%8C%E5%BC%A0%E5%87%A1%EF%BC%9A%E6%94%BE%E5%BC%83%E5%9C%B0%E9%9D%A2%E9%87%87%E9%9B%86%20%E6%8A%BC%E6%B3%A8%20AI%20%E7%94%9F%E6%88%90%E5%9C%B0%E5%9B%BE"
                }
              ]
            },
            {
              "id": "20261219-ai-3",
              "title": "推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API",
              "desc": "来自量子位的热点：推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API",
                  "url": "https://www.qbitai.com/2026/12/517829.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：推理成本不到7分钱！36B国产具身模型刷",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E4%B8%8D%E5%88%B07%E5%88%86%E9%92%B1%2036B%E5%9B%BD%E4%BA%A7%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%E5%88%B7%E6%96%B0%E6%A6%9C%E5%8D%95%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：推理成本不到7分钱！36B国产具身模型刷",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%8E%A8%E7%90%86%E6%88%90%E6%9C%AC%E4%B8%8D%E5%88%B07%E5%88%86%E9%92%B1%2036B%E5%9B%BD%E4%BA%A7%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%E5%88%B7%E6%96%B0%E6%A6%9C%E5%8D%95%20"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261219-social-1",
              "title": "“尊界V800事件”调查结果发布",
              "desc": "来自百度热搜的热点：“尊界V800事件”调查结果发布。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“尊界V800事件”调查结果发布",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E5%B0%8A%E7%95%8CV800%E4%BA%8B%E4%BB%B6%E2%80%9D%E8%B0%83%E6%9F%A5%E7%BB%93%E6%9E%9C%E5%8F%91%E5%B8%83&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“尊界V800事件”调查结果发布",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E5%B0%8A%E7%95%8CV800%E4%BA%8B%E4%BB%B6%E2%80%9D%E8%B0%83%E6%9F%A5%E7%BB%93%E6%9E%9C%E5%8F%91%E5%B8%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“尊界V800事件”调查结果发布",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E5%B0%8A%E7%95%8CV800%E4%BA%8B%E4%BB%B6%E2%80%9D%E8%B0%83%E6%9F%A5%E7%BB%93%E6%9E%9C%E5%8F%91%E5%B8%83"
                }
              ]
            },
            {
              "id": "20261219-social-2",
              "title": "四部门约谈哈尔滨市政府主要负责人",
              "desc": "来自百度热搜的热点：四部门约谈哈尔滨市政府主要负责人。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "四部门约谈哈尔滨市政府主要负责人",
                  "url": "https://m.baidu.com/s?word=%E5%9B%9B%E9%83%A8%E9%97%A8%E7%BA%A6%E8%B0%88%E5%93%88%E5%B0%94%E6%BB%A8%E5%B8%82%E6%94%BF%E5%BA%9C%E4%B8%BB%E8%A6%81%E8%B4%9F%E8%B4%A3%E4%BA%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：四部门约谈哈尔滨市政府主要负责人",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%9B%E9%83%A8%E9%97%A8%E7%BA%A6%E8%B0%88%E5%93%88%E5%B0%94%E6%BB%A8%E5%B8%82%E6%94%BF%E5%BA%9C%E4%B8%BB%E8%A6%81%E8%B4%9F%E8%B4%A3%E4%BA%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：四部门约谈哈尔滨市政府主要负责人",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%9B%E9%83%A8%E9%97%A8%E7%BA%A6%E8%B0%88%E5%93%88%E5%B0%94%E6%BB%A8%E5%B8%82%E6%94%BF%E5%BA%9C%E4%B8%BB%E8%A6%81%E8%B4%9F%E8%B4%A3%E4%BA%BA"
                }
              ]
            },
            {
              "id": "20261219-social-3",
              "title": "端稳中国饭碗 我们有底气",
              "desc": "来自百度热搜的热点：端稳中国饭碗 我们有底气。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "端稳中国饭碗 我们有底气",
                  "url": "https://m.baidu.com/s?word=%E7%AB%AF%E7%A8%B3%E4%B8%AD%E5%9B%BD%E9%A5%AD%E7%A2%97+%E6%88%91%E4%BB%AC%E6%9C%89%E5%BA%95%E6%B0%94&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：端稳中国饭碗 我们有底气",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%AB%AF%E7%A8%B3%E4%B8%AD%E5%9B%BD%E9%A5%AD%E7%A2%97%20%E6%88%91%E4%BB%AC%E6%9C%89%E5%BA%95%E6%B0%94"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：端稳中国饭碗 我们有底气",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%AB%AF%E7%A8%B3%E4%B8%AD%E5%9B%BD%E9%A5%AD%E7%A2%97%20%E6%88%91%E4%BB%AC%E6%9C%89%E5%BA%95%E6%B0%94"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261219-meme-1",
              "title": "65岁刘德华再现滑跪名场面",
              "desc": "来自百度热搜的热点：65岁刘德华再现滑跪名场面。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "65岁刘德华再现滑跪名场面",
                  "url": "https://m.baidu.com/s?word=65%E5%B2%81%E5%88%98%E5%BE%B7%E5%8D%8E%E5%86%8D%E7%8E%B0%E6%BB%91%E8%B7%AA%E5%90%8D%E5%9C%BA%E9%9D%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：65岁刘德华再现滑跪名场面",
                  "url": "https://www.zhihu.com/search?type=content&q=65%E5%B2%81%E5%88%98%E5%BE%B7%E5%8D%8E%E5%86%8D%E7%8E%B0%E6%BB%91%E8%B7%AA%E5%90%8D%E5%9C%BA%E9%9D%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：65岁刘德华再现滑跪名场面",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=65%E5%B2%81%E5%88%98%E5%BE%B7%E5%8D%8E%E5%86%8D%E7%8E%B0%E6%BB%91%E8%B7%AA%E5%90%8D%E5%9C%BA%E9%9D%A2"
                }
              ]
            },
            {
              "id": "20261219-meme-2",
              "title": "千里沃野 向“新”而生",
              "desc": "来自百度热搜的热点：千里沃野 向“新”而生。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "千里沃野 向“新”而生",
                  "url": "https://m.baidu.com/s?word=%E5%8D%83%E9%87%8C%E6%B2%83%E9%87%8E+%E5%90%91%E2%80%9C%E6%96%B0%E2%80%9D%E8%80%8C%E7%94%9F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：千里沃野 向“新”而生",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%83%E9%87%8C%E6%B2%83%E9%87%8E%20%E5%90%91%E2%80%9C%E6%96%B0%E2%80%9D%E8%80%8C%E7%94%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：千里沃野 向“新”而生",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%83%E9%87%8C%E6%B2%83%E9%87%8E%20%E5%90%91%E2%80%9C%E6%96%B0%E2%80%9D%E8%80%8C%E7%94%9F"
                }
              ]
            },
            {
              "id": "20261219-meme-3",
              "title": "三部门联合调查组发布「尊界V800事件」调查结果，因结构强度设计问题断裂，哪些信息值得关注？",
              "desc": "今天，工业和信息化部、中央网信办、市场监管总局联合成立的调查组公布了“尊界V800事件”的调查结果。 调查组赴涉事企业开展现场核查，封存抽取有关样车和制动踏板总成样件，问询相关人员，调取并审查有关文档、视频、数据和模型等资料；委托具备资质的。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "三部门联合调查组发布「尊界V800事件」调查结果，因结构强度设计问题断裂，哪些信",
                  "url": "https://www.zhihu.com/question/2117545128818766000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：三部门联合调查组发布「尊界V800事件」",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%89%E9%83%A8%E9%97%A8%E8%81%94%E5%90%88%E8%B0%83%E6%9F%A5%E7%BB%84%E5%8F%91%E5%B8%83%E3%80%8C%E5%B0%8A%E7%95%8CV800%E4%BA%8B%E4%BB%B6%E3%80%8D%E8%B0%83%E6%9F%A5%E7%BB%93%E6%9E%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：三部门联合调查组发布「尊界V800事件」",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E9%83%A8%E9%97%A8%E8%81%94%E5%90%88%E8%B0%83%E6%9F%A5%E7%BB%84%E5%8F%91%E5%B8%83%E3%80%8C%E5%B0%8A%E7%95%8CV800%E4%BA%8B%E4%BB%B6%E3%80%8D%E8%B0%83%E6%9F%A5%E7%BB%93%E6%9E%9C"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261219-edu-1",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261219-edu-2",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261219-edu-3",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261219-house-1",
              "title": "学位占用：成交记录里「三年级」「六年级」是什么意思",
              "desc": "德胜成交明细中每套都标注「X 年级」，指原业主孩子的学位占用状态——西城小学六年一学位、初中三年一学位。占用中的房子，你家孩子上学时学位可能已被锁，买前必须与业主书面确认并到社区核实。",
              "take": "这是学区房交易里最大的暗雷，宁可多花一周核实，也别赌口头承诺。",
              "tags": [
                "学位占用",
                "避坑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：学区房 学位占用 核实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A6%E5%8C%BA%E6%88%BF%20%E5%AD%A6%E4%BD%8D%E5%8D%A0%E7%94%A8%20%E6%A0%B8%E5%AE%9E"
                }
              ]
            },
            {
              "id": "20261219-house-2",
              "title": "人定湖西里：半地下 5.95 万/㎡，便宜都是有理由的",
              "desc": "63.68㎡ 两居成交 378.8 万、单价 5.95 万，是当周全片区最低——因为它是 -1 层。德胜 10 月 34 套成交里顶层 9 套、一层 2 套、半地下 1 套，接近三分之一是「折价房」。",
              "take": "顶层一层不是禁区，但必须想清楚为什么买它、将来卖给谁。",
              "tags": [
                "楼层折价"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：人定湖西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%BA%E5%AE%9A%E6%B9%96%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261219-house-3",
              "title": "议价攻略：在德胜从 -7% 开始谈",
              "desc": "10 月德胜 108 套成交里 99% 低于挂牌价，平均折价 7.2%、中位数 6.4%，平均每套让出约 67 万；高总价盘（阳光丽景均折 10.8%）让利空间更大。另有成交附带「免费住一年」等条件，租金也是钱。",
              "take": "挂牌价只是起点不是答案；谈价同时把「免费住」这类隐性让利也算进去。",
              "tags": [
                "议价策略"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-18",
      "weekday": "周五",
      "issue": 34,
      "updatedAt": "2026-12-18 04:58",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261218-ai-1",
              "title": "Mistral 预览 DeepSeek V4.1 Flash 1214 同档性能模型，仅需 ",
              "desc": "IT之家 12 月 18 日消息，法国人工智能企业 Mistral AI 当地时间 17 日发布了其最新高效开源模型 Mistral 5 Nano / Flash 的预览版。 这两款模型也被称为 \"NemoChonks\"，是 NVIDIA（。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "Mistral 预览 DeepSeek V4.1 Flash 1214 同档性能",
                  "url": "https://www.ithome.com/1/043/930.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：Mistral 预览 DeepSeek ",
                  "url": "https://www.zhihu.com/search?type=content&q=Mistral%20%E9%A2%84%E8%A7%88%20DeepSeek%20V4.1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：Mistral 预览 DeepSeek ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=Mistral%20%E9%A2%84%E8%A7%88%20DeepSeek%20V4.1"
                }
              ]
            },
            {
              "id": "20261218-ai-2",
              "title": "DeepSeek开源昇腾推理代码之后，轮到用国产大模型反过来优化国产芯片",
              "desc": "来自量子位的热点：DeepSeek开源昇腾推理代码之后，轮到用国产大模型反过来优化国产芯片。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "DeepSeek开源昇腾推理代码之后，轮到用国产大模型反过来优化国产芯片",
                  "url": "https://www.qbitai.com/2026/12/517805.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：DeepSeek开源昇腾推理代码之后，轮",
                  "url": "https://www.zhihu.com/search?type=content&q=DeepSeek%E5%BC%80%E6%BA%90%E6%98%87%E8%85%BE%E6%8E%A8%E7%90%86%E4%BB%A3%E7%A0%81%E4%B9%8B%E5%90%8E%20%E8%BD%AE%E5%88%B0%E7%94%A8%E5%9B%BD%E4%BA%A7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：DeepSeek开源昇腾推理代码之后，轮",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=DeepSeek%E5%BC%80%E6%BA%90%E6%98%87%E8%85%BE%E6%8E%A8%E7%90%86%E4%BB%A3%E7%A0%81%E4%B9%8B%E5%90%8E%20%E8%BD%AE%E5%88%B0%E7%94%A8%E5%9B%BD%E4%BA%A7"
                }
              ]
            },
            {
              "id": "20261218-ai-3",
              "title": "OpenAI Skydive 引爆具身圈，VLA、WAM 要完？",
              "desc": "顶会论文收官之夜交流会报名中，欢迎扫码报名。 实时多模态交互、零样本机器人操作和通用模型驱动，正在为具身智能带来新的技术思路。 作者丨张岂萍 “今天看这个Skydive很兴奋呀，有了real-time CUA，real-time RUA还会。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI Skydive 引爆具身圈，VLA、WAM 要完？",
                  "url": "https://www.leiphone.com/category/academic/BXjWOUI66AzwatGz.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI Skydive 引爆具身圈",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20Skydive%20%E5%BC%95%E7%88%86%E5%85%B7%E8%BA%AB%E5%9C%88%20VLA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI Skydive 引爆具身圈",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20Skydive%20%E5%BC%95%E7%88%86%E5%85%B7%E8%BA%AB%E5%9C%88%20VLA"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261218-social-1",
              "title": "今冬首个暴雪橙色预警来了",
              "desc": "来自百度热搜的热点：今冬首个暴雪橙色预警来了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "今冬首个暴雪橙色预警来了",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8A%E5%86%AC%E9%A6%96%E4%B8%AA%E6%9A%B4%E9%9B%AA%E6%A9%99%E8%89%B2%E9%A2%84%E8%AD%A6%E6%9D%A5%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：今冬首个暴雪橙色预警来了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8A%E5%86%AC%E9%A6%96%E4%B8%AA%E6%9A%B4%E9%9B%AA%E6%A9%99%E8%89%B2%E9%A2%84%E8%AD%A6%E6%9D%A5%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：今冬首个暴雪橙色预警来了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8A%E5%86%AC%E9%A6%96%E4%B8%AA%E6%9A%B4%E9%9B%AA%E6%A9%99%E8%89%B2%E9%A2%84%E8%AD%A6%E6%9D%A5%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261218-social-2",
              "title": "高校女生向服务员泼咖啡 店长回应",
              "desc": "来自百度热搜的热点：高校女生向服务员泼咖啡 店长回应。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "高校女生向服务员泼咖啡 店长回应",
                  "url": "https://m.baidu.com/s?word=%E9%AB%98%E6%A0%A1%E5%A5%B3%E7%94%9F%E5%90%91%E6%9C%8D%E5%8A%A1%E5%91%98%E6%B3%BC%E5%92%96%E5%95%A1+%E5%BA%97%E9%95%BF%E5%9B%9E%E5%BA%94&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：高校女生向服务员泼咖啡 店长回应",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%AB%98%E6%A0%A1%E5%A5%B3%E7%94%9F%E5%90%91%E6%9C%8D%E5%8A%A1%E5%91%98%E6%B3%BC%E5%92%96%E5%95%A1%20%E5%BA%97%E9%95%BF%E5%9B%9E%E5%BA%94"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：高校女生向服务员泼咖啡 店长回应",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%AB%98%E6%A0%A1%E5%A5%B3%E7%94%9F%E5%90%91%E6%9C%8D%E5%8A%A1%E5%91%98%E6%B3%BC%E5%92%96%E5%95%A1%20%E5%BA%97%E9%95%BF%E5%9B%9E%E5%BA%94"
                }
              ]
            },
            {
              "id": "20261218-social-3",
              "title": "“看不见的技术”如何赋能多领域",
              "desc": "来自百度热搜的热点：“看不见的技术”如何赋能多领域。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“看不见的技术”如何赋能多领域",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E7%9C%8B%E4%B8%8D%E8%A7%81%E7%9A%84%E6%8A%80%E6%9C%AF%E2%80%9D%E5%A6%82%E4%BD%95%E8%B5%8B%E8%83%BD%E5%A4%9A%E9%A2%86%E5%9F%9F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“看不见的技术”如何赋能多领域",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E7%9C%8B%E4%B8%8D%E8%A7%81%E7%9A%84%E6%8A%80%E6%9C%AF%E2%80%9D%E5%A6%82%E4%BD%95%E8%B5%8B%E8%83%BD%E5%A4%9A%E9%A2%86%E5%9F%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“看不见的技术”如何赋能多领域",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E7%9C%8B%E4%B8%8D%E8%A7%81%E7%9A%84%E6%8A%80%E6%9C%AF%E2%80%9D%E5%A6%82%E4%BD%95%E8%B5%8B%E8%83%BD%E5%A4%9A%E9%A2%86%E5%9F%9F"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261218-meme-1",
              "title": "徐州整条街打雪仗 网友：兵家必争之地",
              "desc": "来自百度热搜的热点：徐州整条街打雪仗 网友：兵家必争之地。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "徐州整条街打雪仗 网友：兵家必争之地",
                  "url": "https://m.baidu.com/s?word=%E5%BE%90%E5%B7%9E%E6%95%B4%E6%9D%A1%E8%A1%97%E6%89%93%E9%9B%AA%E4%BB%97+%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%85%B5%E5%AE%B6%E5%BF%85%E4%BA%89%E4%B9%8B%E5%9C%B0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：徐州整条街打雪仗 网友：兵家必争之地",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BE%90%E5%B7%9E%E6%95%B4%E6%9D%A1%E8%A1%97%E6%89%93%E9%9B%AA%E4%BB%97%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%85%B5%E5%AE%B6%E5%BF%85%E4%BA%89%E4%B9%8B%E5%9C%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：徐州整条街打雪仗 网友：兵家必争之地",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BE%90%E5%B7%9E%E6%95%B4%E6%9D%A1%E8%A1%97%E6%89%93%E9%9B%AA%E4%BB%97%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E5%85%B5%E5%AE%B6%E5%BF%85%E4%BA%89%E4%B9%8B%E5%9C%B0"
                }
              ]
            },
            {
              "id": "20261218-meme-2",
              "title": "几十元手搓“保暖房”火了 太危险",
              "desc": "来自百度热搜的热点：几十元手搓“保暖房”火了 太危险。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "几十元手搓“保暖房”火了 太危险",
                  "url": "https://m.baidu.com/s?word=%E5%87%A0%E5%8D%81%E5%85%83%E6%89%8B%E6%90%93%E2%80%9C%E4%BF%9D%E6%9A%96%E6%88%BF%E2%80%9D%E7%81%AB%E4%BA%86+%E5%A4%AA%E5%8D%B1%E9%99%A9&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：几十元手搓“保暖房”火了 太危险",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%87%A0%E5%8D%81%E5%85%83%E6%89%8B%E6%90%93%E2%80%9C%E4%BF%9D%E6%9A%96%E6%88%BF%E2%80%9D%E7%81%AB%E4%BA%86%20%E5%A4%AA%E5%8D%B1%E9%99%A9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：几十元手搓“保暖房”火了 太危险",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%87%A0%E5%8D%81%E5%85%83%E6%89%8B%E6%90%93%E2%80%9C%E4%BF%9D%E6%9A%96%E6%88%BF%E2%80%9D%E7%81%AB%E4%BA%86%20%E5%A4%AA%E5%8D%B1%E9%99%A9"
                }
              ]
            },
            {
              "id": "20261218-meme-3",
              "title": "00后交大「本质哥」全网求见梁文锋，声称让周受资当CFO，如何看待其创业构想？为何引发创投圈",
              "desc": "速览： （槽点太多了，哈哈哈哈哈哈，已经不知道该从何说起。。） 要注意，他不是自己一个人在发癫，他确实是拉了好多机构的人进去。有些我也认识，身边也有一些朋友和他有过交往，问了下事儿确实是真实的。 更好笑的是，拉了一堆人一通输出之后，群里含他。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "00后交大「本质哥」全网求见梁文锋，声称让周受资当CFO，如何看待其创业构想？为",
                  "url": "https://www.zhihu.com/question/2116658830516017000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：00后交大「本质哥」全网求见梁文锋，声称",
                  "url": "https://www.zhihu.com/search?type=content&q=00%E5%90%8E%E4%BA%A4%E5%A4%A7%E3%80%8C%E6%9C%AC%E8%B4%A8%E5%93%A5%E3%80%8D%E5%85%A8%E7%BD%91%E6%B1%82%E8%A7%81%E6%A2%81%E6%96%87%E9%94%8B%20%E5%A3%B0%E7%A7%B0%E8%AE%A9%E5%91%A8%E5%8F%97%E8%B5%84"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：00后交大「本质哥」全网求见梁文锋，声称",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=00%E5%90%8E%E4%BA%A4%E5%A4%A7%E3%80%8C%E6%9C%AC%E8%B4%A8%E5%93%A5%E3%80%8D%E5%85%A8%E7%BD%91%E6%B1%82%E8%A7%81%E6%A2%81%E6%96%87%E9%94%8B%20%E5%A3%B0%E7%A7%B0%E8%AE%A9%E5%91%A8%E5%8F%97%E8%B5%84"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261218-edu-1",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261218-edu-2",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            },
            {
              "id": "20261218-edu-3",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261218-house-1",
              "title": "税费速查：满五唯一、满二、不满二差多少钱",
              "desc": "德胜成交以满五唯一为主（免增值税与个税）；满二免增值税但有个税（或按原值差额）；不满二增值税+个税都要交，成本可差几十万。央产房还需办上市手续，二类经适房补交土地出让金。",
              "take": "同样总价的两套房，税费差出来的钱够装一整个房子，签前先算税。",
              "tags": [
                "税费"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京 二手房 满五唯一 税费",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%20%E4%BA%8C%E6%89%8B%E6%88%BF%20%E6%BB%A1%E4%BA%94%E5%94%AF%E4%B8%80%20%E7%A8%8E%E8%B4%B9"
                }
              ]
            },
            {
              "id": "20261218-house-2",
              "title": "黄寺大街 24 号院：挂实价的房子谈不动，也最抢手",
              "desc": "60㎡ 挂 539 万成交 528 万，议价仅 2%。10 月成交 4 套。这印证了当前买家的心态：不怕贵，怕不明码标价——虚高挂盘的房子要多挂两三个月再降价，实价房反而成交最快。",
              "take": "反过来用它：挂盘价接近实价的房源，遇到合适的就该果断。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：黄寺大街24号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%BB%84%E5%AF%BA%E5%A4%A7%E8%A1%9724%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261218-house-3",
              "title": "六铺炕一区 / 二区：西师附小划片，「上车票」逻辑的极致",
              "desc": "26.4㎡ 一居成交 425 万、单价 16.1 万/㎡，是当月单价最高——它的逻辑不是每平米值多少，而是 425 万是当周最便宜的上车票。西师附小划片房源本来就少，超小户型是稀有物种。",
              "take": "单价的房价≠房价的贵贱，小户型市场自成一套定价体系。",
              "tags": [
                "西师附小",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：六铺炕二区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%85%AD%E9%93%BA%E7%82%95%E4%BA%8C%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-17",
      "weekday": "周四",
      "issue": 33,
      "updatedAt": "2026-12-17 05:34",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261217-ai-1",
              "title": "刚刚，OpenAI自研芯片推理性能超过英伟达！GPT参与研发",
              "desc": "来自量子位的热点：刚刚，OpenAI自研芯片推理性能超过英伟达！GPT参与研发。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "刚刚，OpenAI自研芯片推理性能超过英伟达！GPT参与研发",
                  "url": "https://www.qbitai.com/2026/12/517511.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刚刚，OpenAI自研芯片推理性能超过英",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9A%E5%88%9A%20OpenAI%E8%87%AA%E7%A0%94%E8%8A%AF%E7%89%87%E6%8E%A8%E7%90%86%E6%80%A7%E8%83%BD%E8%B6%85%E8%BF%87%E8%8B%B1%E4%BC%9F%E8%BE%BE%20G"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刚刚，OpenAI自研芯片推理性能超过英",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9A%E5%88%9A%20OpenAI%E8%87%AA%E7%A0%94%E8%8A%AF%E7%89%87%E6%8E%A8%E7%90%86%E6%80%A7%E8%83%BD%E8%B6%85%E8%BF%87%E8%8B%B1%E4%BC%9F%E8%BE%BE%20G"
                }
              ]
            },
            {
              "id": "20261217-ai-2",
              "title": "Anthropic 联合 Arm 开发模型硬件标准，让 AI 智能体操控物理设备",
              "desc": "IT之家 12 月 17 日消息，Anthropic PBC 正与 Arm Holdings Plc 合作开发一项软件标准，该标准旨在让 Claude 等人工智能工具更好地与机器人、科研、制造及其他硬件协同工作，从而使其技术能够跨行业控制各。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "Anthropic 联合 Arm 开发模型硬件标准，让 AI 智能体操控物理设备",
                  "url": "https://www.ithome.com/1/043/217.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：Anthropic 联合 Arm 开发模",
                  "url": "https://www.zhihu.com/search?type=content&q=Anthropic%20%E8%81%94%E5%90%88%20Arm%20%E5%BC%80%E5%8F%91%E6%A8%A1%E5%9E%8B%E7%A1%AC%E4%BB%B6%E6%A0%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：Anthropic 联合 Arm 开发模",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=Anthropic%20%E8%81%94%E5%90%88%20Arm%20%E5%BC%80%E5%8F%91%E6%A8%A1%E5%9E%8B%E7%A1%AC%E4%BB%B6%E6%A0%87"
                }
              ]
            },
            {
              "id": "20261217-ai-3",
              "title": "羊年春晚官宣",
              "desc": "来自百度热搜的热点：羊年春晚官宣。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "羊年春晚官宣",
                  "url": "https://m.baidu.com/s?word=%E7%BE%8A%E5%B9%B4%E6%98%A5%E6%99%9A%E5%AE%98%E5%AE%A3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：羊年春晚官宣",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8A%E5%B9%B4%E6%98%A5%E6%99%9A%E5%AE%98%E5%AE%A3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：羊年春晚官宣",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8A%E5%B9%B4%E6%98%A5%E6%99%9A%E5%AE%98%E5%AE%A3"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261217-social-1",
              "title": "武汉全市出现暴雪到大暴雪",
              "desc": "来自百度热搜的热点：武汉全市出现暴雪到大暴雪。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "武汉全市出现暴雪到大暴雪",
                  "url": "https://m.baidu.com/s?word=%E6%AD%A6%E6%B1%89%E5%85%A8%E5%B8%82%E5%87%BA%E7%8E%B0%E6%9A%B4%E9%9B%AA%E5%88%B0%E5%A4%A7%E6%9A%B4%E9%9B%AA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：武汉全市出现暴雪到大暴雪",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%AD%A6%E6%B1%89%E5%85%A8%E5%B8%82%E5%87%BA%E7%8E%B0%E6%9A%B4%E9%9B%AA%E5%88%B0%E5%A4%A7%E6%9A%B4%E9%9B%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：武汉全市出现暴雪到大暴雪",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%AD%A6%E6%B1%89%E5%85%A8%E5%B8%82%E5%87%BA%E7%8E%B0%E6%9A%B4%E9%9B%AA%E5%88%B0%E5%A4%A7%E6%9A%B4%E9%9B%AA"
                }
              ]
            },
            {
              "id": "20261217-social-2",
              "title": "女子带狗吃自助火锅 门店被永久关停",
              "desc": "来自百度热搜的热点：女子带狗吃自助火锅 门店被永久关停。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "女子带狗吃自助火锅 门店被永久关停",
                  "url": "https://m.baidu.com/s?word=%E5%A5%B3%E5%AD%90%E5%B8%A6%E7%8B%97%E5%90%83%E8%87%AA%E5%8A%A9%E7%81%AB%E9%94%85+%E9%97%A8%E5%BA%97%E8%A2%AB%E6%B0%B8%E4%B9%85%E5%85%B3%E5%81%9C&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：女子带狗吃自助火锅 门店被永久关停",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A5%B3%E5%AD%90%E5%B8%A6%E7%8B%97%E5%90%83%E8%87%AA%E5%8A%A9%E7%81%AB%E9%94%85%20%E9%97%A8%E5%BA%97%E8%A2%AB%E6%B0%B8%E4%B9%85%E5%85%B3%E5%81%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：女子带狗吃自助火锅 门店被永久关停",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A5%B3%E5%AD%90%E5%B8%A6%E7%8B%97%E5%90%83%E8%87%AA%E5%8A%A9%E7%81%AB%E9%94%85%20%E9%97%A8%E5%BA%97%E8%A2%AB%E6%B0%B8%E4%B9%85%E5%85%B3%E5%81%9C"
                }
              ]
            },
            {
              "id": "20261217-social-3",
              "title": "广东女生考编进鹤岗气象台：很幸福",
              "desc": "来自百度热搜的热点：广东女生考编进鹤岗气象台：很幸福。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "广东女生考编进鹤岗气象台：很幸福",
                  "url": "https://m.baidu.com/s?word=%E5%B9%BF%E4%B8%9C%E5%A5%B3%E7%94%9F%E8%80%83%E7%BC%96%E8%BF%9B%E9%B9%A4%E5%B2%97%E6%B0%94%E8%B1%A1%E5%8F%B0%EF%BC%9A%E5%BE%88%E5%B9%B8%E7%A6%8F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：广东女生考编进鹤岗气象台：很幸福",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B9%BF%E4%B8%9C%E5%A5%B3%E7%94%9F%E8%80%83%E7%BC%96%E8%BF%9B%E9%B9%A4%E5%B2%97%E6%B0%94%E8%B1%A1%E5%8F%B0%EF%BC%9A%E5%BE%88%E5%B9%B8%E7%A6%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：广东女生考编进鹤岗气象台：很幸福",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B9%BF%E4%B8%9C%E5%A5%B3%E7%94%9F%E8%80%83%E7%BC%96%E8%BF%9B%E9%B9%A4%E5%B2%97%E6%B0%94%E8%B1%A1%E5%8F%B0%EF%BC%9A%E5%BE%88%E5%B9%B8%E7%A6%8F"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261217-meme-1",
              "title": "甲亢哥被重庆火锅辣破防",
              "desc": "来自百度热搜的热点：甲亢哥被重庆火锅辣破防。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "甲亢哥被重庆火锅辣破防",
                  "url": "https://m.baidu.com/s?word=%E7%94%B2%E4%BA%A2%E5%93%A5%E8%A2%AB%E9%87%8D%E5%BA%86%E7%81%AB%E9%94%85%E8%BE%A3%E7%A0%B4%E9%98%B2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：甲亢哥被重庆火锅辣破防",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%94%B2%E4%BA%A2%E5%93%A5%E8%A2%AB%E9%87%8D%E5%BA%86%E7%81%AB%E9%94%85%E8%BE%A3%E7%A0%B4%E9%98%B2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：甲亢哥被重庆火锅辣破防",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%94%B2%E4%BA%A2%E5%93%A5%E8%A2%AB%E9%87%8D%E5%BA%86%E7%81%AB%E9%94%85%E8%BE%A3%E7%A0%B4%E9%98%B2"
                }
              ]
            },
            {
              "id": "20261217-meme-2",
              "title": "共享中国机遇 实现共同繁荣",
              "desc": "来自百度热搜的热点：共享中国机遇 实现共同繁荣。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "共享中国机遇 实现共同繁荣",
                  "url": "https://m.baidu.com/s?word=%E5%85%B1%E4%BA%AB%E4%B8%AD%E5%9B%BD%E6%9C%BA%E9%81%87+%E5%AE%9E%E7%8E%B0%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：共享中国机遇 实现共同繁荣",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%B1%E4%BA%AB%E4%B8%AD%E5%9B%BD%E6%9C%BA%E9%81%87%20%E5%AE%9E%E7%8E%B0%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：共享中国机遇 实现共同繁荣",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%B1%E4%BA%AB%E4%B8%AD%E5%9B%BD%E6%9C%BA%E9%81%87%20%E5%AE%9E%E7%8E%B0%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3"
                }
              ]
            },
            {
              "id": "20261217-meme-3",
              "title": "百度文心智能体平台宣布 12 月 31 日停运，背后有何考量？目前各大厂的智能体业务布局有何",
              "desc": "百度文心智能体平台日前发布停服公告：平台将于 2026 年 12 月 31 日 0 点停止运营，届时所创建的智能体、插件、工作流、知识库及其他相关服务或功能将无法使用，用户如有需要请提前做好备份及迁移。 ​ 百度文心智能体平台发布停服公告：。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "百度文心智能体平台宣布 12 月 31 日停运，背后有何考量？目前各大厂的智能体",
                  "url": "https://www.zhihu.com/question/2116551503343382500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：百度文心智能体平台宣布 12 月 31 ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%99%BE%E5%BA%A6%E6%96%87%E5%BF%83%E6%99%BA%E8%83%BD%E4%BD%93%E5%B9%B3%E5%8F%B0%E5%AE%A3%E5%B8%83%2012%20%E6%9C%88%2031%20%E6%97%A5%E5%81%9C%E8%BF%90%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：百度文心智能体平台宣布 12 月 31 ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%99%BE%E5%BA%A6%E6%96%87%E5%BF%83%E6%99%BA%E8%83%BD%E4%BD%93%E5%B9%B3%E5%8F%B0%E5%AE%A3%E5%B8%83%2012%20%E6%9C%88%2031%20%E6%97%A5%E5%81%9C%E8%BF%90%20"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261217-edu-1",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261217-edu-2",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            },
            {
              "id": "20261217-edu-3",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261217-house-1",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            },
            {
              "id": "20261217-house-2",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261217-house-3",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-16",
      "weekday": "周三",
      "issue": 32,
      "updatedAt": "2026-12-16 11:38",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261216-ai-1",
              "title": "碳硅道统｜2026具身智能的现实考题：为什么堆再多算力，机器人仍难以适应开放世界？",
              "desc": "2026年，人工智能正迎来尖锐的能力边界检验。大模型在语言、图像、推理领域持续突破，人形机器人在仿真环境中不断完成高难度演示。行业熟练掌握封闭数字空间的拟合能力，但当系统脱离预设条件，踏入充满噪声、参数漂移、动态扰动的物理现实，便暴露出显著。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "碳硅道统｜2026具身智能的现实考题：为什么堆再多算力，机器人仍难以适应开放世界",
                  "url": "https://www.leiphone.com/category/industrynews/n4lH2n0GNml6VCQZ.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：碳硅道统｜2026具身智能的现实考题：为",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A2%B3%E7%A1%85%E9%81%93%E7%BB%9F%EF%BD%9C2026%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E7%9A%84%E7%8E%B0%E5%AE%9E%E8%80%83%E9%A2%98%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E5%A0%86%E5%86%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：碳硅道统｜2026具身智能的现实考题：为",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A2%B3%E7%A1%85%E9%81%93%E7%BB%9F%EF%BD%9C2026%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E7%9A%84%E7%8E%B0%E5%AE%9E%E8%80%83%E9%A2%98%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E5%A0%86%E5%86%8D"
                }
              ]
            },
            {
              "id": "20261216-ai-2",
              "title": "业内首个，瑞声科技 3.2 MW、4.5 MW 超高功率液冷 CDU 全球化量产交付",
              "desc": "IT之家 12 月 16 日消息，瑞声科技昨日宣布，瑞声科技旗下远地科技 ATAHORAN 系列 3.2MW / 4.5MW 超高功率集中式液冷 CDU（IT之家注：冷却液分配装置，Coolant Distribution Unit）正式实。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "业内首个，瑞声科技 3.2 MW、4.5 MW 超高功率液冷 CDU 全球化量产",
                  "url": "https://www.ithome.com/1/042/956.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：业内首个，瑞声科技 3.2 MW、4.5",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%9A%E5%86%85%E9%A6%96%E4%B8%AA%20%E7%91%9E%E5%A3%B0%E7%A7%91%E6%8A%80%203.2%20MW%E3%80%814.5%20MW%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：业内首个，瑞声科技 3.2 MW、4.5",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%9A%E5%86%85%E9%A6%96%E4%B8%AA%20%E7%91%9E%E5%A3%B0%E7%A7%91%E6%8A%80%203.2%20MW%E3%80%814.5%20MW%20"
                }
              ]
            },
            {
              "id": "20261216-ai-3",
              "title": "阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响应",
              "desc": "来自量子位的热点：阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响应。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响",
                  "url": "https://www.qbitai.com/2026/12/517377.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：阿里发布世界模型HappyOyster ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%98%BF%E9%87%8C%E5%8F%91%E5%B8%83%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8BHappyOyster%201.5%EF%BC%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：阿里发布世界模型HappyOyster ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%98%BF%E9%87%8C%E5%8F%91%E5%B8%83%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8BHappyOyster%201.5%EF%BC%9A"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261216-social-1",
              "title": "经济全球化仍是时代大势",
              "desc": "来自百度热搜的热点：经济全球化仍是时代大势。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "经济全球化仍是时代大势",
                  "url": "https://m.baidu.com/s?word=%E7%BB%8F%E6%B5%8E%E5%85%A8%E7%90%83%E5%8C%96%E4%BB%8D%E6%98%AF%E6%97%B6%E4%BB%A3%E5%A4%A7%E5%8A%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：经济全球化仍是时代大势",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BB%8F%E6%B5%8E%E5%85%A8%E7%90%83%E5%8C%96%E4%BB%8D%E6%98%AF%E6%97%B6%E4%BB%A3%E5%A4%A7%E5%8A%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：经济全球化仍是时代大势",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BB%8F%E6%B5%8E%E5%85%A8%E7%90%83%E5%8C%96%E4%BB%8D%E6%98%AF%E6%97%B6%E4%BB%A3%E5%A4%A7%E5%8A%BF"
                }
              ]
            },
            {
              "id": "20261216-social-2",
              "title": "世界那么大我想去看看辞职老师现状",
              "desc": "来自百度热搜的热点：世界那么大我想去看看辞职老师现状。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "世界那么大我想去看看辞职老师现状",
                  "url": "https://m.baidu.com/s?word=%E4%B8%96%E7%95%8C%E9%82%A3%E4%B9%88%E5%A4%A7%E6%88%91%E6%83%B3%E5%8E%BB%E7%9C%8B%E7%9C%8B%E8%BE%9E%E8%81%8C%E8%80%81%E5%B8%88%E7%8E%B0%E7%8A%B6&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：世界那么大我想去看看辞职老师现状",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%96%E7%95%8C%E9%82%A3%E4%B9%88%E5%A4%A7%E6%88%91%E6%83%B3%E5%8E%BB%E7%9C%8B%E7%9C%8B%E8%BE%9E%E8%81%8C%E8%80%81%E5%B8%88%E7%8E%B0%E7%8A%B6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：世界那么大我想去看看辞职老师现状",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%96%E7%95%8C%E9%82%A3%E4%B9%88%E5%A4%A7%E6%88%91%E6%83%B3%E5%8E%BB%E7%9C%8B%E7%9C%8B%E8%BE%9E%E8%81%8C%E8%80%81%E5%B8%88%E7%8E%B0%E7%8A%B6"
                }
              ]
            },
            {
              "id": "20261216-social-3",
              "title": "说好的冬季气温偏高 怎么最近那么冷",
              "desc": "来自百度热搜的热点：说好的冬季气温偏高 怎么最近那么冷。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "说好的冬季气温偏高 怎么最近那么冷",
                  "url": "https://m.baidu.com/s?word=%E8%AF%B4%E5%A5%BD%E7%9A%84%E5%86%AC%E5%AD%A3%E6%B0%94%E6%B8%A9%E5%81%8F%E9%AB%98+%E6%80%8E%E4%B9%88%E6%9C%80%E8%BF%91%E9%82%A3%E4%B9%88%E5%86%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：说好的冬季气温偏高 怎么最近那么冷",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%AF%B4%E5%A5%BD%E7%9A%84%E5%86%AC%E5%AD%A3%E6%B0%94%E6%B8%A9%E5%81%8F%E9%AB%98%20%E6%80%8E%E4%B9%88%E6%9C%80%E8%BF%91%E9%82%A3%E4%B9%88%E5%86%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：说好的冬季气温偏高 怎么最近那么冷",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%AF%B4%E5%A5%BD%E7%9A%84%E5%86%AC%E5%AD%A3%E6%B0%94%E6%B8%A9%E5%81%8F%E9%AB%98%20%E6%80%8E%E4%B9%88%E6%9C%80%E8%BF%91%E9%82%A3%E4%B9%88%E5%86%B7"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261216-meme-1",
              "title": "腾讯NBA新签女主播在NBA官方直播中穿短裙高跟疯狂抽象尬舞，对此你怎么看，现在专业直播间也",
              "desc": "[视频]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "腾讯NBA新签女主播在NBA官方直播中穿短裙高跟疯狂抽象尬舞，对此你怎么看，现在",
                  "url": "https://www.zhihu.com/question/2115424644710912800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：腾讯NBA新签女主播在NBA官方直播中穿",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%85%BE%E8%AE%AFNBA%E6%96%B0%E7%AD%BE%E5%A5%B3%E4%B8%BB%E6%92%AD%E5%9C%A8NBA%E5%AE%98%E6%96%B9%E7%9B%B4%E6%92%AD%E4%B8%AD%E7%A9%BF%E7%9F%AD%E8%A3%99%E9%AB%98%E8%B7%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：腾讯NBA新签女主播在NBA官方直播中穿",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%85%BE%E8%AE%AFNBA%E6%96%B0%E7%AD%BE%E5%A5%B3%E4%B8%BB%E6%92%AD%E5%9C%A8NBA%E5%AE%98%E6%96%B9%E7%9B%B4%E6%92%AD%E4%B8%AD%E7%A9%BF%E7%9F%AD%E8%A3%99%E9%AB%98%E8%B7%9F"
                }
              ]
            },
            {
              "id": "20261216-meme-2",
              "title": "高市被提醒想想蘑菇云下曾发生什么",
              "desc": "来自百度热搜的热点：高市被提醒想想蘑菇云下曾发生什么。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "高市被提醒想想蘑菇云下曾发生什么",
                  "url": "https://m.baidu.com/s?word=%E9%AB%98%E5%B8%82%E8%A2%AB%E6%8F%90%E9%86%92%E6%83%B3%E6%83%B3%E8%98%91%E8%8F%87%E4%BA%91%E4%B8%8B%E6%9B%BE%E5%8F%91%E7%94%9F%E4%BB%80%E4%B9%88&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：高市被提醒想想蘑菇云下曾发生什么",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%AB%98%E5%B8%82%E8%A2%AB%E6%8F%90%E9%86%92%E6%83%B3%E6%83%B3%E8%98%91%E8%8F%87%E4%BA%91%E4%B8%8B%E6%9B%BE%E5%8F%91%E7%94%9F%E4%BB%80%E4%B9%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：高市被提醒想想蘑菇云下曾发生什么",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%AB%98%E5%B8%82%E8%A2%AB%E6%8F%90%E9%86%92%E6%83%B3%E6%83%B3%E8%98%91%E8%8F%87%E4%BA%91%E4%B8%8B%E6%9B%BE%E5%8F%91%E7%94%9F%E4%BB%80%E4%B9%88"
                }
              ]
            },
            {
              "id": "20261216-meme-3",
              "title": "红果短剧试推「1.9 元免广告 1 天」，折算每月花费近 60 元，远高其他平台，这个收费你",
              "desc": "近期，红果短剧因试推“1.9元免广告1天”选项引发讨论。12月15日，话题“红果付费免广告”冲上热搜。 红果短剧 App 内 “免广告畅看短剧” 付费页面显示，“1 天内所有剧免广告”，当前价格为 1.90 元。不少网友表示，1.9元1天，。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "红果短剧试推「1.9 元免广告 1 天」，折算每月花费近 60 元，远高其他平台",
                  "url": "https://www.zhihu.com/question/2116234623311206100"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：红果短剧试推「1.9 元免广告 1 天」",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BA%A2%E6%9E%9C%E7%9F%AD%E5%89%A7%E8%AF%95%E6%8E%A8%E3%80%8C1.9%20%E5%85%83%E5%85%8D%E5%B9%BF%E5%91%8A%201%20%E5%A4%A9%E3%80%8D%20%E6%8A%98%E7%AE%97%E6%AF%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：红果短剧试推「1.9 元免广告 1 天」",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BA%A2%E6%9E%9C%E7%9F%AD%E5%89%A7%E8%AF%95%E6%8E%A8%E3%80%8C1.9%20%E5%85%83%E5%85%8D%E5%B9%BF%E5%91%8A%201%20%E5%A4%A9%E3%80%8D%20%E6%8A%98%E7%AE%97%E6%AF%8F"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261216-edu-1",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261216-edu-2",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261216-edu-3",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261216-house-1",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261216-house-2",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261216-house-3",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-15",
      "weekday": "周二",
      "issue": 31,
      "updatedAt": "2026-12-15 19:21",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261215-ai-1",
              "title": "独家对话破晓智能杨朔：国内最年轻的 AI 教授，如何让机器人触摸物理世界？",
              "desc": "AI理解物理世界，摸到是第一步。 作者丨 齐铖湧 编辑丨岑 峰 2026 年末，随着通用大模型在理解、推理和任务规划上的能力不断提升，把数字世界的智能延伸到真实物理世界，正在成为 AI 行业关注的新命题。 有具身团队放弃具身基模，转头做场景。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "独家对话破晓智能杨朔：国内最年轻的 AI 教授，如何让机器人触摸物理世界？",
                  "url": "https://www.leiphone.com/category/ai/W0ZqiDblFgLIHWiJ.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：独家对话破晓智能杨朔：国内最年轻的 AI",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8B%AC%E5%AE%B6%E5%AF%B9%E8%AF%9D%E7%A0%B4%E6%99%93%E6%99%BA%E8%83%BD%E6%9D%A8%E6%9C%94%EF%BC%9A%E5%9B%BD%E5%86%85%E6%9C%80%E5%B9%B4%E8%BD%BB%E7%9A%84%20AI%20%E6%95%99%E6%8E%88%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：独家对话破晓智能杨朔：国内最年轻的 AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8B%AC%E5%AE%B6%E5%AF%B9%E8%AF%9D%E7%A0%B4%E6%99%93%E6%99%BA%E8%83%BD%E6%9D%A8%E6%9C%94%EF%BC%9A%E5%9B%BD%E5%86%85%E6%9C%80%E5%B9%B4%E8%BD%BB%E7%9A%84%20AI%20%E6%95%99%E6%8E%88%20"
                }
              ]
            },
            {
              "id": "20261215-ai-2",
              "title": "OpenAI：2027 年将成为智能体企业元年",
              "desc": "IT之家 12 月 15 日消息，OpenAI 今日发文称，2027 年将成为智能体企业元年，届时企业将围绕人类与 AI 智能体的工作模式，重新设计工作流程。 IT之家注意到，OpenAI 认为 AI 的发展十分迅速，前进路线基本可以预测。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI：2027 年将成为智能体企业元年",
                  "url": "https://www.ithome.com/1/042/501.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI：2027 年将成为智能体企",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%EF%BC%9A2027%20%E5%B9%B4%E5%B0%86%E6%88%90%E4%B8%BA%E6%99%BA%E8%83%BD%E4%BD%93%E4%BC%81%E4%B8%9A%E5%85%83%E5%B9%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI：2027 年将成为智能体企",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%EF%BC%9A2027%20%E5%B9%B4%E5%B0%86%E6%88%90%E4%B8%BA%E6%99%BA%E8%83%BD%E4%BD%93%E4%BC%81%E4%B8%9A%E5%85%83%E5%B9%B4"
                }
              ]
            },
            {
              "id": "20261215-ai-3",
              "title": "国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
              "desc": "来自量子位的热点：国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
                  "url": "https://www.qbitai.com/2026/12/517454.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国产AI用代码重建了整个卢浮宫，居然还是",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E4%BA%A7AI%E7%94%A8%E4%BB%A3%E7%A0%81%E9%87%8D%E5%BB%BA%E4%BA%86%E6%95%B4%E4%B8%AA%E5%8D%A2%E6%B5%AE%E5%AE%AB%20%E5%B1%85%E7%84%B6%E8%BF%98%E6%98%AF%E4%B8%AAFla"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国产AI用代码重建了整个卢浮宫，居然还是",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E4%BA%A7AI%E7%94%A8%E4%BB%A3%E7%A0%81%E9%87%8D%E5%BB%BA%E4%BA%86%E6%95%B4%E4%B8%AA%E5%8D%A2%E6%B5%AE%E5%AE%AB%20%E5%B1%85%E7%84%B6%E8%BF%98%E6%98%AF%E4%B8%AAFla"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261215-social-1",
              "title": "宇树科技：拟用35亿闲置资金理财",
              "desc": "来自百度热搜的热点：宇树科技：拟用35亿闲置资金理财。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "宇树科技：拟用35亿闲置资金理财",
                  "url": "https://m.baidu.com/s?word=%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%EF%BC%9A%E6%8B%9F%E7%94%A835%E4%BA%BF%E9%97%B2%E7%BD%AE%E8%B5%84%E9%87%91%E7%90%86%E8%B4%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：宇树科技：拟用35亿闲置资金理财",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%EF%BC%9A%E6%8B%9F%E7%94%A835%E4%BA%BF%E9%97%B2%E7%BD%AE%E8%B5%84%E9%87%91%E7%90%86%E8%B4%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：宇树科技：拟用35亿闲置资金理财",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AE%87%E6%A0%91%E7%A7%91%E6%8A%80%EF%BC%9A%E6%8B%9F%E7%94%A835%E4%BA%BF%E9%97%B2%E7%BD%AE%E8%B5%84%E9%87%91%E7%90%86%E8%B4%A2"
                }
              ]
            },
            {
              "id": "20261215-social-2",
              "title": "消费税新政落地带来哪些变化",
              "desc": "来自百度热搜的热点：消费税新政落地带来哪些变化。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "消费税新政落地带来哪些变化",
                  "url": "https://m.baidu.com/s?word=%E6%B6%88%E8%B4%B9%E7%A8%8E%E6%96%B0%E6%94%BF%E8%90%BD%E5%9C%B0%E5%B8%A6%E6%9D%A5%E5%93%AA%E4%BA%9B%E5%8F%98%E5%8C%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：消费税新政落地带来哪些变化",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B6%88%E8%B4%B9%E7%A8%8E%E6%96%B0%E6%94%BF%E8%90%BD%E5%9C%B0%E5%B8%A6%E6%9D%A5%E5%93%AA%E4%BA%9B%E5%8F%98%E5%8C%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：消费税新政落地带来哪些变化",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B6%88%E8%B4%B9%E7%A8%8E%E6%96%B0%E6%94%BF%E8%90%BD%E5%9C%B0%E5%B8%A6%E6%9D%A5%E5%93%AA%E4%BA%9B%E5%8F%98%E5%8C%96"
                }
              ]
            },
            {
              "id": "20261215-social-3",
              "title": "新疆塔克拉玛干沙漠下雪了",
              "desc": "来自百度热搜的热点：新疆塔克拉玛干沙漠下雪了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "新疆塔克拉玛干沙漠下雪了",
                  "url": "https://m.baidu.com/s?word=%E6%96%B0%E7%96%86%E5%A1%94%E5%85%8B%E6%8B%89%E7%8E%9B%E5%B9%B2%E6%B2%99%E6%BC%A0%E4%B8%8B%E9%9B%AA%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：新疆塔克拉玛干沙漠下雪了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%B0%E7%96%86%E5%A1%94%E5%85%8B%E6%8B%89%E7%8E%9B%E5%B9%B2%E6%B2%99%E6%BC%A0%E4%B8%8B%E9%9B%AA%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：新疆塔克拉玛干沙漠下雪了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B0%E7%96%86%E5%A1%94%E5%85%8B%E6%8B%89%E7%8E%9B%E5%B9%B2%E6%B2%99%E6%BC%A0%E4%B8%8B%E9%9B%AA%E4%BA%86"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261215-meme-1",
              "title": "如何看待高市早苗抵达迈阿密后现场冷清没有红毯，遭日本网友群嘲别丢人了？",
              "desc": "高市早苗抵达美国迈阿密，现场冷清，无美方高级官员迎接，也没有红毯_凤凰网高市早苗抵达美国迈阿密，现场冷清，无美方高级官员迎接，也没有红毯 据中国新闻社，12月13日晚，日本首相高市早苗抵达美国迈阿密。 首相官邸发布的视频显示，高市早苗抵达后。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待高市早苗抵达迈阿密后现场冷清没有红毯，遭日本网友群嘲别丢人了？",
                  "url": "https://www.zhihu.com/question/2115844135286601000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待高市早苗抵达迈阿密后现场冷清没有",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%AB%98%E5%B8%82%E6%97%A9%E8%8B%97%E6%8A%B5%E8%BE%BE%E8%BF%88%E9%98%BF%E5%AF%86%E5%90%8E%E7%8E%B0%E5%9C%BA%E5%86%B7%E6%B8%85%E6%B2%A1%E6%9C%89%E7%BA%A2%E6%AF%AF%20%E9%81%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待高市早苗抵达迈阿密后现场冷清没有",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%AB%98%E5%B8%82%E6%97%A9%E8%8B%97%E6%8A%B5%E8%BE%BE%E8%BF%88%E9%98%BF%E5%AF%86%E5%90%8E%E7%8E%B0%E5%9C%BA%E5%86%B7%E6%B8%85%E6%B2%A1%E6%9C%89%E7%BA%A2%E6%AF%AF%20%E9%81%AD"
                }
              ]
            },
            {
              "id": "20261215-meme-2",
              "title": "为什么现在宅斗剧这么火，反而宫斗剧不火了？",
              "desc": "来自知乎热榜的热点：为什么现在宅斗剧这么火，反而宫斗剧不火了？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "为什么现在宅斗剧这么火，反而宫斗剧不火了？",
                  "url": "https://www.zhihu.com/question/2102676055945433900"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：为什么现在宅斗剧这么火，反而宫斗剧不火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%BA%E4%BB%80%E4%B9%88%E7%8E%B0%E5%9C%A8%E5%AE%85%E6%96%97%E5%89%A7%E8%BF%99%E4%B9%88%E7%81%AB%20%E5%8F%8D%E8%80%8C%E5%AE%AB%E6%96%97%E5%89%A7%E4%B8%8D%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：为什么现在宅斗剧这么火，反而宫斗剧不火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%BA%E4%BB%80%E4%B9%88%E7%8E%B0%E5%9C%A8%E5%AE%85%E6%96%97%E5%89%A7%E8%BF%99%E4%B9%88%E7%81%AB%20%E5%8F%8D%E8%80%8C%E5%AE%AB%E6%96%97%E5%89%A7%E4%B8%8D%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261215-meme-3",
              "title": "从深圳到迈阿密",
              "desc": "来自百度热搜的热点：从深圳到迈阿密。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从深圳到迈阿密",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8E%E6%B7%B1%E5%9C%B3%E5%88%B0%E8%BF%88%E9%98%BF%E5%AF%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从深圳到迈阿密",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8E%E6%B7%B1%E5%9C%B3%E5%88%B0%E8%BF%88%E9%98%BF%E5%AF%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从深圳到迈阿密",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8E%E6%B7%B1%E5%9C%B3%E5%88%B0%E8%BF%88%E9%98%BF%E5%AF%86"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261215-edu-1",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            },
            {
              "id": "20261215-edu-2",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            },
            {
              "id": "20261215-edu-3",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261215-house-1",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261215-house-2",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261215-house-3",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-14",
      "weekday": "周一",
      "issue": 30,
      "updatedAt": "2026-12-14 01:32",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261214-ai-1",
              "title": "IT早报 1214：DeepSeek 等多家大模型与华为昇腾达成合作；11 月国内手机出货量",
              "desc": "“IT早报”时间，大家好，现在是 2026 年 12 月 14 日星期一，今天的重要科技资讯有： 1. DeepSeek、Kimi、MiniMax 等多家大模型厂商与华为昇腾达成合作 12 月 12 日，以“AI 新时代共建新生态”为主题的。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "IT早报 1214：DeepSeek 等多家大模型与华为昇腾达成合作；11 月国",
                  "url": "https://www.ithome.com/1/041/277.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：IT早报 1214：DeepSeek 等",
                  "url": "https://www.zhihu.com/search?type=content&q=IT%E6%97%A9%E6%8A%A5%201214%EF%BC%9ADeepSeek%20%E7%AD%89%E5%A4%9A%E5%AE%B6%E5%A4%A7%E6%A8%A1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：IT早报 1214：DeepSeek 等",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=IT%E6%97%A9%E6%8A%A5%201214%EF%BC%9ADeepSeek%20%E7%AD%89%E5%A4%9A%E5%AE%B6%E5%A4%A7%E6%A8%A1"
                }
              ]
            },
            {
              "id": "20261214-ai-2",
              "title": "颜水成新作：当模型匹配最完美的 Harness，9B 小模型或能超过 DeepSeek、GL",
              "desc": "RSI 的关键，在于找到模型与 Harness 最优配对 作者丨 高允毅 编辑丨岑 峰 大家都在追求更强的模型，更强的 Harness，但当两者各自迭代升级却不匹配，这正是 Agent 进化史上的最大“内耗”。 比如，模型习惯调用工具时，输。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "颜水成新作：当模型匹配最完美的 Harness，9B 小模型或能超过 DeepS",
                  "url": "https://www.leiphone.com/category/yanxishe/G5qKd028bpLX9CMI.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：颜水成新作：当模型匹配最完美的 Harn",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A2%9C%E6%B0%B4%E6%88%90%E6%96%B0%E4%BD%9C%EF%BC%9A%E5%BD%93%E6%A8%A1%E5%9E%8B%E5%8C%B9%E9%85%8D%E6%9C%80%E5%AE%8C%E7%BE%8E%E7%9A%84%20Harness%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：颜水成新作：当模型匹配最完美的 Harn",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A2%9C%E6%B0%B4%E6%88%90%E6%96%B0%E4%BD%9C%EF%BC%9A%E5%BD%93%E6%A8%A1%E5%9E%8B%E5%8C%B9%E9%85%8D%E6%9C%80%E5%AE%8C%E7%BE%8E%E7%9A%84%20Harness%20"
                }
              ]
            },
            {
              "id": "20261214-ai-3",
              "title": "OpenAI证明π与e代数独立，只用21页",
              "desc": "来自量子位的热点：OpenAI证明π与e代数独立，只用21页。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI证明π与e代数独立，只用21页",
                  "url": "https://www.qbitai.com/2026/12/516837.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI证明π与e代数独立，只用21",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%E8%AF%81%E6%98%8E%CF%80%E4%B8%8Ee%E4%BB%A3%E6%95%B0%E7%8B%AC%E7%AB%8B%20%E5%8F%AA%E7%94%A821%E9%A1%B5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI证明π与e代数独立，只用21",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%E8%AF%81%E6%98%8E%CF%80%E4%B8%8Ee%E4%BB%A3%E6%95%B0%E7%8B%AC%E7%AB%8B%20%E5%8F%AA%E7%94%A821%E9%A1%B5"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261214-social-1",
              "title": "从APEC到G20 中国方案汇聚发展合力",
              "desc": "来自百度热搜的热点：从APEC到G20 中国方案汇聚发展合力。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从APEC到G20 中国方案汇聚发展合力",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8EAPEC%E5%88%B0G20+%E4%B8%AD%E5%9B%BD%E6%96%B9%E6%A1%88%E6%B1%87%E8%81%9A%E5%8F%91%E5%B1%95%E5%90%88%E5%8A%9B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从APEC到G20 中国方案汇聚发展合力",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8EAPEC%E5%88%B0G20%20%E4%B8%AD%E5%9B%BD%E6%96%B9%E6%A1%88%E6%B1%87%E8%81%9A%E5%8F%91%E5%B1%95%E5%90%88%E5%8A%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从APEC到G20 中国方案汇聚发展合力",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8EAPEC%E5%88%B0G20%20%E4%B8%AD%E5%9B%BD%E6%96%B9%E6%A1%88%E6%B1%87%E8%81%9A%E5%8F%91%E5%B1%95%E5%90%88%E5%8A%9B"
                }
              ]
            },
            {
              "id": "20261214-social-2",
              "title": "甘肃会宁5.8级地震",
              "desc": "来自百度热搜的热点：甘肃会宁5.8级地震。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "甘肃会宁5.8级地震",
                  "url": "https://m.baidu.com/s?word=%E7%94%98%E8%82%83%E4%BC%9A%E5%AE%815.8%E7%BA%A7%E5%9C%B0%E9%9C%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：甘肃会宁5.8级地震",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%94%98%E8%82%83%E4%BC%9A%E5%AE%815.8%E7%BA%A7%E5%9C%B0%E9%9C%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：甘肃会宁5.8级地震",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%94%98%E8%82%83%E4%BC%9A%E5%AE%815.8%E7%BA%A7%E5%9C%B0%E9%9C%87"
                }
              ]
            },
            {
              "id": "20261214-social-3",
              "title": "G20为什么叫“20”却有21个成员",
              "desc": "来自百度热搜的热点：G20为什么叫“20”却有21个成员。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "G20为什么叫“20”却有21个成员",
                  "url": "https://m.baidu.com/s?word=G20%E4%B8%BA%E4%BB%80%E4%B9%88%E5%8F%AB%E2%80%9C20%E2%80%9D%E5%8D%B4%E6%9C%8921%E4%B8%AA%E6%88%90%E5%91%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：G20为什么叫“20”却有21个成员",
                  "url": "https://www.zhihu.com/search?type=content&q=G20%E4%B8%BA%E4%BB%80%E4%B9%88%E5%8F%AB%E2%80%9C20%E2%80%9D%E5%8D%B4%E6%9C%8921%E4%B8%AA%E6%88%90%E5%91%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：G20为什么叫“20”却有21个成员",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=G20%E4%B8%BA%E4%BB%80%E4%B9%88%E5%8F%AB%E2%80%9C20%E2%80%9D%E5%8D%B4%E6%9C%8921%E4%B8%AA%E6%88%90%E5%91%98"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261214-meme-1",
              "title": "胡先煦接沈腾的梗像喝水一样简单",
              "desc": "来自百度热搜的热点：胡先煦接沈腾的梗像喝水一样简单。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "胡先煦接沈腾的梗像喝水一样简单",
                  "url": "https://m.baidu.com/s?word=%E8%83%A1%E5%85%88%E7%85%A6%E6%8E%A5%E6%B2%88%E8%85%BE%E7%9A%84%E6%A2%97%E5%83%8F%E5%96%9D%E6%B0%B4%E4%B8%80%E6%A0%B7%E7%AE%80%E5%8D%95&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：胡先煦接沈腾的梗像喝水一样简单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%83%A1%E5%85%88%E7%85%A6%E6%8E%A5%E6%B2%88%E8%85%BE%E7%9A%84%E6%A2%97%E5%83%8F%E5%96%9D%E6%B0%B4%E4%B8%80%E6%A0%B7%E7%AE%80%E5%8D%95"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：胡先煦接沈腾的梗像喝水一样简单",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%83%A1%E5%85%88%E7%85%A6%E6%8E%A5%E6%B2%88%E8%85%BE%E7%9A%84%E6%A2%97%E5%83%8F%E5%96%9D%E6%B0%B4%E4%B8%80%E6%A0%B7%E7%AE%80%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261214-meme-2",
              "title": "如何看待高中生买“i9级处理器”电脑，发现问题并起诉到法院，法院判商家退一并赔偿六千元？",
              "desc": "[4 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待高中生买“i9级处理器”电脑，发现问题并起诉到法院，法院判商家退一并赔偿",
                  "url": "https://www.zhihu.com/question/2114981466127996000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待高中生买“i9级处理器”电脑，发",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%AB%98%E4%B8%AD%E7%94%9F%E4%B9%B0%E2%80%9Ci9%E7%BA%A7%E5%A4%84%E7%90%86%E5%99%A8%E2%80%9D%E7%94%B5%E8%84%91%20%E5%8F%91%E7%8E%B0%E9%97%AE%E9%A2%98%E5%B9%B6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待高中生买“i9级处理器”电脑，发",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%AB%98%E4%B8%AD%E7%94%9F%E4%B9%B0%E2%80%9Ci9%E7%BA%A7%E5%A4%84%E7%90%86%E5%99%A8%E2%80%9D%E7%94%B5%E8%84%91%20%E5%8F%91%E7%8E%B0%E9%97%AE%E9%A2%98%E5%B9%B6"
                }
              ]
            },
            {
              "id": "20261214-meme-3",
              "title": "地震已致甘肃14人遇难",
              "desc": "来自百度热搜的热点：地震已致甘肃14人遇难。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "地震已致甘肃14人遇难",
                  "url": "https://m.baidu.com/s?word=%E5%9C%B0%E9%9C%87%E5%B7%B2%E8%87%B4%E7%94%98%E8%82%8314%E4%BA%BA%E9%81%87%E9%9A%BE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：地震已致甘肃14人遇难",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9C%B0%E9%9C%87%E5%B7%B2%E8%87%B4%E7%94%98%E8%82%8314%E4%BA%BA%E9%81%87%E9%9A%BE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：地震已致甘肃14人遇难",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9C%B0%E9%9C%87%E5%B7%B2%E8%87%B4%E7%94%98%E8%82%8314%E4%BA%BA%E9%81%87%E9%9A%BE"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261214-edu-1",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261214-edu-2",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261214-edu-3",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261214-house-1",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261214-house-2",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261214-house-3",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-13",
      "weekday": "周日",
      "issue": 29,
      "updatedAt": "2026-12-13 01:37",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261213-ai-1",
              "title": "扩散智能创始人孔令鹏：扩散模型的价值不止于提速，更在于贯通语言、视觉与动作",
              "desc": "12月11日，在 XAIR 2026 大会上，香港大学教授、扩散智能创始人孔令鹏提出，扩散模型有望成为具身智能的统一多模态底座。机器人要完成复杂任务，需要把眼前的场景、任务目标和后续动作一起考虑。扩散模型能够从整体入手，并行生成、逐步调整动。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "扩散智能创始人孔令鹏：扩散模型的价值不止于提速，更在于贯通语言、视觉与动作",
                  "url": "https://www.leiphone.com/category/industrynews/IZqRCmpRHQPOnOmK.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：扩散智能创始人孔令鹏：扩散模型的价值不止",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%89%A9%E6%95%A3%E6%99%BA%E8%83%BD%E5%88%9B%E5%A7%8B%E4%BA%BA%E5%AD%94%E4%BB%A4%E9%B9%8F%EF%BC%9A%E6%89%A9%E6%95%A3%E6%A8%A1%E5%9E%8B%E7%9A%84%E4%BB%B7%E5%80%BC%E4%B8%8D%E6%AD%A2%E4%BA%8E%E6%8F%90%E9%80%9F%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：扩散智能创始人孔令鹏：扩散模型的价值不止",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%89%A9%E6%95%A3%E6%99%BA%E8%83%BD%E5%88%9B%E5%A7%8B%E4%BA%BA%E5%AD%94%E4%BB%A4%E9%B9%8F%EF%BC%9A%E6%89%A9%E6%95%A3%E6%A8%A1%E5%9E%8B%E7%9A%84%E4%BB%B7%E5%80%BC%E4%B8%8D%E6%AD%A2%E4%BA%8E%E6%8F%90%E9%80%9F%20"
                }
              ]
            },
            {
              "id": "20261213-ai-2",
              "title": "华为张熙伟：明年国内大模型加速迈向 10T 级规模，昇腾会进一步提升软件生态易用性、支撑下一",
              "desc": "IT之家 12 月 12 日现场消息，以“AI 新时代共建新生态”为主题的 2026 昇腾开源软件大会，今日在北京中关村国际创新中心举办。 大会现场，华为副总裁、计算产品线总裁张熙伟发表致辞。他表示，AI 产业的发展充满想象和机遇，向上的高。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "华为张熙伟：明年国内大模型加速迈向 10T 级规模，昇腾会进一步提升软件生态易用",
                  "url": "https://www.ithome.com/1/041/040.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：华为张熙伟：明年国内大模型加速迈向 10",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%8E%E4%B8%BA%E5%BC%A0%E7%86%99%E4%BC%9F%EF%BC%9A%E6%98%8E%E5%B9%B4%E5%9B%BD%E5%86%85%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E8%BF%88%E5%90%91%2010T%20%E7%BA%A7%E8%A7%84"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：华为张熙伟：明年国内大模型加速迈向 10",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%8E%E4%B8%BA%E5%BC%A0%E7%86%99%E4%BC%9F%EF%BC%9A%E6%98%8E%E5%B9%B4%E5%9B%BD%E5%86%85%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E8%BF%88%E5%90%91%2010T%20%E7%BA%A7%E8%A7%84"
                }
              ]
            },
            {
              "id": "20261213-ai-3",
              "title": "通用大模型之外，机器人还需“养成”物理直觉丨酷哇科技MEET2027",
              "desc": "来自量子位的热点：通用大模型之外，机器人还需“养成”物理直觉丨酷哇科技MEET2027。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "通用大模型之外，机器人还需“养成”物理直觉丨酷哇科技MEET2027",
                  "url": "https://www.qbitai.com/2026/12/516713.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：通用大模型之外，机器人还需“养成”物理直",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%80%9A%E7%94%A8%E5%A4%A7%E6%A8%A1%E5%9E%8B%E4%B9%8B%E5%A4%96%20%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%98%E9%9C%80%E2%80%9C%E5%85%BB%E6%88%90%E2%80%9D%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%A8%E9%85%B7%E5%93%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：通用大模型之外，机器人还需“养成”物理直",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%80%9A%E7%94%A8%E5%A4%A7%E6%A8%A1%E5%9E%8B%E4%B9%8B%E5%A4%96%20%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%BF%98%E9%9C%80%E2%80%9C%E5%85%BB%E6%88%90%E2%80%9D%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%A8%E9%85%B7%E5%93%87"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261213-social-1",
              "title": "19371213 一刻也不敢忘",
              "desc": "来自百度热搜的热点：19371213 一刻也不敢忘。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "19371213 一刻也不敢忘",
                  "url": "https://m.baidu.com/s?word=19371213+%E4%B8%80%E5%88%BB%E4%B9%9F%E4%B8%8D%E6%95%A2%E5%BF%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：19371213 一刻也不敢忘",
                  "url": "https://www.zhihu.com/search?type=content&q=19371213%20%E4%B8%80%E5%88%BB%E4%B9%9F%E4%B8%8D%E6%95%A2%E5%BF%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：19371213 一刻也不敢忘",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=19371213%20%E4%B8%80%E5%88%BB%E4%B9%9F%E4%B8%8D%E6%95%A2%E5%BF%98"
                }
              ]
            },
            {
              "id": "20261213-social-2",
              "title": "白岩松谈“22亿巨贪”被执行死刑",
              "desc": "来自百度热搜的热点：白岩松谈“22亿巨贪”被执行死刑。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "白岩松谈“22亿巨贪”被执行死刑",
                  "url": "https://m.baidu.com/s?word=%E7%99%BD%E5%B2%A9%E6%9D%BE%E8%B0%88%E2%80%9C22%E4%BA%BF%E5%B7%A8%E8%B4%AA%E2%80%9D%E8%A2%AB%E6%89%A7%E8%A1%8C%E6%AD%BB%E5%88%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：白岩松谈“22亿巨贪”被执行死刑",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%99%BD%E5%B2%A9%E6%9D%BE%E8%B0%88%E2%80%9C22%E4%BA%BF%E5%B7%A8%E8%B4%AA%E2%80%9D%E8%A2%AB%E6%89%A7%E8%A1%8C%E6%AD%BB%E5%88%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：白岩松谈“22亿巨贪”被执行死刑",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%99%BD%E5%B2%A9%E6%9D%BE%E8%B0%88%E2%80%9C22%E4%BA%BF%E5%B7%A8%E8%B4%AA%E2%80%9D%E8%A2%AB%E6%89%A7%E8%A1%8C%E6%AD%BB%E5%88%91"
                }
              ]
            },
            {
              "id": "20261213-social-3",
              "title": "想买千元机先别急 手机店老板提醒",
              "desc": "来自百度热搜的热点：想买千元机先别急 手机店老板提醒。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "想买千元机先别急 手机店老板提醒",
                  "url": "https://m.baidu.com/s?word=%E6%83%B3%E4%B9%B0%E5%8D%83%E5%85%83%E6%9C%BA%E5%85%88%E5%88%AB%E6%80%A5+%E6%89%8B%E6%9C%BA%E5%BA%97%E8%80%81%E6%9D%BF%E6%8F%90%E9%86%92&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：想买千元机先别急 手机店老板提醒",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%83%B3%E4%B9%B0%E5%8D%83%E5%85%83%E6%9C%BA%E5%85%88%E5%88%AB%E6%80%A5%20%E6%89%8B%E6%9C%BA%E5%BA%97%E8%80%81%E6%9D%BF%E6%8F%90%E9%86%92"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：想买千元机先别急 手机店老板提醒",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%83%B3%E4%B9%B0%E5%8D%83%E5%85%83%E6%9C%BA%E5%85%88%E5%88%AB%E6%80%A5%20%E6%89%8B%E6%9C%BA%E5%BA%97%E8%80%81%E6%9D%BF%E6%8F%90%E9%86%92"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261213-meme-1",
              "title": "追雪航线火了",
              "desc": "来自百度热搜的热点：追雪航线火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "追雪航线火了",
                  "url": "https://m.baidu.com/s?word=%E8%BF%BD%E9%9B%AA%E8%88%AA%E7%BA%BF%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：追雪航线火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%BD%E9%9B%AA%E8%88%AA%E7%BA%BF%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：追雪航线火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%BD%E9%9B%AA%E8%88%AA%E7%BA%BF%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261213-meme-2",
              "title": "聚焦发展 “G20时间”的中国声音",
              "desc": "来自百度热搜的热点：聚焦发展 “G20时间”的中国声音。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "聚焦发展 “G20时间”的中国声音",
                  "url": "https://m.baidu.com/s?word=%E8%81%9A%E7%84%A6%E5%8F%91%E5%B1%95+%E2%80%9CG20%E6%97%B6%E9%97%B4%E2%80%9D%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%A3%B0%E9%9F%B3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：聚焦发展 “G20时间”的中国声音",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%81%9A%E7%84%A6%E5%8F%91%E5%B1%95%20%E2%80%9CG20%E6%97%B6%E9%97%B4%E2%80%9D%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%A3%B0%E9%9F%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：聚焦发展 “G20时间”的中国声音",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%81%9A%E7%84%A6%E5%8F%91%E5%B1%95%20%E2%80%9CG20%E6%97%B6%E9%97%B4%E2%80%9D%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%A3%B0%E9%9F%B3"
                }
              ]
            },
            {
              "id": "20261213-meme-3",
              "title": "塞尔维亚军工厂爆炸致超1000人受伤，武契奇称爆炸事件存疑，给国防工业造成沉重打击，哪些信息",
              "desc": "更新：武契奇称军工厂爆炸事件存疑 CCTV国际时讯消息，当地时间12月12日，塞尔维亚前总统武契奇就巴里奇军工厂爆炸事件发表讲话，表示此次爆炸给塞尔维亚国家及国防工业造成沉重打击，事件存在诸多疑点，必须查明责任人。 武契奇就军工厂爆炸事件发。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "塞尔维亚军工厂爆炸致超1000人受伤，武契奇称爆炸事件存疑，给国防工业造成沉重打",
                  "url": "https://www.zhihu.com/question/2115113467040617200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：塞尔维亚军工厂爆炸致超1000人受伤，武",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A1%9E%E5%B0%94%E7%BB%B4%E4%BA%9A%E5%86%9B%E5%B7%A5%E5%8E%82%E7%88%86%E7%82%B8%E8%87%B4%E8%B6%851000%E4%BA%BA%E5%8F%97%E4%BC%A4%20%E6%AD%A6%E5%A5%91%E5%A5%87%E7%A7%B0%E7%88%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：塞尔维亚军工厂爆炸致超1000人受伤，武",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A1%9E%E5%B0%94%E7%BB%B4%E4%BA%9A%E5%86%9B%E5%B7%A5%E5%8E%82%E7%88%86%E7%82%B8%E8%87%B4%E8%B6%851000%E4%BA%BA%E5%8F%97%E4%BC%A4%20%E6%AD%A6%E5%A5%91%E5%A5%87%E7%A7%B0%E7%88%86"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261213-edu-1",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261213-edu-2",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261213-edu-3",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261213-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261213-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261213-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-12",
      "weekday": "周六",
      "issue": 28,
      "updatedAt": "2026-12-12 01:28",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261212-ai-1",
              "title": "美国拟切断中国企业获取美国境内AI算力的渠道；DeepSeek拟春节前提交IPO申请，估值或",
              "desc": "要闻提示 1.美国拟切断中国企业获取美国境内 AI 算力的渠道 2.曝DeepSeek拟春节前提交IPO申请，最新估值或达1.67万亿元 3.法拉第未来面临退市压力：贾跃亭主动降薪只拿最低工资 4.百度宣布首次现金分红，派息总额约1.5亿美。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "美国拟切断中国企业获取美国境内AI算力的渠道；DeepSeek拟春节前提交IPO",
                  "url": "https://www.leiphone.com/category/zaobao/NeeT49BTw9rrasEc.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：美国拟切断中国企业获取美国境内AI算力的",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E5%9B%BD%E6%8B%9F%E5%88%87%E6%96%AD%E4%B8%AD%E5%9B%BD%E4%BC%81%E4%B8%9A%E8%8E%B7%E5%8F%96%E7%BE%8E%E5%9B%BD%E5%A2%83%E5%86%85AI%E7%AE%97%E5%8A%9B%E7%9A%84%E6%B8%A0%E9%81%93%EF%BC%9BD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：美国拟切断中国企业获取美国境内AI算力的",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8E%E5%9B%BD%E6%8B%9F%E5%88%87%E6%96%AD%E4%B8%AD%E5%9B%BD%E4%BC%81%E4%B8%9A%E8%8E%B7%E5%8F%96%E7%BE%8E%E5%9B%BD%E5%A2%83%E5%86%85AI%E7%AE%97%E5%8A%9B%E7%9A%84%E6%B8%A0%E9%81%93%EF%BC%9BD"
                }
              ]
            },
            {
              "id": "20261212-ai-2",
              "title": "IT早报 1212：OpenAI 发布 GPT-6.3Astra；闲鱼禁止境外大模型账号与 ",
              "desc": "“IT早报”时间，大家好，现在是 2026 年 12 月 12 日星期六，今天的重要科技资讯有： 1. OpenAI 最强 AI 模型：GPT-6.3 Astra 速度飙升 25%，首次解锁原生音视频理解 OpenAI 发布新一代旗舰大模型。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "IT早报 1212：OpenAI 发布 GPT-6.3Astra；闲鱼禁止境外大",
                  "url": "https://www.ithome.com/1/040/798.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：IT早报 1212：OpenAI 发布 ",
                  "url": "https://www.zhihu.com/search?type=content&q=IT%E6%97%A9%E6%8A%A5%201212%EF%BC%9AOpenAI%20%E5%8F%91%E5%B8%83%20GPT-"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：IT早报 1212：OpenAI 发布 ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=IT%E6%97%A9%E6%8A%A5%201212%EF%BC%9AOpenAI%20%E5%8F%91%E5%B8%83%20GPT-"
                }
              ]
            },
            {
              "id": "20261212-ai-3",
              "title": "谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的",
              "desc": "来自量子位的热点：谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的",
                  "url": "https://www.qbitai.com/2026/12/516661.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：谷歌新版AlphaFold模型发布，但和",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B0%B7%E6%AD%8C%E6%96%B0%E7%89%88AlphaFold%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83%20%E4%BD%86%E5%92%8CDeep"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：谷歌新版AlphaFold模型发布，但和",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B0%B7%E6%AD%8C%E6%96%B0%E7%89%88AlphaFold%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83%20%E4%BD%86%E5%92%8CDeep"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261212-social-1",
              "title": "马来西亚总理拒绝配合美国卡中国脖子",
              "desc": "来自百度热搜的热点：马来西亚总理拒绝配合美国卡中国脖子。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "马来西亚总理拒绝配合美国卡中国脖子",
                  "url": "https://m.baidu.com/s?word=%E9%A9%AC%E6%9D%A5%E8%A5%BF%E4%BA%9A%E6%80%BB%E7%90%86%E6%8B%92%E7%BB%9D%E9%85%8D%E5%90%88%E7%BE%8E%E5%9B%BD%E5%8D%A1%E4%B8%AD%E5%9B%BD%E8%84%96%E5%AD%90&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：马来西亚总理拒绝配合美国卡中国脖子",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A9%AC%E6%9D%A5%E8%A5%BF%E4%BA%9A%E6%80%BB%E7%90%86%E6%8B%92%E7%BB%9D%E9%85%8D%E5%90%88%E7%BE%8E%E5%9B%BD%E5%8D%A1%E4%B8%AD%E5%9B%BD%E8%84%96%E5%AD%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：马来西亚总理拒绝配合美国卡中国脖子",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A9%AC%E6%9D%A5%E8%A5%BF%E4%BA%9A%E6%80%BB%E7%90%86%E6%8B%92%E7%BB%9D%E9%85%8D%E5%90%88%E7%BE%8E%E5%9B%BD%E5%8D%A1%E4%B8%AD%E5%9B%BD%E8%84%96%E5%AD%90"
                }
              ]
            },
            {
              "id": "20261212-social-2",
              "title": "大国粮仓是如何交出高分答卷的",
              "desc": "来自百度热搜的热点：大国粮仓是如何交出高分答卷的。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "大国粮仓是如何交出高分答卷的",
                  "url": "https://m.baidu.com/s?word=%E5%A4%A7%E5%9B%BD%E7%B2%AE%E4%BB%93%E6%98%AF%E5%A6%82%E4%BD%95%E4%BA%A4%E5%87%BA%E9%AB%98%E5%88%86%E7%AD%94%E5%8D%B7%E7%9A%84&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大国粮仓是如何交出高分答卷的",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E5%9B%BD%E7%B2%AE%E4%BB%93%E6%98%AF%E5%A6%82%E4%BD%95%E4%BA%A4%E5%87%BA%E9%AB%98%E5%88%86%E7%AD%94%E5%8D%B7%E7%9A%84"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大国粮仓是如何交出高分答卷的",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E5%9B%BD%E7%B2%AE%E4%BB%93%E6%98%AF%E5%A6%82%E4%BD%95%E4%BA%A4%E5%87%BA%E9%AB%98%E5%88%86%E7%AD%94%E5%8D%B7%E7%9A%84"
                }
              ]
            },
            {
              "id": "20261212-social-3",
              "title": "当地回应农村白事办席需提前5天报备",
              "desc": "来自百度热搜的热点：当地回应农村白事办席需提前5天报备。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "当地回应农村白事办席需提前5天报备",
                  "url": "https://m.baidu.com/s?word=%E5%BD%93%E5%9C%B0%E5%9B%9E%E5%BA%94%E5%86%9C%E6%9D%91%E7%99%BD%E4%BA%8B%E5%8A%9E%E5%B8%AD%E9%9C%80%E6%8F%90%E5%89%8D5%E5%A4%A9%E6%8A%A5%E5%A4%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：当地回应农村白事办席需提前5天报备",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BD%93%E5%9C%B0%E5%9B%9E%E5%BA%94%E5%86%9C%E6%9D%91%E7%99%BD%E4%BA%8B%E5%8A%9E%E5%B8%AD%E9%9C%80%E6%8F%90%E5%89%8D5%E5%A4%A9%E6%8A%A5%E5%A4%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：当地回应农村白事办席需提前5天报备",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BD%93%E5%9C%B0%E5%9B%9E%E5%BA%94%E5%86%9C%E6%9D%91%E7%99%BD%E4%BA%8B%E5%8A%9E%E5%B8%AD%E9%9C%80%E6%8F%90%E5%89%8D5%E5%A4%A9%E6%8A%A5%E5%A4%87"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261212-meme-1",
              "title": "网友喊话奶茶店下架苹果糖",
              "desc": "来自百度热搜的热点：网友喊话奶茶店下架苹果糖。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友喊话奶茶店下架苹果糖",
                  "url": "https://m.baidu.com/s?word=%E7%BD%91%E5%8F%8B%E5%96%8A%E8%AF%9D%E5%A5%B6%E8%8C%B6%E5%BA%97%E4%B8%8B%E6%9E%B6%E8%8B%B9%E6%9E%9C%E7%B3%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友喊话奶茶店下架苹果糖",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E5%96%8A%E8%AF%9D%E5%A5%B6%E8%8C%B6%E5%BA%97%E4%B8%8B%E6%9E%B6%E8%8B%B9%E6%9E%9C%E7%B3%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友喊话奶茶店下架苹果糖",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E5%96%8A%E8%AF%9D%E5%A5%B6%E8%8C%B6%E5%BA%97%E4%B8%8B%E6%9E%B6%E8%8B%B9%E6%9E%9C%E7%B3%96"
                }
              ]
            },
            {
              "id": "20261212-meme-2",
              "title": "如何评价OpenAI 发布的 GPT-6.3 Astra？",
              "desc": "面向 ChatGPT Plus、Pro 和 Business 用户，我们将GPT-6.3 Astra的使用量提升至GPT-6.2 Astra 的3倍，让更多人能在更多工作中使用我们的前沿模型。在API中，我们将标准模式和快速模式的服务速度均。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何评价OpenAI 发布的 GPT-6.3 Astra？",
                  "url": "https://www.zhihu.com/question/2114922307508495000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何评价OpenAI 发布的 GPT-6",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E8%AF%84%E4%BB%B7OpenAI%20%E5%8F%91%E5%B8%83%E7%9A%84%20GPT-6.3%20A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何评价OpenAI 发布的 GPT-6",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E8%AF%84%E4%BB%B7OpenAI%20%E5%8F%91%E5%B8%83%E7%9A%84%20GPT-6.3%20A"
                }
              ]
            },
            {
              "id": "20261212-meme-3",
              "title": "机票预订量暴涨超500%！价格低至1折",
              "desc": "来自百度热搜的热点：机票预订量暴涨超500%！价格低至1折。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "机票预订量暴涨超500%！价格低至1折",
                  "url": "https://m.baidu.com/s?word=%E6%9C%BA%E7%A5%A8%E9%A2%84%E8%AE%A2%E9%87%8F%E6%9A%B4%E6%B6%A8%E8%B6%85500%25%EF%BC%81%E4%BB%B7%E6%A0%BC%E4%BD%8E%E8%87%B31%E6%8A%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：机票预订量暴涨超500%！价格低至1折",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9C%BA%E7%A5%A8%E9%A2%84%E8%AE%A2%E9%87%8F%E6%9A%B4%E6%B6%A8%E8%B6%85500%25%20%E4%BB%B7%E6%A0%BC%E4%BD%8E%E8%87%B31%E6%8A%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：机票预订量暴涨超500%！价格低至1折",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9C%BA%E7%A5%A8%E9%A2%84%E8%AE%A2%E9%87%8F%E6%9A%B4%E6%B6%A8%E8%B6%85500%25%20%E4%BB%B7%E6%A0%BC%E4%BD%8E%E8%87%B31%E6%8A%98"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261212-edu-1",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261212-edu-2",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261212-edu-3",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261212-house-1",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261212-house-2",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261212-house-3",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-11",
      "weekday": "周五",
      "issue": 27,
      "updatedAt": "2026-12-11 01:30",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261211-ai-1",
              "title": "谷歌发布 2 款 Gemini AI 转录模型：可处理 8 小时录音，为每个词添加时间戳",
              "desc": "IT之家 12 月 11 日消息，谷歌昨日（12 月 10 日）发布博文， 宣布推出 Gemini Transcribe Live 1 与 Gemini Transcribe 1 两款语音转文字模型， 目前已经通过 Gemini API、G。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "谷歌发布 2 款 Gemini AI 转录模型：可处理 8 小时录音，为每个词添",
                  "url": "https://www.ithome.com/1/040/207.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：谷歌发布 2 款 Gemini AI 转",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B0%B7%E6%AD%8C%E5%8F%91%E5%B8%83%202%20%E6%AC%BE%20Gemini%20AI%20%E8%BD%AC%E5%BD%95%E6%A8%A1%E5%9E%8B%EF%BC%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：谷歌发布 2 款 Gemini AI 转",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B0%B7%E6%AD%8C%E5%8F%91%E5%B8%83%202%20%E6%AC%BE%20Gemini%20AI%20%E8%BD%AC%E5%BD%95%E6%A8%A1%E5%9E%8B%EF%BC%9A"
                }
              ]
            },
            {
              "id": "20261211-ai-2",
              "title": "四大榜单登顶！国产触觉灵巧操作模型全栈开源，超越GPT-6 Astra与Fable 5.2",
              "desc": "来自量子位的热点：四大榜单登顶！国产触觉灵巧操作模型全栈开源，超越GPT-6 Astra与Fable 5.2。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "四大榜单登顶！国产触觉灵巧操作模型全栈开源，超越GPT-6 Astra与Fabl",
                  "url": "https://www.qbitai.com/2026/12/516393.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：四大榜单登顶！国产触觉灵巧操作模型全栈开",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%9B%E5%A4%A7%E6%A6%9C%E5%8D%95%E7%99%BB%E9%A1%B6%20%E5%9B%BD%E4%BA%A7%E8%A7%A6%E8%A7%89%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E5%BC%80%E6%BA%90%20%E8%B6%85%E8%B6%8A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：四大榜单登顶！国产触觉灵巧操作模型全栈开",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%9B%E5%A4%A7%E6%A6%9C%E5%8D%95%E7%99%BB%E9%A1%B6%20%E5%9B%BD%E4%BA%A7%E8%A7%A6%E8%A7%89%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E6%A8%A1%E5%9E%8B%E5%85%A8%E6%A0%88%E5%BC%80%E6%BA%90%20%E8%B6%85%E8%B6%8A"
                }
              ]
            },
            {
              "id": "20261211-ai-3",
              "title": "中央经济工作会议在北京举行",
              "desc": "来自百度热搜的热点：中央经济工作会议在北京举行。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中央经济工作会议在北京举行",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%A4%AE%E7%BB%8F%E6%B5%8E%E5%B7%A5%E4%BD%9C%E4%BC%9A%E8%AE%AE%E5%9C%A8%E5%8C%97%E4%BA%AC%E4%B8%BE%E8%A1%8C&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中央经济工作会议在北京举行",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%A4%AE%E7%BB%8F%E6%B5%8E%E5%B7%A5%E4%BD%9C%E4%BC%9A%E8%AE%AE%E5%9C%A8%E5%8C%97%E4%BA%AC%E4%B8%BE%E8%A1%8C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中央经济工作会议在北京举行",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%A4%AE%E7%BB%8F%E6%B5%8E%E5%B7%A5%E4%BD%9C%E4%BC%9A%E8%AE%AE%E5%9C%A8%E5%8C%97%E4%BA%AC%E4%B8%BE%E8%A1%8C"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261211-social-1",
              "title": "中国加入世贸组织25周年",
              "desc": "来自百度热搜的热点：中国加入世贸组织25周年。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国加入世贸组织25周年",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E5%8A%A0%E5%85%A5%E4%B8%96%E8%B4%B8%E7%BB%84%E7%BB%8725%E5%91%A8%E5%B9%B4&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国加入世贸组织25周年",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E5%8A%A0%E5%85%A5%E4%B8%96%E8%B4%B8%E7%BB%84%E7%BB%8725%E5%91%A8%E5%B9%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国加入世贸组织25周年",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E5%8A%A0%E5%85%A5%E4%B8%96%E8%B4%B8%E7%BB%84%E7%BB%8725%E5%91%A8%E5%B9%B4"
                }
              ]
            },
            {
              "id": "20261211-social-2",
              "title": "离职时手机突然被公司远程“格式化”",
              "desc": "来自百度热搜的热点：离职时手机突然被公司远程“格式化”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "离职时手机突然被公司远程“格式化”",
                  "url": "https://m.baidu.com/s?word=%E7%A6%BB%E8%81%8C%E6%97%B6%E6%89%8B%E6%9C%BA%E7%AA%81%E7%84%B6%E8%A2%AB%E5%85%AC%E5%8F%B8%E8%BF%9C%E7%A8%8B%E2%80%9C%E6%A0%BC%E5%BC%8F%E5%8C%96%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：离职时手机突然被公司远程“格式化”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A6%BB%E8%81%8C%E6%97%B6%E6%89%8B%E6%9C%BA%E7%AA%81%E7%84%B6%E8%A2%AB%E5%85%AC%E5%8F%B8%E8%BF%9C%E7%A8%8B%E2%80%9C%E6%A0%BC%E5%BC%8F%E5%8C%96%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：离职时手机突然被公司远程“格式化”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A6%BB%E8%81%8C%E6%97%B6%E6%89%8B%E6%9C%BA%E7%AA%81%E7%84%B6%E8%A2%AB%E5%85%AC%E5%8F%B8%E8%BF%9C%E7%A8%8B%E2%80%9C%E6%A0%BC%E5%BC%8F%E5%8C%96%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261211-social-3",
              "title": "海军陆战队为什么要戴面罩墨镜",
              "desc": "来自百度热搜的热点：海军陆战队为什么要戴面罩墨镜。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "海军陆战队为什么要戴面罩墨镜",
                  "url": "https://m.baidu.com/s?word=%E6%B5%B7%E5%86%9B%E9%99%86%E6%88%98%E9%98%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A6%81%E6%88%B4%E9%9D%A2%E7%BD%A9%E5%A2%A8%E9%95%9C&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：海军陆战队为什么要戴面罩墨镜",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B5%B7%E5%86%9B%E9%99%86%E6%88%98%E9%98%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A6%81%E6%88%B4%E9%9D%A2%E7%BD%A9%E5%A2%A8%E9%95%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：海军陆战队为什么要戴面罩墨镜",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B5%B7%E5%86%9B%E9%99%86%E6%88%98%E9%98%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A6%81%E6%88%B4%E9%9D%A2%E7%BD%A9%E5%A2%A8%E9%95%9C"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261211-meme-1",
              "title": "如何评价高市早苗被《福布斯》评为「全球最具影响力女性」榜首，却被日媒和日本网友群嘲？",
              "desc": "https://baijiahao.baidu.com/s?id=1884165877000151034&wfr=spider&for=pc&searchword=%E9%AB%98%E5%B8%82%E6%97%A9%E8%8B%97%E。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何评价高市早苗被《福布斯》评为「全球最具影响力女性」榜首，却被日媒和日本网友群",
                  "url": "https://www.zhihu.com/question/2114360448929764400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何评价高市早苗被《福布斯》评为「全球最",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E8%AF%84%E4%BB%B7%E9%AB%98%E5%B8%82%E6%97%A9%E8%8B%97%E8%A2%AB%E3%80%8A%E7%A6%8F%E5%B8%83%E6%96%AF%E3%80%8B%E8%AF%84%E4%B8%BA%E3%80%8C%E5%85%A8%E7%90%83%E6%9C%80%E5%85%B7%E5%BD%B1%E5%93%8D%E5%8A%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何评价高市早苗被《福布斯》评为「全球最",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E8%AF%84%E4%BB%B7%E9%AB%98%E5%B8%82%E6%97%A9%E8%8B%97%E8%A2%AB%E3%80%8A%E7%A6%8F%E5%B8%83%E6%96%AF%E3%80%8B%E8%AF%84%E4%B8%BA%E3%80%8C%E5%85%A8%E7%90%83%E6%9C%80%E5%85%B7%E5%BD%B1%E5%93%8D%E5%8A%9B"
                }
              ]
            },
            {
              "id": "20261211-meme-2",
              "title": "中央定调2027年经济 大量钱流向这里",
              "desc": "来自百度热搜的热点：中央定调2027年经济 大量钱流向这里。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中央定调2027年经济 大量钱流向这里",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E+%E5%A4%A7%E9%87%8F%E9%92%B1%E6%B5%81%E5%90%91%E8%BF%99%E9%87%8C&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中央定调2027年经济 大量钱流向这里",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E%20%E5%A4%A7%E9%87%8F%E9%92%B1%E6%B5%81%E5%90%91%E8%BF%99%E9%87%8C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中央定调2027年经济 大量钱流向这里",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E%20%E5%A4%A7%E9%87%8F%E9%92%B1%E6%B5%81%E5%90%91%E8%BF%99%E9%87%8C"
                }
              ]
            },
            {
              "id": "20261211-meme-3",
              "title": "中央经济工作会议在北京举行，部署2027年经济工作，有哪些重要信息值得关注？",
              "desc": "中央经济工作会议12月9日至10日在北京举行。中共中央总书记、国家主席、中央军委主席习近平出席会议并发表重要讲话。中共中央政治局常委李强、赵乐际、王沪宁、蔡奇、丁薛祥、李希出席会议。 习近平在重要讲话中总结2026年经济工作，分析当前经济形。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中央经济工作会议在北京举行，部署2027年经济工作，有哪些重要信息值得关注？",
                  "url": "https://www.zhihu.com/question/2114424308470641700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中央经济工作会议在北京举行，部署2027",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%A4%AE%E7%BB%8F%E6%B5%8E%E5%B7%A5%E4%BD%9C%E4%BC%9A%E8%AE%AE%E5%9C%A8%E5%8C%97%E4%BA%AC%E4%B8%BE%E8%A1%8C%20%E9%83%A8%E7%BD%B22027%E5%B9%B4%E7%BB%8F%E6%B5%8E%E5%B7%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中央经济工作会议在北京举行，部署2027",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%A4%AE%E7%BB%8F%E6%B5%8E%E5%B7%A5%E4%BD%9C%E4%BC%9A%E8%AE%AE%E5%9C%A8%E5%8C%97%E4%BA%AC%E4%B8%BE%E8%A1%8C%20%E9%83%A8%E7%BD%B22027%E5%B9%B4%E7%BB%8F%E6%B5%8E%E5%B7%A5"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261211-edu-1",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261211-edu-2",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261211-edu-3",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261211-house-1",
              "title": "人定湖西里：半地下 5.95 万/㎡，便宜都是有理由的",
              "desc": "63.68㎡ 两居成交 378.8 万、单价 5.95 万，是当周全片区最低——因为它是 -1 层。德胜 10 月 34 套成交里顶层 9 套、一层 2 套、半地下 1 套，接近三分之一是「折价房」。",
              "take": "顶层一层不是禁区，但必须想清楚为什么买它、将来卖给谁。",
              "tags": [
                "楼层折价"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：人定湖西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%BA%E5%AE%9A%E6%B9%96%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261211-house-2",
              "title": "议价攻略：在德胜从 -7% 开始谈",
              "desc": "10 月德胜 108 套成交里 99% 低于挂牌价，平均折价 7.2%、中位数 6.4%，平均每套让出约 67 万；高总价盘（阳光丽景均折 10.8%）让利空间更大。另有成交附带「免费住一年」等条件，租金也是钱。",
              "take": "挂牌价只是起点不是答案；谈价同时把「免费住」这类隐性让利也算进去。",
              "tags": [
                "议价策略"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261211-house-3",
              "title": "学位占用：成交记录里「三年级」「六年级」是什么意思",
              "desc": "德胜成交明细中每套都标注「X 年级」，指原业主孩子的学位占用状态——西城小学六年一学位、初中三年一学位。占用中的房子，你家孩子上学时学位可能已被锁，买前必须与业主书面确认并到社区核实。",
              "take": "这是学区房交易里最大的暗雷，宁可多花一周核实，也别赌口头承诺。",
              "tags": [
                "学位占用",
                "避坑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：学区房 学位占用 核实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A6%E5%8C%BA%E6%88%BF%20%E5%AD%A6%E4%BD%8D%E5%8D%A0%E7%94%A8%20%E6%A0%B8%E5%AE%9E"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-10",
      "weekday": "周四",
      "issue": 26,
      "updatedAt": "2026-12-10 01:33",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261210-ai-1",
              "title": "不再只靠英伟达？5 家顶尖 AI 巨头携手博通秘密研发定制芯片",
              "desc": "IT之家 12 月 10 日消息，在最新财报电话会议上，博通（Broadcom）披露称正与 5 家前沿大模型开发商合作， 共同制定自研 XPU 芯片的发展路线图，相关产品计划于 2029 年及以后陆续部署，从而帮助其进一步降低对英伟达芯片的。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "不再只靠英伟达？5 家顶尖 AI 巨头携手博通秘密研发定制芯片",
                  "url": "https://www.ithome.com/1/039/586.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：不再只靠英伟达？5 家顶尖 AI 巨头携",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%8D%E5%86%8D%E5%8F%AA%E9%9D%A0%E8%8B%B1%E4%BC%9F%E8%BE%BE%205%20%E5%AE%B6%E9%A1%B6%E5%B0%96%20AI%20%E5%B7%A8%E5%A4%B4%E6%90%BA%E6%89%8B%E5%8D%9A%E9%80%9A%E7%A7%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：不再只靠英伟达？5 家顶尖 AI 巨头携",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%8D%E5%86%8D%E5%8F%AA%E9%9D%A0%E8%8B%B1%E4%BC%9F%E8%BE%BE%205%20%E5%AE%B6%E9%A1%B6%E5%B0%96%20AI%20%E5%B7%A8%E5%A4%B4%E6%90%BA%E6%89%8B%E5%8D%9A%E9%80%9A%E7%A7%98"
                }
              ]
            },
            {
              "id": "20261210-ai-2",
              "title": "外媒热议：只用 500 小时打赢 5000 小时 ，具身圈年度黄金曲线诞生了",
              "desc": "一具身头部公司基模重磅交卷 作者丨 齐铖湧 编辑丨岑 峰 雷峰网 今天凌晨，多家海外机器人与科技媒体几乎同时关注了具身领域的一项新进展：Spirit AI 发布的新一代具身基础模型 Spirit v1.8。 然而，熟悉具身行业的小伙伴一眼就。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "外媒热议：只用 500 小时打赢 5000 小时 ，具身圈年度黄金曲线诞生了",
                  "url": "https://www.leiphone.com/category/ai/c5OBZlDjY5XJg3GL.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：外媒热议：只用 500 小时打赢 500",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%96%E5%AA%92%E7%83%AD%E8%AE%AE%EF%BC%9A%E5%8F%AA%E7%94%A8%20500%20%E5%B0%8F%E6%97%B6%E6%89%93%E8%B5%A2%205000%20%E5%B0%8F%E6%97%B6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：外媒热议：只用 500 小时打赢 500",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%96%E5%AA%92%E7%83%AD%E8%AE%AE%EF%BC%9A%E5%8F%AA%E7%94%A8%20500%20%E5%B0%8F%E6%97%B6%E6%89%93%E8%B5%A2%205000%20%E5%B0%8F%E6%97%B6"
                }
              ]
            },
            {
              "id": "20261210-ai-3",
              "title": "浙大校友三年2夺NeurIPS最佳论文！英伟达开源模型加冕",
              "desc": "来自量子位的热点：浙大校友三年2夺NeurIPS最佳论文！英伟达开源模型加冕。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "浙大校友三年2夺NeurIPS最佳论文！英伟达开源模型加冕",
                  "url": "https://www.qbitai.com/2026/12/516163.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：浙大校友三年2夺NeurIPS最佳论文！",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B5%99%E5%A4%A7%E6%A0%A1%E5%8F%8B%E4%B8%89%E5%B9%B42%E5%A4%BANeurIPS%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%BC%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：浙大校友三年2夺NeurIPS最佳论文！",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B5%99%E5%A4%A7%E6%A0%A1%E5%8F%8B%E4%B8%89%E5%B9%B42%E5%A4%BANeurIPS%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%BC%80"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261210-social-1",
              "title": "刘和平：中国已拿回钓鱼岛实际控制权",
              "desc": "来自百度热搜的热点：刘和平：中国已拿回钓鱼岛实际控制权。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "刘和平：中国已拿回钓鱼岛实际控制权",
                  "url": "https://m.baidu.com/s?word=%E5%88%98%E5%92%8C%E5%B9%B3%EF%BC%9A%E4%B8%AD%E5%9B%BD%E5%B7%B2%E6%8B%BF%E5%9B%9E%E9%92%93%E9%B1%BC%E5%B2%9B%E5%AE%9E%E9%99%85%E6%8E%A7%E5%88%B6%E6%9D%83&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刘和平：中国已拿回钓鱼岛实际控制权",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%98%E5%92%8C%E5%B9%B3%EF%BC%9A%E4%B8%AD%E5%9B%BD%E5%B7%B2%E6%8B%BF%E5%9B%9E%E9%92%93%E9%B1%BC%E5%B2%9B%E5%AE%9E%E9%99%85%E6%8E%A7%E5%88%B6%E6%9D%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刘和平：中国已拿回钓鱼岛实际控制权",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%98%E5%92%8C%E5%B9%B3%EF%BC%9A%E4%B8%AD%E5%9B%BD%E5%B7%B2%E6%8B%BF%E5%9B%9E%E9%92%93%E9%B1%BC%E5%B2%9B%E5%AE%9E%E9%99%85%E6%8E%A7%E5%88%B6%E6%9D%83"
                }
              ]
            },
            {
              "id": "20261210-social-2",
              "title": "“青春小店”如何激发城市活力",
              "desc": "来自百度热搜的热点：“青春小店”如何激发城市活力。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“青春小店”如何激发城市活力",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E9%9D%92%E6%98%A5%E5%B0%8F%E5%BA%97%E2%80%9D%E5%A6%82%E4%BD%95%E6%BF%80%E5%8F%91%E5%9F%8E%E5%B8%82%E6%B4%BB%E5%8A%9B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“青春小店”如何激发城市活力",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E9%9D%92%E6%98%A5%E5%B0%8F%E5%BA%97%E2%80%9D%E5%A6%82%E4%BD%95%E6%BF%80%E5%8F%91%E5%9F%8E%E5%B8%82%E6%B4%BB%E5%8A%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“青春小店”如何激发城市活力",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E9%9D%92%E6%98%A5%E5%B0%8F%E5%BA%97%E2%80%9D%E5%A6%82%E4%BD%95%E6%BF%80%E5%8F%91%E5%9F%8E%E5%B8%82%E6%B4%BB%E5%8A%9B"
                }
              ]
            },
            {
              "id": "20261210-social-3",
              "title": "漠河-40℃ 原来这就是冻冒烟了",
              "desc": "来自百度热搜的热点：漠河-40℃ 原来这就是冻冒烟了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "漠河-40℃ 原来这就是冻冒烟了",
                  "url": "https://m.baidu.com/s?word=%E6%BC%A0%E6%B2%B3-40%E2%84%83+%E5%8E%9F%E6%9D%A5%E8%BF%99%E5%B0%B1%E6%98%AF%E5%86%BB%E5%86%92%E7%83%9F%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：漠河-40℃ 原来这就是冻冒烟了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%BC%A0%E6%B2%B3-40%E2%84%83%20%E5%8E%9F%E6%9D%A5%E8%BF%99%E5%B0%B1%E6%98%AF%E5%86%BB%E5%86%92%E7%83%9F%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：漠河-40℃ 原来这就是冻冒烟了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%BC%A0%E6%B2%B3-40%E2%84%83%20%E5%8E%9F%E6%9D%A5%E8%BF%99%E5%B0%B1%E6%98%AF%E5%86%BB%E5%86%92%E7%83%9F%E4%BA%86"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261210-meme-1",
              "title": "全球爆单！又一中国“神器”暖出圈",
              "desc": "来自百度热搜的热点：全球爆单！又一中国“神器”暖出圈。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "全球爆单！又一中国“神器”暖出圈",
                  "url": "https://m.baidu.com/s?word=%E5%85%A8%E7%90%83%E7%88%86%E5%8D%95%EF%BC%81%E5%8F%88%E4%B8%80%E4%B8%AD%E5%9B%BD%E2%80%9C%E7%A5%9E%E5%99%A8%E2%80%9D%E6%9A%96%E5%87%BA%E5%9C%88&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：全球爆单！又一中国“神器”暖出圈",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%A8%E7%90%83%E7%88%86%E5%8D%95%20%E5%8F%88%E4%B8%80%E4%B8%AD%E5%9B%BD%E2%80%9C%E7%A5%9E%E5%99%A8%E2%80%9D%E6%9A%96%E5%87%BA%E5%9C%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：全球爆单！又一中国“神器”暖出圈",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%A8%E7%90%83%E7%88%86%E5%8D%95%20%E5%8F%88%E4%B8%80%E4%B8%AD%E5%9B%BD%E2%80%9C%E7%A5%9E%E5%99%A8%E2%80%9D%E6%9A%96%E5%87%BA%E5%9C%88"
                }
              ]
            },
            {
              "id": "20261210-meme-2",
              "title": "河南滑县学生多盛一碗饭被指重大违纪，教育局通报系教师表述不当，涉事教师已调离，如何看待此次处",
              "desc": "情况通报 近日，网络平台出现滑县第四高级中学教师进修学校校区学生食堂就餐被批评的相关报道，引发社会广泛关注。县教育局迅速成立调查组，进驻学校开展全面核查。现将有关情况通报如下： 经查，该校食堂日常管理规定学生应有序文明取餐，领饭时每人每次先。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "河南滑县学生多盛一碗饭被指重大违纪，教育局通报系教师表述不当，涉事教师已调离，如",
                  "url": "https://www.zhihu.com/question/2113782904920740000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：河南滑县学生多盛一碗饭被指重大违纪，教育",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B2%B3%E5%8D%97%E6%BB%91%E5%8E%BF%E5%AD%A6%E7%94%9F%E5%A4%9A%E7%9B%9B%E4%B8%80%E7%A2%97%E9%A5%AD%E8%A2%AB%E6%8C%87%E9%87%8D%E5%A4%A7%E8%BF%9D%E7%BA%AA%20%E6%95%99%E8%82%B2%E5%B1%80%E9%80%9A%E6%8A%A5%E7%B3%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：河南滑县学生多盛一碗饭被指重大违纪，教育",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B2%B3%E5%8D%97%E6%BB%91%E5%8E%BF%E5%AD%A6%E7%94%9F%E5%A4%9A%E7%9B%9B%E4%B8%80%E7%A2%97%E9%A5%AD%E8%A2%AB%E6%8C%87%E9%87%8D%E5%A4%A7%E8%BF%9D%E7%BA%AA%20%E6%95%99%E8%82%B2%E5%B1%80%E9%80%9A%E6%8A%A5%E7%B3%BB"
                }
              ]
            },
            {
              "id": "20261210-meme-3",
              "title": "美联储宣布加息25个基点",
              "desc": "来自百度热搜的热点：美联储宣布加息25个基点。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "美联储宣布加息25个基点",
                  "url": "https://m.baidu.com/s?word=%E7%BE%8E%E8%81%94%E5%82%A8%E5%AE%A3%E5%B8%83%E5%8A%A0%E6%81%AF25%E4%B8%AA%E5%9F%BA%E7%82%B9&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：美联储宣布加息25个基点",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E8%81%94%E5%82%A8%E5%AE%A3%E5%B8%83%E5%8A%A0%E6%81%AF25%E4%B8%AA%E5%9F%BA%E7%82%B9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：美联储宣布加息25个基点",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8E%E8%81%94%E5%82%A8%E5%AE%A3%E5%B8%83%E5%8A%A0%E6%81%AF25%E4%B8%AA%E5%9F%BA%E7%82%B9"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261210-edu-1",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261210-edu-2",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261210-edu-3",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261210-house-1",
              "title": "黄寺大街 24 号院：挂实价的房子谈不动，也最抢手",
              "desc": "60㎡ 挂 539 万成交 528 万，议价仅 2%。10 月成交 4 套。这印证了当前买家的心态：不怕贵，怕不明码标价——虚高挂盘的房子要多挂两三个月再降价，实价房反而成交最快。",
              "take": "反过来用它：挂盘价接近实价的房源，遇到合适的就该果断。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：黄寺大街24号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%BB%84%E5%AF%BA%E5%A4%A7%E8%A1%9724%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261210-house-2",
              "title": "六铺炕一区 / 二区：西师附小划片，「上车票」逻辑的极致",
              "desc": "26.4㎡ 一居成交 425 万、单价 16.1 万/㎡，是当月单价最高——它的逻辑不是每平米值多少，而是 425 万是当周最便宜的上车票。西师附小划片房源本来就少，超小户型是稀有物种。",
              "take": "单价的房价≠房价的贵贱，小户型市场自成一套定价体系。",
              "tags": [
                "西师附小",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：六铺炕二区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%85%AD%E9%93%BA%E7%82%95%E4%BA%8C%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261210-house-3",
              "title": "税费速查：满五唯一、满二、不满二差多少钱",
              "desc": "德胜成交以满五唯一为主（免增值税与个税）；满二免增值税但有个税（或按原值差额）；不满二增值税+个税都要交，成本可差几十万。央产房还需办上市手续，二类经适房补交土地出让金。",
              "take": "同样总价的两套房，税费差出来的钱够装一整个房子，签前先算税。",
              "tags": [
                "税费"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京 二手房 满五唯一 税费",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%20%E4%BA%8C%E6%89%8B%E6%88%BF%20%E6%BB%A1%E4%BA%94%E5%94%AF%E4%B8%80%20%E7%A8%8E%E8%B4%B9"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-09",
      "weekday": "周三",
      "issue": 25,
      "updatedAt": "2026-12-09 01:16",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261209-ai-1",
              "title": "在个人终端上思考与行动｜MiniCPM5-15B-A2.5B 原生端侧智能体基座发布并开源",
              "desc": "在真实世界的工作流中，无论是构建一个代码工程，还是推进一项多阶段研究，模型面对的都不是单步的问答，而是环环相扣的决策链条。没有强大的推理作为支撑，长程规划极易在连续的交互中偏离轨道；而缺乏对真实工具环境的广泛经验，精妙的推演也只能停留在纸面。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "在个人终端上思考与行动｜MiniCPM5-15B-A2.5B 原生端侧智能体基座",
                  "url": "https://www.leiphone.com/category/industrynews/k5KO6rkPvXUdDznE.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：在个人终端上思考与行动｜MiniCPM5",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9C%A8%E4%B8%AA%E4%BA%BA%E7%BB%88%E7%AB%AF%E4%B8%8A%E6%80%9D%E8%80%83%E4%B8%8E%E8%A1%8C%E5%8A%A8%EF%BD%9CMiniCPM5-15B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：在个人终端上思考与行动｜MiniCPM5",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9C%A8%E4%B8%AA%E4%BA%BA%E7%BB%88%E7%AB%AF%E4%B8%8A%E6%80%9D%E8%80%83%E4%B8%8E%E8%A1%8C%E5%8A%A8%EF%BD%9CMiniCPM5-15B"
                }
              ]
            },
            {
              "id": "20261209-ai-2",
              "title": "Meta 发布 Muse Ember 1.1 模型：处理商业任务能力提升，成本降低 30%",
              "desc": "IT之家 12 月 9 日消息，Meta 表示，其最小人工智能模型的新版本 Muse Ember 在处理基础商业任务方面表现更佳。 当地时间周二 Meta 推出了 Muse Ember 1.1，这是一款专为日常任务设计的 AI 模型，应用场。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "Meta 发布 Muse Ember 1.1 模型：处理商业任务能力提升，成本降",
                  "url": "https://www.ithome.com/1/038/977.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：Meta 发布 Muse Ember 1",
                  "url": "https://www.zhihu.com/search?type=content&q=Meta%20%E5%8F%91%E5%B8%83%20Muse%20Ember%201.1%20%E6%A8%A1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：Meta 发布 Muse Ember 1",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=Meta%20%E5%8F%91%E5%B8%83%20Muse%20Ember%201.1%20%E6%A8%A1"
                }
              ]
            },
            {
              "id": "20261209-ai-3",
              "title": "OmAI正式发布面向物理AI的VLX-Decide决策模型，构建完整端侧通用大脑底座",
              "desc": "来自量子位的热点：OmAI正式发布面向物理AI的VLX-Decide决策模型，构建完整端侧通用大脑底座。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "OmAI正式发布面向物理AI的VLX-Decide决策模型，构建完整端侧通用大脑",
                  "url": "https://www.qbitai.com/2026/12/515914.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OmAI正式发布面向物理AI的VLX-D",
                  "url": "https://www.zhihu.com/search?type=content&q=OmAI%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83%E9%9D%A2%E5%90%91%E7%89%A9%E7%90%86AI%E7%9A%84VLX-Decid"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OmAI正式发布面向物理AI的VLX-D",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OmAI%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83%E9%9D%A2%E5%90%91%E7%89%A9%E7%90%86AI%E7%9A%84VLX-Decid"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261209-social-1",
              "title": "机票跌成“地板价”",
              "desc": "来自百度热搜的热点：机票跌成“地板价”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "机票跌成“地板价”",
                  "url": "https://m.baidu.com/s?word=%E6%9C%BA%E7%A5%A8%E8%B7%8C%E6%88%90%E2%80%9C%E5%9C%B0%E6%9D%BF%E4%BB%B7%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：机票跌成“地板价”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9C%BA%E7%A5%A8%E8%B7%8C%E6%88%90%E2%80%9C%E5%9C%B0%E6%9D%BF%E4%BB%B7%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：机票跌成“地板价”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9C%BA%E7%A5%A8%E8%B7%8C%E6%88%90%E2%80%9C%E5%9C%B0%E6%9D%BF%E4%BB%B7%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261209-social-2",
              "title": "6组数据 看懂2026中国经济新态势",
              "desc": "来自百度热搜的热点：6组数据 看懂2026中国经济新态势。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "6组数据 看懂2026中国经济新态势",
                  "url": "https://m.baidu.com/s?word=6%E7%BB%84%E6%95%B0%E6%8D%AE+%E7%9C%8B%E6%87%822026%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E6%96%B0%E6%80%81%E5%8A%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：6组数据 看懂2026中国经济新态势",
                  "url": "https://www.zhihu.com/search?type=content&q=6%E7%BB%84%E6%95%B0%E6%8D%AE%20%E7%9C%8B%E6%87%822026%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E6%96%B0%E6%80%81%E5%8A%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：6组数据 看懂2026中国经济新态势",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=6%E7%BB%84%E6%95%B0%E6%8D%AE%20%E7%9C%8B%E6%87%822026%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E6%96%B0%E6%80%81%E5%8A%BF"
                }
              ]
            },
            {
              "id": "20261209-social-3",
              "title": "阿富汗和巴基斯坦相互空袭",
              "desc": "来自百度热搜的热点：阿富汗和巴基斯坦相互空袭。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "阿富汗和巴基斯坦相互空袭",
                  "url": "https://m.baidu.com/s?word=%E9%98%BF%E5%AF%8C%E6%B1%97%E5%92%8C%E5%B7%B4%E5%9F%BA%E6%96%AF%E5%9D%A6%E7%9B%B8%E4%BA%92%E7%A9%BA%E8%A2%AD&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：阿富汗和巴基斯坦相互空袭",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%98%BF%E5%AF%8C%E6%B1%97%E5%92%8C%E5%B7%B4%E5%9F%BA%E6%96%AF%E5%9D%A6%E7%9B%B8%E4%BA%92%E7%A9%BA%E8%A2%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：阿富汗和巴基斯坦相互空袭",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%98%BF%E5%AF%8C%E6%B1%97%E5%92%8C%E5%B7%B4%E5%9F%BA%E6%96%AF%E5%9D%A6%E7%9B%B8%E4%BA%92%E7%A9%BA%E8%A2%AD"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261209-meme-1",
              "title": "国外网友送修华硕游戏本后 4TBSSD 被调包为 1TB，这类维修纠纷该如何举证维权？",
              "desc": "IT之家 12 月 6 日消息，据外媒 Tom’s Hardware 报道，一名 Reddit 用户 Zeddexs 近日发帖称，他于 11 月 11 日将自己的 2025 款华硕 ROG Zephyrus G16 游戏本送往百思买（Bes。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国外网友送修华硕游戏本后 4TBSSD 被调包为 1TB，这类维修纠纷该如何举证",
                  "url": "https://www.zhihu.com/question/2112820221274748200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国外网友送修华硕游戏本后 4TBSSD ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E5%A4%96%E7%BD%91%E5%8F%8B%E9%80%81%E4%BF%AE%E5%8D%8E%E7%A1%95%E6%B8%B8%E6%88%8F%E6%9C%AC%E5%90%8E%204TBSSD%20%E8%A2%AB%E8%B0%83%E5%8C%85%E4%B8%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国外网友送修华硕游戏本后 4TBSSD ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E5%A4%96%E7%BD%91%E5%8F%8B%E9%80%81%E4%BF%AE%E5%8D%8E%E7%A1%95%E6%B8%B8%E6%88%8F%E6%9C%AC%E5%90%8E%204TBSSD%20%E8%A2%AB%E8%B0%83%E5%8C%85%E4%B8%BA"
                }
              ]
            },
            {
              "id": "20261209-meme-2",
              "title": "中国厨师遇害后纽约再现袭击华人事件，在美华人应该如何保护自己免受不法侵害？",
              "desc": "据人民日报海客新闻，据当地媒体7日报道，在华裔厨师遇袭去世后，纽约再次发生针对华裔群体的暴力袭击事件。纽约下东区一名华裔美甲店店主Qin Loiang（英文名Angel）在自家店内遭到一名24岁黑人女性暴力袭击。 据报道，袭击者进店后大喊针。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国厨师遇害后纽约再现袭击华人事件，在美华人应该如何保护自己免受不法侵害？",
                  "url": "https://www.zhihu.com/question/2113633130120795000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国厨师遇害后纽约再现袭击华人事件，在美",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E5%8E%A8%E5%B8%88%E9%81%87%E5%AE%B3%E5%90%8E%E7%BA%BD%E7%BA%A6%E5%86%8D%E7%8E%B0%E8%A2%AD%E5%87%BB%E5%8D%8E%E4%BA%BA%E4%BA%8B%E4%BB%B6%20%E5%9C%A8%E7%BE%8E%E5%8D%8E%E4%BA%BA%E5%BA%94%E8%AF%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国厨师遇害后纽约再现袭击华人事件，在美",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E5%8E%A8%E5%B8%88%E9%81%87%E5%AE%B3%E5%90%8E%E7%BA%BD%E7%BA%A6%E5%86%8D%E7%8E%B0%E8%A2%AD%E5%87%BB%E5%8D%8E%E4%BA%BA%E4%BA%8B%E4%BB%B6%20%E5%9C%A8%E7%BE%8E%E5%8D%8E%E4%BA%BA%E5%BA%94%E8%AF%A5"
                }
              ]
            },
            {
              "id": "20261209-meme-3",
              "title": "人民日报就梁杰财遇袭身亡发文",
              "desc": "来自百度热搜的热点：人民日报就梁杰财遇袭身亡发文。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "人民日报就梁杰财遇袭身亡发文",
                  "url": "https://m.baidu.com/s?word=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E5%B0%B1%E6%A2%81%E6%9D%B0%E8%B4%A2%E9%81%87%E8%A2%AD%E8%BA%AB%E4%BA%A1%E5%8F%91%E6%96%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：人民日报就梁杰财遇袭身亡发文",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E5%B0%B1%E6%A2%81%E6%9D%B0%E8%B4%A2%E9%81%87%E8%A2%AD%E8%BA%AB%E4%BA%A1%E5%8F%91%E6%96%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：人民日报就梁杰财遇袭身亡发文",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E5%B0%B1%E6%A2%81%E6%9D%B0%E8%B4%A2%E9%81%87%E8%A2%AD%E8%BA%AB%E4%BA%A1%E5%8F%91%E6%96%87"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261209-edu-1",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261209-edu-2",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261209-edu-3",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261209-house-1",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261209-house-2",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261209-house-3",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-08",
      "weekday": "周二",
      "issue": 24,
      "updatedAt": "2026-12-08 01:08",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261208-ai-1",
              "title": "斩获全球顶会最佳论文：英伟达携 150+ 项 AI 成果惊艳亮相，医疗、气候、机器人全面开花",
              "desc": "IT之家 12 月 8 日消息，当地时间 12 月 7~12 日在澳大利亚悉尼举办的 NeurIPS 2026 活动中，英伟达（NVIDIA）集中发布多项开放模型与研究工具，覆盖智能体、机器人、自动驾驶和气候模拟等领域，从而帮助研究人员更快。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "斩获全球顶会最佳论文：英伟达携 150+ 项 AI 成果惊艳亮相，医疗、气候、机",
                  "url": "https://www.ithome.com/1/038/313.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：斩获全球顶会最佳论文：英伟达携 150+",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%A9%E8%8E%B7%E5%85%A8%E7%90%83%E9%A1%B6%E4%BC%9A%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%90%BA%20150%2B%20%E9%A1%B9%20A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：斩获全球顶会最佳论文：英伟达携 150+",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%A9%E8%8E%B7%E5%85%A8%E7%90%83%E9%A1%B6%E4%BC%9A%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%90%BA%20150%2B%20%E9%A1%B9%20A"
                }
              ]
            },
            {
              "id": "20261208-ai-2",
              "title": "伯克利 ICSI Pamela Wisniewski ：用 AI 防「青少年诱拐」，需注意哪",
              "desc": "有时候，大模型比现实中的网络罪犯更懂心理操控。 作者丨 徐晓飞 编辑丨 张 驰 第九届 GAIR 大会即将召开，AIR 十年之约，集结 AI 与机器人顶尖学者、产业领军者，共探世界模型、具身智能、空间智能前沿方向。添加微信 zhangxia。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "伯克利 ICSI Pamela Wisniewski ：用 AI 防「青少年诱拐",
                  "url": "https://www.leiphone.com/category/industrynews/aeE7uQxAxoSzTI5w.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：伯克利 ICSI Pamela Wisn",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BC%AF%E5%85%8B%E5%88%A9%20ICSI%20Pamela%20Wisniews"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：伯克利 ICSI Pamela Wisn",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BC%AF%E5%85%8B%E5%88%A9%20ICSI%20Pamela%20Wisniews"
                }
              ]
            },
            {
              "id": "20261208-ai-3",
              "title": "百万美金“掀翻”大模型牌桌！这家AI初创让搞模型不再是大厂专利",
              "desc": "来自量子位的热点：百万美金“掀翻”大模型牌桌！这家AI初创让搞模型不再是大厂专利。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "百万美金“掀翻”大模型牌桌！这家AI初创让搞模型不再是大厂专利",
                  "url": "https://www.qbitai.com/2026/12/515669.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：百万美金“掀翻”大模型牌桌！这家AI初创",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%99%BE%E4%B8%87%E7%BE%8E%E9%87%91%E2%80%9C%E6%8E%80%E7%BF%BB%E2%80%9D%E5%A4%A7%E6%A8%A1%E5%9E%8B%E7%89%8C%E6%A1%8C%20%E8%BF%99%E5%AE%B6AI%E5%88%9D%E5%88%9B%E8%AE%A9%E6%90%9E%E6%A8%A1%E5%9E%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：百万美金“掀翻”大模型牌桌！这家AI初创",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%99%BE%E4%B8%87%E7%BE%8E%E9%87%91%E2%80%9C%E6%8E%80%E7%BF%BB%E2%80%9D%E5%A4%A7%E6%A8%A1%E5%9E%8B%E7%89%8C%E6%A1%8C%20%E8%BF%99%E5%AE%B6AI%E5%88%9D%E5%88%9B%E8%AE%A9%E6%90%9E%E6%A8%A1%E5%9E%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261208-social-1",
              "title": "多地迎“雪假” 学生怎么过",
              "desc": "来自百度热搜的热点：多地迎“雪假” 学生怎么过。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "多地迎“雪假” 学生怎么过",
                  "url": "https://m.baidu.com/s?word=%E5%A4%9A%E5%9C%B0%E8%BF%8E%E2%80%9C%E9%9B%AA%E5%81%87%E2%80%9D+%E5%AD%A6%E7%94%9F%E6%80%8E%E4%B9%88%E8%BF%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：多地迎“雪假” 学生怎么过",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%9A%E5%9C%B0%E8%BF%8E%E2%80%9C%E9%9B%AA%E5%81%87%E2%80%9D%20%E5%AD%A6%E7%94%9F%E6%80%8E%E4%B9%88%E8%BF%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：多地迎“雪假” 学生怎么过",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%9A%E5%9C%B0%E8%BF%8E%E2%80%9C%E9%9B%AA%E5%81%87%E2%80%9D%20%E5%AD%A6%E7%94%9F%E6%80%8E%E4%B9%88%E8%BF%87"
                }
              ]
            },
            {
              "id": "20261208-social-2",
              "title": "近3000亿元“红包”落地近半",
              "desc": "来自百度热搜的热点：近3000亿元“红包”落地近半。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "近3000亿元“红包”落地近半",
                  "url": "https://m.baidu.com/s?word=%E8%BF%913000%E4%BA%BF%E5%85%83%E2%80%9C%E7%BA%A2%E5%8C%85%E2%80%9D%E8%90%BD%E5%9C%B0%E8%BF%91%E5%8D%8A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：近3000亿元“红包”落地近半",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%913000%E4%BA%BF%E5%85%83%E2%80%9C%E7%BA%A2%E5%8C%85%E2%80%9D%E8%90%BD%E5%9C%B0%E8%BF%91%E5%8D%8A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：近3000亿元“红包”落地近半",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%913000%E4%BA%BF%E5%85%83%E2%80%9C%E7%BA%A2%E5%8C%85%E2%80%9D%E8%90%BD%E5%9C%B0%E8%BF%91%E5%8D%8A"
                }
              ]
            },
            {
              "id": "20261208-social-3",
              "title": "3.8万余份孕妇血样被非法走私出境",
              "desc": "来自百度热搜的热点：3.8万余份孕妇血样被非法走私出境。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "3.8万余份孕妇血样被非法走私出境",
                  "url": "https://m.baidu.com/s?word=3.8%E4%B8%87%E4%BD%99%E4%BB%BD%E5%AD%95%E5%A6%87%E8%A1%80%E6%A0%B7%E8%A2%AB%E9%9D%9E%E6%B3%95%E8%B5%B0%E7%A7%81%E5%87%BA%E5%A2%83&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：3.8万余份孕妇血样被非法走私出境",
                  "url": "https://www.zhihu.com/search?type=content&q=3.8%E4%B8%87%E4%BD%99%E4%BB%BD%E5%AD%95%E5%A6%87%E8%A1%80%E6%A0%B7%E8%A2%AB%E9%9D%9E%E6%B3%95%E8%B5%B0%E7%A7%81%E5%87%BA%E5%A2%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：3.8万余份孕妇血样被非法走私出境",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=3.8%E4%B8%87%E4%BD%99%E4%BB%BD%E5%AD%95%E5%A6%87%E8%A1%80%E6%A0%B7%E8%A2%AB%E9%9D%9E%E6%B3%95%E8%B5%B0%E7%A7%81%E5%87%BA%E5%A2%83"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261208-meme-1",
              "title": "独居老人收到上百个到付包裹，被骗4万多，顺丰明知商家「坑老」仍承接业务，暴露了哪些问题？该如",
              "desc": "3.33元。这是广东一位85岁老人银行卡里剩下的全部。半年时间，独居广东一乡村的他，收到107个顺丰货到付款快递，累计支付4万多元，多为羊奶粉、三七粉等保健品和食品。 商家多通过电话推销接触老人，全程不告知公司真实信息，而快递单上的地址又不。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "独居老人收到上百个到付包裹，被骗4万多，顺丰明知商家「坑老」仍承接业务，暴露了哪",
                  "url": "https://www.zhihu.com/question/2113276539303487500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：独居老人收到上百个到付包裹，被骗4万多，",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8B%AC%E5%B1%85%E8%80%81%E4%BA%BA%E6%94%B6%E5%88%B0%E4%B8%8A%E7%99%BE%E4%B8%AA%E5%88%B0%E4%BB%98%E5%8C%85%E8%A3%B9%20%E8%A2%AB%E9%AA%974%E4%B8%87%E5%A4%9A%20%E9%A1%BA%E4%B8%B0%E6%98%8E%E7%9F%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：独居老人收到上百个到付包裹，被骗4万多，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8B%AC%E5%B1%85%E8%80%81%E4%BA%BA%E6%94%B6%E5%88%B0%E4%B8%8A%E7%99%BE%E4%B8%AA%E5%88%B0%E4%BB%98%E5%8C%85%E8%A3%B9%20%E8%A2%AB%E9%AA%974%E4%B8%87%E5%A4%9A%20%E9%A1%BA%E4%B8%B0%E6%98%8E%E7%9F%A5"
                }
              ]
            },
            {
              "id": "20261208-meme-2",
              "title": "中央定调2027年经济 释放重要信号",
              "desc": "来自百度热搜的热点：中央定调2027年经济 释放重要信号。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中央定调2027年经济 释放重要信号",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E+%E9%87%8A%E6%94%BE%E9%87%8D%E8%A6%81%E4%BF%A1%E5%8F%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中央定调2027年经济 释放重要信号",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E%20%E9%87%8A%E6%94%BE%E9%87%8D%E8%A6%81%E4%BF%A1%E5%8F%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中央定调2027年经济 释放重要信号",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%A4%AE%E5%AE%9A%E8%B0%832027%E5%B9%B4%E7%BB%8F%E6%B5%8E%20%E9%87%8A%E6%94%BE%E9%87%8D%E8%A6%81%E4%BF%A1%E5%8F%B7"
                }
              ]
            },
            {
              "id": "20261208-meme-3",
              "title": "司机高速路上开智驾睡觉冲进施工区",
              "desc": "来自百度热搜的热点：司机高速路上开智驾睡觉冲进施工区。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "司机高速路上开智驾睡觉冲进施工区",
                  "url": "https://m.baidu.com/s?word=%E5%8F%B8%E6%9C%BA%E9%AB%98%E9%80%9F%E8%B7%AF%E4%B8%8A%E5%BC%80%E6%99%BA%E9%A9%BE%E7%9D%A1%E8%A7%89%E5%86%B2%E8%BF%9B%E6%96%BD%E5%B7%A5%E5%8C%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：司机高速路上开智驾睡觉冲进施工区",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8F%B8%E6%9C%BA%E9%AB%98%E9%80%9F%E8%B7%AF%E4%B8%8A%E5%BC%80%E6%99%BA%E9%A9%BE%E7%9D%A1%E8%A7%89%E5%86%B2%E8%BF%9B%E6%96%BD%E5%B7%A5%E5%8C%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：司机高速路上开智驾睡觉冲进施工区",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8F%B8%E6%9C%BA%E9%AB%98%E9%80%9F%E8%B7%AF%E4%B8%8A%E5%BC%80%E6%99%BA%E9%A9%BE%E7%9D%A1%E8%A7%89%E5%86%B2%E8%BF%9B%E6%96%BD%E5%B7%A5%E5%8C%BA"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261208-edu-1",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            },
            {
              "id": "20261208-edu-2",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            },
            {
              "id": "20261208-edu-3",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261208-house-1",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261208-house-2",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261208-house-3",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-07",
      "weekday": "周一",
      "issue": 23,
      "updatedAt": "2026-12-07 01:05",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261207-ai-1",
              "title": "华为计算：中电信发布基于昇腾超节点训练千亿参数 MoE 大模型 Xing4.1-Previe",
              "desc": "IT之家 12 月 7 日消息， 中国电信 12 月 4 日正式发布星辰大模型系列新成员 Xing4.1-Preview ，此前该模型已在各大平台开源。华为计算官方宣布， 千亿参数 MoE 大模型 Xing4.1-Preview 基于昇腾超。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "华为计算：中电信发布基于昇腾超节点训练千亿参数 MoE 大模型 Xing4.1-",
                  "url": "https://www.ithome.com/1/037/804.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：华为计算：中电信发布基于昇腾超节点训练千",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%8E%E4%B8%BA%E8%AE%A1%E7%AE%97%EF%BC%9A%E4%B8%AD%E7%94%B5%E4%BF%A1%E5%8F%91%E5%B8%83%E5%9F%BA%E4%BA%8E%E6%98%87%E8%85%BE%E8%B6%85%E8%8A%82%E7%82%B9%E8%AE%AD%E7%BB%83%E5%8D%83%E4%BA%BF%E5%8F%82%E6%95%B0%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：华为计算：中电信发布基于昇腾超节点训练千",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%8E%E4%B8%BA%E8%AE%A1%E7%AE%97%EF%BC%9A%E4%B8%AD%E7%94%B5%E4%BF%A1%E5%8F%91%E5%B8%83%E5%9F%BA%E4%BA%8E%E6%98%87%E8%85%BE%E8%B6%85%E8%8A%82%E7%82%B9%E8%AE%AD%E7%BB%83%E5%8D%83%E4%BA%BF%E5%8F%82%E6%95%B0%20"
                }
              ]
            },
            {
              "id": "20261207-ai-2",
              "title": "巴菲特千亿美元遗产交给子女管理！73岁女儿：不知道怎么分，不确定生前能否分完；DeepSee",
              "desc": "要闻提示 1.巴菲特千亿美元遗产交给子女管理！73岁女儿：不知道怎么分，不确定生前能否分完 2.DeepSeek发布AI系统性风险管理政策 3.微信正式适配iPhone Duo！苹果折叠屏公摊大黑边消失 4.MiniMax、月之暗面开始招聘。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "巴菲特千亿美元遗产交给子女管理！73岁女儿：不知道怎么分，不确定生前能否分完；D",
                  "url": "https://www.leiphone.com/category/zaobao/Z8Rail9XTv1SvjOA.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：巴菲特千亿美元遗产交给子女管理！73岁女",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8D%83%E4%BA%BF%E7%BE%8E%E5%85%83%E9%81%97%E4%BA%A7%E4%BA%A4%E7%BB%99%E5%AD%90%E5%A5%B3%E7%AE%A1%E7%90%86%2073%E5%B2%81%E5%A5%B3%E5%84%BF%EF%BC%9A%E4%B8%8D%E7%9F%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：巴菲特千亿美元遗产交给子女管理！73岁女",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8D%83%E4%BA%BF%E7%BE%8E%E5%85%83%E9%81%97%E4%BA%A7%E4%BA%A4%E7%BB%99%E5%AD%90%E5%A5%B3%E7%AE%A1%E7%90%86%2073%E5%B2%81%E5%A5%B3%E5%84%BF%EF%BC%9A%E4%B8%8D%E7%9F%A5"
                }
              ]
            },
            {
              "id": "20261207-ai-3",
              "title": "MSRA全新开源Agent框架，一个bash跑赢御三家官方Harness",
              "desc": "来自量子位的热点：MSRA全新开源Agent框架，一个bash跑赢御三家官方Harness。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "MSRA全新开源Agent框架，一个bash跑赢御三家官方Harness",
                  "url": "https://www.qbitai.com/2026/12/515599.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：MSRA全新开源Agent框架，一个ba",
                  "url": "https://www.zhihu.com/search?type=content&q=MSRA%E5%85%A8%E6%96%B0%E5%BC%80%E6%BA%90Agent%E6%A1%86%E6%9E%B6%20%E4%B8%80%E4%B8%AAbash%E8%B7%91%E8%B5%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：MSRA全新开源Agent框架，一个ba",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=MSRA%E5%85%A8%E6%96%B0%E5%BC%80%E6%BA%90Agent%E6%A1%86%E6%9E%B6%20%E4%B8%80%E4%B8%AAbash%E8%B7%91%E8%B5%A2"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261207-social-1",
              "title": "唐国强时隔32年再演诸葛亮",
              "desc": "来自百度热搜的热点：唐国强时隔32年再演诸葛亮。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "唐国强时隔32年再演诸葛亮",
                  "url": "https://m.baidu.com/s?word=%E5%94%90%E5%9B%BD%E5%BC%BA%E6%97%B6%E9%9A%9432%E5%B9%B4%E5%86%8D%E6%BC%94%E8%AF%B8%E8%91%9B%E4%BA%AE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：唐国强时隔32年再演诸葛亮",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%94%90%E5%9B%BD%E5%BC%BA%E6%97%B6%E9%9A%9432%E5%B9%B4%E5%86%8D%E6%BC%94%E8%AF%B8%E8%91%9B%E4%BA%AE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：唐国强时隔32年再演诸葛亮",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%94%90%E5%9B%BD%E5%BC%BA%E6%97%B6%E9%9A%9432%E5%B9%B4%E5%86%8D%E6%BC%94%E8%AF%B8%E8%91%9B%E4%BA%AE"
                }
              ]
            },
            {
              "id": "20261207-social-2",
              "title": "蓝天上的答卷",
              "desc": "来自百度热搜的热点：蓝天上的答卷。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "蓝天上的答卷",
                  "url": "https://m.baidu.com/s?word=%E8%93%9D%E5%A4%A9%E4%B8%8A%E7%9A%84%E7%AD%94%E5%8D%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：蓝天上的答卷",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%93%9D%E5%A4%A9%E4%B8%8A%E7%9A%84%E7%AD%94%E5%8D%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：蓝天上的答卷",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%93%9D%E5%A4%A9%E4%B8%8A%E7%9A%84%E7%AD%94%E5%8D%B7"
                }
              ]
            },
            {
              "id": "20261207-social-3",
              "title": "被查的孟庆丰已卸任6年多",
              "desc": "来自百度热搜的热点：被查的孟庆丰已卸任6年多。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "被查的孟庆丰已卸任6年多",
                  "url": "https://m.baidu.com/s?word=%E8%A2%AB%E6%9F%A5%E7%9A%84%E5%AD%9F%E5%BA%86%E4%B8%B0%E5%B7%B2%E5%8D%B8%E4%BB%BB6%E5%B9%B4%E5%A4%9A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：被查的孟庆丰已卸任6年多",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A2%AB%E6%9F%A5%E7%9A%84%E5%AD%9F%E5%BA%86%E4%B8%B0%E5%B7%B2%E5%8D%B8%E4%BB%BB6%E5%B9%B4%E5%A4%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：被查的孟庆丰已卸任6年多",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%A2%AB%E6%9F%A5%E7%9A%84%E5%AD%9F%E5%BA%86%E4%B8%B0%E5%B7%B2%E5%8D%B8%E4%BB%BB6%E5%B9%B4%E5%A4%9A"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261207-meme-1",
              "title": "网友拆快递手脚脸被玻璃纤维扎伤，商家赔600元，合理吗？暴露了背后哪些问题？被玻璃纤维扎伤后",
              "desc": "[5 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友拆快递手脚脸被玻璃纤维扎伤，商家赔600元，合理吗？暴露了背后哪些问题？被玻",
                  "url": "https://www.zhihu.com/question/2111855711206630100"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友拆快递手脚脸被玻璃纤维扎伤，商家赔6",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E6%8B%86%E5%BF%AB%E9%80%92%E6%89%8B%E8%84%9A%E8%84%B8%E8%A2%AB%E7%8E%BB%E7%92%83%E7%BA%A4%E7%BB%B4%E6%89%8E%E4%BC%A4%20%E5%95%86%E5%AE%B6%E8%B5%94600%E5%85%83%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友拆快递手脚脸被玻璃纤维扎伤，商家赔6",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E6%8B%86%E5%BF%AB%E9%80%92%E6%89%8B%E8%84%9A%E8%84%B8%E8%A2%AB%E7%8E%BB%E7%92%83%E7%BA%A4%E7%BB%B4%E6%89%8E%E4%BC%A4%20%E5%95%86%E5%AE%B6%E8%B5%94600%E5%85%83%20"
                }
              ]
            },
            {
              "id": "20261207-meme-2",
              "title": "深圳出生27天女婴肠梗阻夭折，候诊时两次求插队未果，婴儿肠梗阻病情发展有多快？这起悲剧留下哪",
              "desc": "据羊城晚报近日报道，今年3月21日早晨六点多，深圳出生仅27天的双胞胎女婴萍萍(化名)被发现脸色不对，家人询问月嫂，对方称“可能是黄疸太高了”。早晨七八点到附近社区医院，医生见其腹部青筋暴起，怀疑败血症，要求立即转院。 家属9点28分携患儿。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "深圳出生27天女婴肠梗阻夭折，候诊时两次求插队未果，婴儿肠梗阻病情发展有多快？这",
                  "url": "https://www.zhihu.com/question/2112960442519773400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：深圳出生27天女婴肠梗阻夭折，候诊时两次",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B7%B1%E5%9C%B3%E5%87%BA%E7%94%9F27%E5%A4%A9%E5%A5%B3%E5%A9%B4%E8%82%A0%E6%A2%97%E9%98%BB%E5%A4%AD%E6%8A%98%20%E5%80%99%E8%AF%8A%E6%97%B6%E4%B8%A4%E6%AC%A1%E6%B1%82%E6%8F%92%E9%98%9F%E6%9C%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：深圳出生27天女婴肠梗阻夭折，候诊时两次",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B7%B1%E5%9C%B3%E5%87%BA%E7%94%9F27%E5%A4%A9%E5%A5%B3%E5%A9%B4%E8%82%A0%E6%A2%97%E9%98%BB%E5%A4%AD%E6%8A%98%20%E5%80%99%E8%AF%8A%E6%97%B6%E4%B8%A4%E6%AC%A1%E6%B1%82%E6%8F%92%E9%98%9F%E6%9C%AA"
                }
              ]
            },
            {
              "id": "20261207-meme-3",
              "title": "花：我想开了 专家：你不想",
              "desc": "来自百度热搜的热点：花：我想开了 专家：你不想。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "花：我想开了 专家：你不想",
                  "url": "https://m.baidu.com/s?word=%E8%8A%B1%EF%BC%9A%E6%88%91%E6%83%B3%E5%BC%80%E4%BA%86+%E4%B8%93%E5%AE%B6%EF%BC%9A%E4%BD%A0%E4%B8%8D%E6%83%B3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：花：我想开了 专家：你不想",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%8A%B1%EF%BC%9A%E6%88%91%E6%83%B3%E5%BC%80%E4%BA%86%20%E4%B8%93%E5%AE%B6%EF%BC%9A%E4%BD%A0%E4%B8%8D%E6%83%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：花：我想开了 专家：你不想",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%8A%B1%EF%BC%9A%E6%88%91%E6%83%B3%E5%BC%80%E4%BA%86%20%E4%B8%93%E5%AE%B6%EF%BC%9A%E4%BD%A0%E4%B8%8D%E6%83%B3"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261207-edu-1",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261207-edu-2",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261207-edu-3",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261207-house-1",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261207-house-2",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            },
            {
              "id": "20261207-house-3",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-06",
      "weekday": "周日",
      "issue": 22,
      "updatedAt": "2026-12-06 01:02",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261206-ai-1",
              "title": "首位破解苹果 iPhone 的传奇黑客乔治 · 霍兹自认编程能力不如 AI：190 天前还曾",
              "desc": "IT之家 12 月 5 日消息，以破解初代 iPhone 闻名的传奇黑客乔治 · 霍兹（George Hotz，网名 geohot）公开承认，人工智能在多个编程领域已经超过自己。 当地时间 11 月 30 日，他在个人博客发表了题为《AI 。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "首位破解苹果 iPhone 的传奇黑客乔治 · 霍兹自认编程能力不如 AI：19",
                  "url": "https://www.ithome.com/1/037/528.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：首位破解苹果 iPhone 的传奇黑客乔",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A6%96%E4%BD%8D%E7%A0%B4%E8%A7%A3%E8%8B%B9%E6%9E%9C%20iPhone%20%E7%9A%84%E4%BC%A0%E5%A5%87%E9%BB%91%E5%AE%A2%E4%B9%94%E6%B2%BB%20%C2%B7%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：首位破解苹果 iPhone 的传奇黑客乔",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A6%96%E4%BD%8D%E7%A0%B4%E8%A7%A3%E8%8B%B9%E6%9E%9C%20iPhone%20%E7%9A%84%E4%BC%A0%E5%A5%87%E9%BB%91%E5%AE%A2%E4%B9%94%E6%B2%BB%20%C2%B7%20"
                }
              ]
            },
            {
              "id": "20261206-ai-2",
              "title": "大湾区最大 AI 顶会十年回顾：大模型高歌猛进，机器人久久为功丨GAIR 2026",
              "desc": "2016 年的夏天，三百多人挤在一个会议厅里听 AI 方向的学者讲话。那一年，AlphaGo 刚刚击败李世石，整个行业都沉浸在“奇点要来了”的气氛里。 中国工程院院士、鹏城实验室主任高文站上台，提醒在座各位，学术界和产业界之间，沟通平台太少。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "大湾区最大 AI 顶会十年回顾：大模型高歌猛进，机器人久久为功丨GAIR 202",
                  "url": "https://www.leiphone.com/category/ai/IOrGSTvT3wAgCOgL.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大湾区最大 AI 顶会十年回顾：大模型高",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E6%B9%BE%E5%8C%BA%E6%9C%80%E5%A4%A7%20AI%20%E9%A1%B6%E4%BC%9A%E5%8D%81%E5%B9%B4%E5%9B%9E%E9%A1%BE%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大湾区最大 AI 顶会十年回顾：大模型高",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E6%B9%BE%E5%8C%BA%E6%9C%80%E5%A4%A7%20AI%20%E9%A1%B6%E4%BC%9A%E5%8D%81%E5%B9%B4%E5%9B%9E%E9%A1%BE%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%20"
                }
              ]
            },
            {
              "id": "20261206-ai-3",
              "title": "Claude预训练loss曲线公开！烧掉的算力远低预期",
              "desc": "来自量子位的热点：Claude预训练loss曲线公开！烧掉的算力远低预期。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "Claude预训练loss曲线公开！烧掉的算力远低预期",
                  "url": "https://www.qbitai.com/2026/12/515539.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：Claude预训练loss曲线公开！烧掉",
                  "url": "https://www.zhihu.com/search?type=content&q=Claude%E9%A2%84%E8%AE%AD%E7%BB%83loss%E6%9B%B2%E7%BA%BF%E5%85%AC%E5%BC%80%20%E7%83%A7%E6%8E%89%E7%9A%84%E7%AE%97%E5%8A%9B%E8%BF%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：Claude预训练loss曲线公开！烧掉",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=Claude%E9%A2%84%E8%AE%AD%E7%BB%83loss%E6%9B%B2%E7%BA%BF%E5%85%AC%E5%BC%80%20%E7%83%A7%E6%8E%89%E7%9A%84%E7%AE%97%E5%8A%9B%E8%BF%9C"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261206-social-1",
              "title": "1年吃掉1套房的药现在每月只要100多",
              "desc": "来自百度热搜的热点：1年吃掉1套房的药现在每月只要100多。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "1年吃掉1套房的药现在每月只要100多",
                  "url": "https://m.baidu.com/s?word=1%E5%B9%B4%E5%90%83%E6%8E%891%E5%A5%97%E6%88%BF%E7%9A%84%E8%8D%AF%E7%8E%B0%E5%9C%A8%E6%AF%8F%E6%9C%88%E5%8F%AA%E8%A6%81100%E5%A4%9A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：1年吃掉1套房的药现在每月只要100多",
                  "url": "https://www.zhihu.com/search?type=content&q=1%E5%B9%B4%E5%90%83%E6%8E%891%E5%A5%97%E6%88%BF%E7%9A%84%E8%8D%AF%E7%8E%B0%E5%9C%A8%E6%AF%8F%E6%9C%88%E5%8F%AA%E8%A6%81100%E5%A4%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：1年吃掉1套房的药现在每月只要100多",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=1%E5%B9%B4%E5%90%83%E6%8E%891%E5%A5%97%E6%88%BF%E7%9A%84%E8%8D%AF%E7%8E%B0%E5%9C%A8%E6%AF%8F%E6%9C%88%E5%8F%AA%E8%A6%81100%E5%A4%9A"
                }
              ]
            },
            {
              "id": "20261206-social-2",
              "title": "吴宜泽首登斯诺克世界第一",
              "desc": "来自百度热搜的热点：吴宜泽首登斯诺克世界第一。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "吴宜泽首登斯诺克世界第一",
                  "url": "https://m.baidu.com/s?word=%E5%90%B4%E5%AE%9C%E6%B3%BD%E9%A6%96%E7%99%BB%E6%96%AF%E8%AF%BA%E5%85%8B%E4%B8%96%E7%95%8C%E7%AC%AC%E4%B8%80&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：吴宜泽首登斯诺克世界第一",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%90%B4%E5%AE%9C%E6%B3%BD%E9%A6%96%E7%99%BB%E6%96%AF%E8%AF%BA%E5%85%8B%E4%B8%96%E7%95%8C%E7%AC%AC%E4%B8%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：吴宜泽首登斯诺克世界第一",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%90%B4%E5%AE%9C%E6%B3%BD%E9%A6%96%E7%99%BB%E6%96%AF%E8%AF%BA%E5%85%8B%E4%B8%96%E7%95%8C%E7%AC%AC%E4%B8%80"
                }
              ]
            },
            {
              "id": "20261206-social-3",
              "title": "世界最快高铁列车完成设计定型",
              "desc": "来自百度热搜的热点：世界最快高铁列车完成设计定型。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "世界最快高铁列车完成设计定型",
                  "url": "https://m.baidu.com/s?word=%E4%B8%96%E7%95%8C%E6%9C%80%E5%BF%AB%E9%AB%98%E9%93%81%E5%88%97%E8%BD%A6%E5%AE%8C%E6%88%90%E8%AE%BE%E8%AE%A1%E5%AE%9A%E5%9E%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：世界最快高铁列车完成设计定型",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%96%E7%95%8C%E6%9C%80%E5%BF%AB%E9%AB%98%E9%93%81%E5%88%97%E8%BD%A6%E5%AE%8C%E6%88%90%E8%AE%BE%E8%AE%A1%E5%AE%9A%E5%9E%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：世界最快高铁列车完成设计定型",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%96%E7%95%8C%E6%9C%80%E5%BF%AB%E9%AB%98%E9%93%81%E5%88%97%E8%BD%A6%E5%AE%8C%E6%88%90%E8%AE%BE%E8%AE%A1%E5%AE%9A%E5%9E%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261206-meme-1",
              "title": "“婆婆妈妈公司”火了",
              "desc": "来自百度热搜的热点：“婆婆妈妈公司”火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“婆婆妈妈公司”火了",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E5%A9%86%E5%A9%86%E5%A6%88%E5%A6%88%E5%85%AC%E5%8F%B8%E2%80%9D%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“婆婆妈妈公司”火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E5%A9%86%E5%A9%86%E5%A6%88%E5%A6%88%E5%85%AC%E5%8F%B8%E2%80%9D%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“婆婆妈妈公司”火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E5%A9%86%E5%A9%86%E5%A6%88%E5%A6%88%E5%85%AC%E5%8F%B8%E2%80%9D%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261206-meme-2",
              "title": "网友主动退还公司错发工资，后被以绩效不达标为由辞退，当事人怀疑辞退和还工资有关，真的有关吗？",
              "desc": "[3 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友主动退还公司错发工资，后被以绩效不达标为由辞退，当事人怀疑辞退和还工资有关，",
                  "url": "https://www.zhihu.com/question/2111837763486218200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友主动退还公司错发工资，后被以绩效不达",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E4%B8%BB%E5%8A%A8%E9%80%80%E8%BF%98%E5%85%AC%E5%8F%B8%E9%94%99%E5%8F%91%E5%B7%A5%E8%B5%84%20%E5%90%8E%E8%A2%AB%E4%BB%A5%E7%BB%A9%E6%95%88%E4%B8%8D%E8%BE%BE%E6%A0%87%E4%B8%BA%E7%94%B1%E8%BE%9E"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友主动退还公司错发工资，后被以绩效不达",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E4%B8%BB%E5%8A%A8%E9%80%80%E8%BF%98%E5%85%AC%E5%8F%B8%E9%94%99%E5%8F%91%E5%B7%A5%E8%B5%84%20%E5%90%8E%E8%A2%AB%E4%BB%A5%E7%BB%A9%E6%95%88%E4%B8%8D%E8%BE%BE%E6%A0%87%E4%B8%BA%E7%94%B1%E8%BE%9E"
                }
              ]
            },
            {
              "id": "20261206-meme-3",
              "title": "从党性入手 抓住作风问题本质",
              "desc": "来自百度热搜的热点：从党性入手 抓住作风问题本质。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从党性入手 抓住作风问题本质",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8E%E5%85%9A%E6%80%A7%E5%85%A5%E6%89%8B+%E6%8A%93%E4%BD%8F%E4%BD%9C%E9%A3%8E%E9%97%AE%E9%A2%98%E6%9C%AC%E8%B4%A8&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从党性入手 抓住作风问题本质",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8E%E5%85%9A%E6%80%A7%E5%85%A5%E6%89%8B%20%E6%8A%93%E4%BD%8F%E4%BD%9C%E9%A3%8E%E9%97%AE%E9%A2%98%E6%9C%AC%E8%B4%A8"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从党性入手 抓住作风问题本质",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8E%E5%85%9A%E6%80%A7%E5%85%A5%E6%89%8B%20%E6%8A%93%E4%BD%8F%E4%BD%9C%E9%A3%8E%E9%97%AE%E9%A2%98%E6%9C%AC%E8%B4%A8"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261206-edu-1",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261206-edu-2",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261206-edu-3",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261206-house-1",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261206-house-2",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261206-house-3",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-05",
      "weekday": "周六",
      "issue": 21,
      "updatedAt": "2026-12-05 01:19",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261205-ai-1",
              "title": "谷歌更新 Gemini Interactions API：会话中动态更新指令，兼顾提示缓存有",
              "desc": "IT之家 12 月 4 日消息，谷歌宣布已在 Gemini Interactions API 中推出会话中途修改系统指令和工具列表的功能，目前暂处于预览阶段。 开发者可以在智能体运行过程中的任意一轮添加新的系统指令，或动态调整模型可调用的工。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "谷歌更新 Gemini Interactions API：会话中动态更新指令，兼",
                  "url": "https://www.ithome.com/1/037/286.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：谷歌更新 Gemini Interact",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B0%B7%E6%AD%8C%E6%9B%B4%E6%96%B0%20Gemini%20Interactions"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：谷歌更新 Gemini Interact",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B0%B7%E6%AD%8C%E6%9B%B4%E6%96%B0%20Gemini%20Interactions"
                }
              ]
            },
            {
              "id": "20261205-ai-2",
              "title": "MiniMax M4模型上架百度词元所",
              "desc": "12月4日，MiniMax新模型M4已正式上线百度词元所模型市场。据了解，百度词元所已与MiniMax开展深度合作，开发者在词元所上接入原厂供应资源，享受可信、可靠的模型服务。 据MiniMax官方介绍，M4是一个拥有 2.74 万亿参数、。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "MiniMax M4模型上架百度词元所",
                  "url": "https://www.leiphone.com/category/industrynews/dptdLMaMcUDv90dX.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：MiniMax M4模型上架百度词元所",
                  "url": "https://www.zhihu.com/search?type=content&q=MiniMax%20M4%E6%A8%A1%E5%9E%8B%E4%B8%8A%E6%9E%B6%E7%99%BE%E5%BA%A6%E8%AF%8D%E5%85%83%E6%89%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：MiniMax M4模型上架百度词元所",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=MiniMax%20M4%E6%A8%A1%E5%9E%8B%E4%B8%8A%E6%9E%B6%E7%99%BE%E5%BA%A6%E8%AF%8D%E5%85%83%E6%89%80"
                }
              ]
            },
            {
              "id": "20261205-ai-3",
              "title": "登顶Robocurve具身模型实测榜，来自破壳机器人的Poke-Aurora",
              "desc": "来自量子位的热点：登顶Robocurve具身模型实测榜，来自破壳机器人的Poke-Aurora。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "登顶Robocurve具身模型实测榜，来自破壳机器人的Poke-Aurora",
                  "url": "https://www.qbitai.com/2026/12/514914.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：登顶Robocurve具身模型实测榜，来",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%99%BB%E9%A1%B6Robocurve%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%E5%AE%9E%E6%B5%8B%E6%A6%9C%20%E6%9D%A5%E8%87%AA%E7%A0%B4%E5%A3%B3%E6%9C%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：登顶Robocurve具身模型实测榜，来",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%99%BB%E9%A1%B6Robocurve%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%E5%AE%9E%E6%B5%8B%E6%A6%9C%20%E6%9D%A5%E8%87%AA%E7%A0%B4%E5%A3%B3%E6%9C%BA"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261205-social-1",
              "title": "山不再高 路不再长",
              "desc": "来自百度热搜的热点：山不再高 路不再长。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "山不再高 路不再长",
                  "url": "https://m.baidu.com/s?word=%E5%B1%B1%E4%B8%8D%E5%86%8D%E9%AB%98+%E8%B7%AF%E4%B8%8D%E5%86%8D%E9%95%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：山不再高 路不再长",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B1%B1%E4%B8%8D%E5%86%8D%E9%AB%98%20%E8%B7%AF%E4%B8%8D%E5%86%8D%E9%95%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：山不再高 路不再长",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B1%B1%E4%B8%8D%E5%86%8D%E9%AB%98%20%E8%B7%AF%E4%B8%8D%E5%86%8D%E9%95%BF"
                }
              ]
            },
            {
              "id": "20261205-social-2",
              "title": "海军三型主战舰艇抵达珠海",
              "desc": "来自百度热搜的热点：海军三型主战舰艇抵达珠海。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "海军三型主战舰艇抵达珠海",
                  "url": "https://m.baidu.com/s?word=%E6%B5%B7%E5%86%9B%E4%B8%89%E5%9E%8B%E4%B8%BB%E6%88%98%E8%88%B0%E8%89%87%E6%8A%B5%E8%BE%BE%E7%8F%A0%E6%B5%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：海军三型主战舰艇抵达珠海",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B5%B7%E5%86%9B%E4%B8%89%E5%9E%8B%E4%B8%BB%E6%88%98%E8%88%B0%E8%89%87%E6%8A%B5%E8%BE%BE%E7%8F%A0%E6%B5%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：海军三型主战舰艇抵达珠海",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B5%B7%E5%86%9B%E4%B8%89%E5%9E%8B%E4%B8%BB%E6%88%98%E8%88%B0%E8%89%87%E6%8A%B5%E8%BE%BE%E7%8F%A0%E6%B5%B7"
                }
              ]
            },
            {
              "id": "20261205-social-3",
              "title": "小林制药毒保健品已致数百人死亡",
              "desc": "来自百度热搜的热点：小林制药毒保健品已致数百人死亡。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "小林制药毒保健品已致数百人死亡",
                  "url": "https://m.baidu.com/s?word=%E5%B0%8F%E6%9E%97%E5%88%B6%E8%8D%AF%E6%AF%92%E4%BF%9D%E5%81%A5%E5%93%81%E5%B7%B2%E8%87%B4%E6%95%B0%E7%99%BE%E4%BA%BA%E6%AD%BB%E4%BA%A1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：小林制药毒保健品已致数百人死亡",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B0%8F%E6%9E%97%E5%88%B6%E8%8D%AF%E6%AF%92%E4%BF%9D%E5%81%A5%E5%93%81%E5%B7%B2%E8%87%B4%E6%95%B0%E7%99%BE%E4%BA%BA%E6%AD%BB%E4%BA%A1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：小林制药毒保健品已致数百人死亡",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B0%8F%E6%9E%97%E5%88%B6%E8%8D%AF%E6%AF%92%E4%BF%9D%E5%81%A5%E5%93%81%E5%B7%B2%E8%87%B4%E6%95%B0%E7%99%BE%E4%BA%BA%E6%AD%BB%E4%BA%A1"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261205-meme-1",
              "title": "VOGUE 编辑搭优衣库被网友嘲精致土，时尚编辑为什么也会被嘲土？你觉得这样搭好看吗？",
              "desc": "[3 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "VOGUE 编辑搭优衣库被网友嘲精致土，时尚编辑为什么也会被嘲土？你觉得这样搭好",
                  "url": "https://www.zhihu.com/question/2111882333594968800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：VOGUE 编辑搭优衣库被网友嘲精致土，",
                  "url": "https://www.zhihu.com/search?type=content&q=VOGUE%20%E7%BC%96%E8%BE%91%E6%90%AD%E4%BC%98%E8%A1%A3%E5%BA%93%E8%A2%AB%E7%BD%91%E5%8F%8B%E5%98%B2%E7%B2%BE%E8%87%B4%E5%9C%9F%20%E6%97%B6%E5%B0%9A%E7%BC%96%E8%BE%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：VOGUE 编辑搭优衣库被网友嘲精致土，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=VOGUE%20%E7%BC%96%E8%BE%91%E6%90%AD%E4%BC%98%E8%A1%A3%E5%BA%93%E8%A2%AB%E7%BD%91%E5%8F%8B%E5%98%B2%E7%B2%BE%E8%87%B4%E5%9C%9F%20%E6%97%B6%E5%B0%9A%E7%BC%96%E8%BE%91"
                }
              ]
            },
            {
              "id": "20261205-meme-2",
              "title": "美议员围猎黄仁勋 网友：他们像群文盲",
              "desc": "来自百度热搜的热点：美议员围猎黄仁勋 网友：他们像群文盲。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "美议员围猎黄仁勋 网友：他们像群文盲",
                  "url": "https://m.baidu.com/s?word=%E7%BE%8E%E8%AE%AE%E5%91%98%E5%9B%B4%E7%8C%8E%E9%BB%84%E4%BB%81%E5%8B%8B+%E7%BD%91%E5%8F%8B%EF%BC%9A%E4%BB%96%E4%BB%AC%E5%83%8F%E7%BE%A4%E6%96%87%E7%9B%B2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：美议员围猎黄仁勋 网友：他们像群文盲",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E8%AE%AE%E5%91%98%E5%9B%B4%E7%8C%8E%E9%BB%84%E4%BB%81%E5%8B%8B%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E4%BB%96%E4%BB%AC%E5%83%8F%E7%BE%A4%E6%96%87%E7%9B%B2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：美议员围猎黄仁勋 网友：他们像群文盲",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8E%E8%AE%AE%E5%91%98%E5%9B%B4%E7%8C%8E%E9%BB%84%E4%BB%81%E5%8B%8B%20%E7%BD%91%E5%8F%8B%EF%BC%9A%E4%BB%96%E4%BB%AC%E5%83%8F%E7%BE%A4%E6%96%87%E7%9B%B2"
                }
              ]
            },
            {
              "id": "20261205-meme-3",
              "title": "网友发现 iOS 输入法在输入「学校」时会诡异默认联想出「贵阳市某中学」，是真的吗？这是咋回",
              "desc": "[3 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友发现 iOS 输入法在输入「学校」时会诡异默认联想出「贵阳市某中学」，是真的",
                  "url": "https://www.zhihu.com/question/2111761832654528800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友发现 iOS 输入法在输入「学校」时",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E5%8F%91%E7%8E%B0%20iOS%20%E8%BE%93%E5%85%A5%E6%B3%95%E5%9C%A8%E8%BE%93%E5%85%A5%E3%80%8C%E5%AD%A6%E6%A0%A1%E3%80%8D%E6%97%B6%E4%BC%9A%E8%AF%A1%E5%BC%82%E9%BB%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友发现 iOS 输入法在输入「学校」时",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E5%8F%91%E7%8E%B0%20iOS%20%E8%BE%93%E5%85%A5%E6%B3%95%E5%9C%A8%E8%BE%93%E5%85%A5%E3%80%8C%E5%AD%A6%E6%A0%A1%E3%80%8D%E6%97%B6%E4%BC%9A%E8%AF%A1%E5%BC%82%E9%BB%98"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261205-edu-1",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            },
            {
              "id": "20261205-edu-2",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261205-edu-3",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261205-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261205-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261205-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-04",
      "weekday": "周五",
      "issue": 20,
      "updatedAt": "2026-12-04 02:11",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261204-ai-1",
              "title": "抛弃英伟达！腾讯、阿里、字节欲将预算转向国内芯片；华为给鸿蒙6万员工加薪；曝2027年家电、",
              "desc": "要闻提示 1.跟我们接触毫无意义！马斯克：外星人不来地球，可能嫌弃人类太原始 2.抛弃英伟达！腾讯、阿里、字节欲将预算转向国内芯片，预算至少近千亿元 3.华为给鸿蒙6万员工加工资 4.曝2027年家电、数码国补将取消，淘宝、京东、拼多多等平。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "抛弃英伟达！腾讯、阿里、字节欲将预算转向国内芯片；华为给鸿蒙6万员工加薪；曝20",
                  "url": "https://www.leiphone.com/category/zaobao/H7YrHIpu2DioWTLG.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：抛弃英伟达！腾讯、阿里、字节欲将预算转向",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%8A%9B%E5%BC%83%E8%8B%B1%E4%BC%9F%E8%BE%BE%20%E8%85%BE%E8%AE%AF%E3%80%81%E9%98%BF%E9%87%8C%E3%80%81%E5%AD%97%E8%8A%82%E6%AC%B2%E5%B0%86%E9%A2%84%E7%AE%97%E8%BD%AC%E5%90%91%E5%9B%BD%E5%86%85%E8%8A%AF%E7%89%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：抛弃英伟达！腾讯、阿里、字节欲将预算转向",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%8A%9B%E5%BC%83%E8%8B%B1%E4%BC%9F%E8%BE%BE%20%E8%85%BE%E8%AE%AF%E3%80%81%E9%98%BF%E9%87%8C%E3%80%81%E5%AD%97%E8%8A%82%E6%AC%B2%E5%B0%86%E9%A2%84%E7%AE%97%E8%BD%AC%E5%90%91%E5%9B%BD%E5%86%85%E8%8A%AF%E7%89%87"
                }
              ]
            },
            {
              "id": "20261204-ai-2",
              "title": "微软苏莱曼：已发现多个 AI “对暗号”案例",
              "desc": "IT之家 12 月 4 日消息，美国当地时间 12 月 2 日在接受《Axios》采访时，微软 AI 负责人穆斯塔法 · 苏莱曼（Mustafa Suleyman）表示，已有多个案例显示， AI 系统曾以类似“摩斯密码”的方式相互传递信息。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "微软苏莱曼：已发现多个 AI “对暗号”案例",
                  "url": "https://www.ithome.com/1/036/694.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：微软苏莱曼：已发现多个 AI “对暗号”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BE%AE%E8%BD%AF%E8%8B%8F%E8%8E%B1%E6%9B%BC%EF%BC%9A%E5%B7%B2%E5%8F%91%E7%8E%B0%E5%A4%9A%E4%B8%AA%20AI%20%E2%80%9C%E5%AF%B9%E6%9A%97%E5%8F%B7%E2%80%9D%E6%A1%88%E4%BE%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：微软苏莱曼：已发现多个 AI “对暗号”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BE%AE%E8%BD%AF%E8%8B%8F%E8%8E%B1%E6%9B%BC%EF%BC%9A%E5%B7%B2%E5%8F%91%E7%8E%B0%E5%A4%9A%E4%B8%AA%20AI%20%E2%80%9C%E5%AF%B9%E6%9A%97%E5%8F%B7%E2%80%9D%E6%A1%88%E4%BE%8B"
                }
              ]
            },
            {
              "id": "20261204-ai-3",
              "title": "OmAI联汇再获资本青睐完成新一轮融资，加速领跑物理AI基础模型",
              "desc": "来自量子位的热点：OmAI联汇再获资本青睐完成新一轮融资，加速领跑物理AI基础模型。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "OmAI联汇再获资本青睐完成新一轮融资，加速领跑物理AI基础模型",
                  "url": "https://www.qbitai.com/2026/12/514400.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OmAI联汇再获资本青睐完成新一轮融资，",
                  "url": "https://www.zhihu.com/search?type=content&q=OmAI%E8%81%94%E6%B1%87%E5%86%8D%E8%8E%B7%E8%B5%84%E6%9C%AC%E9%9D%92%E7%9D%90%E5%AE%8C%E6%88%90%E6%96%B0%E4%B8%80%E8%BD%AE%E8%9E%8D%E8%B5%84%20%E5%8A%A0%E9%80%9F%E9%A2%86%E8%B7%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OmAI联汇再获资本青睐完成新一轮融资，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OmAI%E8%81%94%E6%B1%87%E5%86%8D%E8%8E%B7%E8%B5%84%E6%9C%AC%E9%9D%92%E7%9D%90%E5%AE%8C%E6%88%90%E6%96%B0%E4%B8%80%E8%BD%AE%E8%9E%8D%E8%B5%84%20%E5%8A%A0%E9%80%9F%E9%A2%86%E8%B7%91"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261204-social-1",
              "title": "“中餐”申遗成功 都经历了什么",
              "desc": "来自百度热搜的热点：“中餐”申遗成功 都经历了什么。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“中餐”申遗成功 都经历了什么",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E4%B8%AD%E9%A4%90%E2%80%9D%E7%94%B3%E9%81%97%E6%88%90%E5%8A%9F+%E9%83%BD%E7%BB%8F%E5%8E%86%E4%BA%86%E4%BB%80%E4%B9%88&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“中餐”申遗成功 都经历了什么",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E4%B8%AD%E9%A4%90%E2%80%9D%E7%94%B3%E9%81%97%E6%88%90%E5%8A%9F%20%E9%83%BD%E7%BB%8F%E5%8E%86%E4%BA%86%E4%BB%80%E4%B9%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“中餐”申遗成功 都经历了什么",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E4%B8%AD%E9%A4%90%E2%80%9D%E7%94%B3%E9%81%97%E6%88%90%E5%8A%9F%20%E9%83%BD%E7%BB%8F%E5%8E%86%E4%BA%86%E4%BB%80%E4%B9%88"
                }
              ]
            },
            {
              "id": "20261204-social-2",
              "title": "国产25年 一代神车宝来停产停售",
              "desc": "来自百度热搜的热点：国产25年 一代神车宝来停产停售。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国产25年 一代神车宝来停产停售",
                  "url": "https://m.baidu.com/s?word=%E5%9B%BD%E4%BA%A725%E5%B9%B4+%E4%B8%80%E4%BB%A3%E7%A5%9E%E8%BD%A6%E5%AE%9D%E6%9D%A5%E5%81%9C%E4%BA%A7%E5%81%9C%E5%94%AE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国产25年 一代神车宝来停产停售",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E4%BA%A725%E5%B9%B4%20%E4%B8%80%E4%BB%A3%E7%A5%9E%E8%BD%A6%E5%AE%9D%E6%9D%A5%E5%81%9C%E4%BA%A7%E5%81%9C%E5%94%AE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国产25年 一代神车宝来停产停售",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E4%BA%A725%E5%B9%B4%20%E4%B8%80%E4%BB%A3%E7%A5%9E%E8%BD%A6%E5%AE%9D%E6%9D%A5%E5%81%9C%E4%BA%A7%E5%81%9C%E5%94%AE"
                }
              ]
            },
            {
              "id": "20261204-social-3",
              "title": "《红楼梦》小戏骨们集体“暴力长开”",
              "desc": "来自百度热搜的热点：《红楼梦》小戏骨们集体“暴力长开”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "《红楼梦》小戏骨们集体“暴力长开”",
                  "url": "https://m.baidu.com/s?word=%E3%80%8A%E7%BA%A2%E6%A5%BC%E6%A2%A6%E3%80%8B%E5%B0%8F%E6%88%8F%E9%AA%A8%E4%BB%AC%E9%9B%86%E4%BD%93%E2%80%9C%E6%9A%B4%E5%8A%9B%E9%95%BF%E5%BC%80%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：《红楼梦》小戏骨们集体“暴力长开”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8A%E7%BA%A2%E6%A5%BC%E6%A2%A6%E3%80%8B%E5%B0%8F%E6%88%8F%E9%AA%A8%E4%BB%AC%E9%9B%86%E4%BD%93%E2%80%9C%E6%9A%B4%E5%8A%9B%E9%95%BF%E5%BC%80%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：《红楼梦》小戏骨们集体“暴力长开”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8A%E7%BA%A2%E6%A5%BC%E6%A2%A6%E3%80%8B%E5%B0%8F%E6%88%8F%E9%AA%A8%E4%BB%AC%E9%9B%86%E4%BD%93%E2%80%9C%E6%9A%B4%E5%8A%9B%E9%95%BF%E5%BC%80%E2%80%9D"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261204-meme-1",
              "title": "如何看待美国众议院下周预计将就永久禁止中国汽车进入美国进行投票？这对中国汽车行业会有什么影响",
              "desc": "12月3日，外交部发言人毛宁主持例行记者会。 路透社记者提问，美国众议院下周预计将就永久禁止中国汽车进入美国进行投票，你对此有何评论？ 毛宁表示，中国汽车产业的发展为全球消费者提供了高质量高性价比的产品，也为全球绿色低碳转型作出了积极贡献。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待美国众议院下周预计将就永久禁止中国汽车进入美国进行投票？这对中国汽车行业",
                  "url": "https://www.zhihu.com/question/2111844258558890800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待美国众议院下周预计将就永久禁止中",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E7%BE%8E%E5%9B%BD%E4%BC%97%E8%AE%AE%E9%99%A2%E4%B8%8B%E5%91%A8%E9%A2%84%E8%AE%A1%E5%B0%86%E5%B0%B1%E6%B0%B8%E4%B9%85%E7%A6%81%E6%AD%A2%E4%B8%AD%E5%9B%BD%E6%B1%BD%E8%BD%A6%E8%BF%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待美国众议院下周预计将就永久禁止中",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E7%BE%8E%E5%9B%BD%E4%BC%97%E8%AE%AE%E9%99%A2%E4%B8%8B%E5%91%A8%E9%A2%84%E8%AE%A1%E5%B0%86%E5%B0%B1%E6%B0%B8%E4%B9%85%E7%A6%81%E6%AD%A2%E4%B8%AD%E5%9B%BD%E6%B1%BD%E8%BD%A6%E8%BF%9B"
                }
              ]
            },
            {
              "id": "20261204-meme-2",
              "title": "硬气！DeepSeek联手华为",
              "desc": "来自百度热搜的热点：硬气！DeepSeek联手华为。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "硬气！DeepSeek联手华为",
                  "url": "https://m.baidu.com/s?word=%E7%A1%AC%E6%B0%94%EF%BC%81DeepSeek%E8%81%94%E6%89%8B%E5%8D%8E%E4%B8%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：硬气！DeepSeek联手华为",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A1%AC%E6%B0%94%20DeepSeek%E8%81%94%E6%89%8B%E5%8D%8E%E4%B8%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：硬气！DeepSeek联手华为",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A1%AC%E6%B0%94%20DeepSeek%E8%81%94%E6%89%8B%E5%8D%8E%E4%B8%BA"
                }
              ]
            },
            {
              "id": "20261204-meme-3",
              "title": "长期早睡是一种怎样的体验？",
              "desc": "即将成为大二狗一枚 不想每晚都抱着手机越刷越孤独 深知早睡早起是迈入良性循环的第一步 可就是勇气不足 希望广大网友们能给我点力量和“诱惑” 顺便挽救无数大学学子们不忘初心 不胜感激 话说这是我这个小透明第一次发表问题噻(ฅ>ω。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "长期早睡是一种怎样的体验？",
                  "url": "https://www.zhihu.com/question/32260203"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：长期早睡是一种怎样的体验？",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%95%BF%E6%9C%9F%E6%97%A9%E7%9D%A1%E6%98%AF%E4%B8%80%E7%A7%8D%E6%80%8E%E6%A0%B7%E7%9A%84%E4%BD%93%E9%AA%8C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：长期早睡是一种怎样的体验？",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%95%BF%E6%9C%9F%E6%97%A9%E7%9D%A1%E6%98%AF%E4%B8%80%E7%A7%8D%E6%80%8E%E6%A0%B7%E7%9A%84%E4%BD%93%E9%AA%8C"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261204-edu-1",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            },
            {
              "id": "20261204-edu-2",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261204-edu-3",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261204-house-1",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261204-house-2",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261204-house-3",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-03",
      "weekday": "周四",
      "issue": 19,
      "updatedAt": "2026-12-03 02:13",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261203-ai-1",
              "title": "75.7%！清华系具身大脑公司拿下 LADDER-Lite 最高公开成绩",
              "desc": "robot use agent的又一力作：千诀 PoliAct 登顶长程任务榜单，跑通具身第三条路。 作者丨 齐铖湧 编辑丨岑 峰 半个月前，美国奥斯汀的 CoRL 现场，Agentic Robotics 被单独列为一个展示单元。 同一场会。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "75.7%！清华系具身大脑公司拿下 LADDER-Lite 最高公开成绩",
                  "url": "https://www.leiphone.com/category/ai/mS9o3cNHf8D5m5Tb.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：75.7%！清华系具身大脑公司拿下 LA",
                  "url": "https://www.zhihu.com/search?type=content&q=75.7%25%20%E6%B8%85%E5%8D%8E%E7%B3%BB%E5%85%B7%E8%BA%AB%E5%A4%A7%E8%84%91%E5%85%AC%E5%8F%B8%E6%8B%BF%E4%B8%8B%20LADDER"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：75.7%！清华系具身大脑公司拿下 LA",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=75.7%25%20%E6%B8%85%E5%8D%8E%E7%B3%BB%E5%85%B7%E8%BA%AB%E5%A4%A7%E8%84%91%E5%85%AC%E5%8F%B8%E6%8B%BF%E4%B8%8B%20LADDER"
                }
              ]
            },
            {
              "id": "20261203-ai-2",
              "title": "人类出题用了 5 个月，OpenAI 前沿模型仅用 5 小时攻克英国最难网络安全测试",
              "desc": "IT之家 12 月 3 日消息，当地时间 1 日，据英国《卫报》报道，OpenAI 旗下前沿模型 GPT-6.2 Astra 攻克了英国人工智能安全研究所（AISI） 有史以来最难的一项网络安全挑战 。人类专家团队花了 5 个月设计这道难题。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "人类出题用了 5 个月，OpenAI 前沿模型仅用 5 小时攻克英国最难网络安全",
                  "url": "https://www.ithome.com/1/036/079.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：人类出题用了 5 个月，OpenAI 前",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%BA%E7%B1%BB%E5%87%BA%E9%A2%98%E7%94%A8%E4%BA%86%205%20%E4%B8%AA%E6%9C%88%20OpenAI%20%E5%89%8D%E6%B2%BF%E6%A8%A1%E5%9E%8B%E4%BB%85"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：人类出题用了 5 个月，OpenAI 前",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%BA%E7%B1%BB%E5%87%BA%E9%A2%98%E7%94%A8%E4%BA%86%205%20%E4%B8%AA%E6%9C%88%20OpenAI%20%E5%89%8D%E6%B2%BF%E6%A8%A1%E5%9E%8B%E4%BB%85"
                }
              ]
            },
            {
              "id": "20261203-ai-3",
              "title": "刚刚，「云计算一哥」首个开源大模型发布！有美版DeepSeek那味儿了",
              "desc": "来自量子位的热点：刚刚，「云计算一哥」首个开源大模型发布！有美版DeepSeek那味儿了。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "刚刚，「云计算一哥」首个开源大模型发布！有美版DeepSeek那味儿了",
                  "url": "https://www.qbitai.com/2026/12/514404.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刚刚，「云计算一哥」首个开源大模型发布！",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9A%E5%88%9A%20%E3%80%8C%E4%BA%91%E8%AE%A1%E7%AE%97%E4%B8%80%E5%93%A5%E3%80%8D%E9%A6%96%E4%B8%AA%E5%BC%80%E6%BA%90%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83%20%E6%9C%89%E7%BE%8E%E7%89%88D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刚刚，「云计算一哥」首个开源大模型发布！",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9A%E5%88%9A%20%E3%80%8C%E4%BA%91%E8%AE%A1%E7%AE%97%E4%B8%80%E5%93%A5%E3%80%8D%E9%A6%96%E4%B8%AA%E5%BC%80%E6%BA%90%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83%20%E6%9C%89%E7%BE%8E%E7%89%88D"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261203-social-1",
              "title": "全面推行中小学教师交流轮岗",
              "desc": "来自百度热搜的热点：全面推行中小学教师交流轮岗。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "全面推行中小学教师交流轮岗",
                  "url": "https://m.baidu.com/s?word=%E5%85%A8%E9%9D%A2%E6%8E%A8%E8%A1%8C%E4%B8%AD%E5%B0%8F%E5%AD%A6%E6%95%99%E5%B8%88%E4%BA%A4%E6%B5%81%E8%BD%AE%E5%B2%97&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：全面推行中小学教师交流轮岗",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%A8%E9%9D%A2%E6%8E%A8%E8%A1%8C%E4%B8%AD%E5%B0%8F%E5%AD%A6%E6%95%99%E5%B8%88%E4%BA%A4%E6%B5%81%E8%BD%AE%E5%B2%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：全面推行中小学教师交流轮岗",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%A8%E9%9D%A2%E6%8E%A8%E8%A1%8C%E4%B8%AD%E5%B0%8F%E5%AD%A6%E6%95%99%E5%B8%88%E4%BA%A4%E6%B5%81%E8%BD%AE%E5%B2%97"
                }
              ]
            },
            {
              "id": "20261203-social-2",
              "title": "这四座城承载读懂中国的时间坐标",
              "desc": "来自百度热搜的热点：这四座城承载读懂中国的时间坐标。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "这四座城承载读懂中国的时间坐标",
                  "url": "https://m.baidu.com/s?word=%E8%BF%99%E5%9B%9B%E5%BA%A7%E5%9F%8E%E6%89%BF%E8%BD%BD%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E7%9A%84%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：这四座城承载读懂中国的时间坐标",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%99%E5%9B%9B%E5%BA%A7%E5%9F%8E%E6%89%BF%E8%BD%BD%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E7%9A%84%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：这四座城承载读懂中国的时间坐标",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%99%E5%9B%9B%E5%BA%A7%E5%9F%8E%E6%89%BF%E8%BD%BD%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E7%9A%84%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87"
                }
              ]
            },
            {
              "id": "20261203-social-3",
              "title": "王兴兴：人已经打不过机器人了",
              "desc": "来自百度热搜的热点：王兴兴：人已经打不过机器人了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "王兴兴：人已经打不过机器人了",
                  "url": "https://m.baidu.com/s?word=%E7%8E%8B%E5%85%B4%E5%85%B4%EF%BC%9A%E4%BA%BA%E5%B7%B2%E7%BB%8F%E6%89%93%E4%B8%8D%E8%BF%87%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：王兴兴：人已经打不过机器人了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8E%8B%E5%85%B4%E5%85%B4%EF%BC%9A%E4%BA%BA%E5%B7%B2%E7%BB%8F%E6%89%93%E4%B8%8D%E8%BF%87%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：王兴兴：人已经打不过机器人了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8E%8B%E5%85%B4%E5%85%B4%EF%BC%9A%E4%BA%BA%E5%B7%B2%E7%BB%8F%E6%89%93%E4%B8%8D%E8%BF%87%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%BA%86"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261203-meme-1",
              "title": "中国新款飞机亮相 美媒破防",
              "desc": "来自百度热搜的热点：中国新款飞机亮相 美媒破防。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国新款飞机亮相 美媒破防",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E6%96%B0%E6%AC%BE%E9%A3%9E%E6%9C%BA%E4%BA%AE%E7%9B%B8+%E7%BE%8E%E5%AA%92%E7%A0%B4%E9%98%B2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国新款飞机亮相 美媒破防",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E6%96%B0%E6%AC%BE%E9%A3%9E%E6%9C%BA%E4%BA%AE%E7%9B%B8%20%E7%BE%8E%E5%AA%92%E7%A0%B4%E9%98%B2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国新款飞机亮相 美媒破防",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E6%96%B0%E6%AC%BE%E9%A3%9E%E6%9C%BA%E4%BA%AE%E7%9B%B8%20%E7%BE%8E%E5%AA%92%E7%A0%B4%E9%98%B2"
                }
              ]
            },
            {
              "id": "20261203-meme-2",
              "title": "读懂中国关键要读懂中国共产党",
              "desc": "来自百度热搜的热点：读懂中国关键要读懂中国共产党。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "读懂中国关键要读懂中国共产党",
                  "url": "https://m.baidu.com/s?word=%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B3%E9%94%AE%E8%A6%81%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：读懂中国关键要读懂中国共产党",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B3%E9%94%AE%E8%A6%81%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：读懂中国关键要读懂中国共产党",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B3%E9%94%AE%E8%A6%81%E8%AF%BB%E6%87%82%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A"
                }
              ]
            },
            {
              "id": "20261203-meme-3",
              "title": "颜宁团队《Nature》论文遭 PubPeer 质疑，380 个数值完全一致，有可能涉及学术",
              "desc": "2026年6月10日，深圳医学科学院与清华团队在《Nature》发表题为《Diverse binding poses of agonistic neurotoxins on human Nav1.6》的论文，通讯作者为黄健、靳雪芹与颜宁，主。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "颜宁团队《Nature》论文遭 PubPeer 质疑，380 个数值完全一致，有",
                  "url": "https://www.zhihu.com/question/2111578255526466800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：颜宁团队《Nature》论文遭 PubP",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A2%9C%E5%AE%81%E5%9B%A2%E9%98%9F%E3%80%8ANature%E3%80%8B%E8%AE%BA%E6%96%87%E9%81%AD%20PubPeer%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：颜宁团队《Nature》论文遭 PubP",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A2%9C%E5%AE%81%E5%9B%A2%E9%98%9F%E3%80%8ANature%E3%80%8B%E8%AE%BA%E6%96%87%E9%81%AD%20PubPeer%20"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261203-edu-1",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261203-edu-2",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261203-edu-3",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261203-house-1",
              "title": "人定湖西里：半地下 5.95 万/㎡，便宜都是有理由的",
              "desc": "63.68㎡ 两居成交 378.8 万、单价 5.95 万，是当周全片区最低——因为它是 -1 层。德胜 10 月 34 套成交里顶层 9 套、一层 2 套、半地下 1 套，接近三分之一是「折价房」。",
              "take": "顶层一层不是禁区，但必须想清楚为什么买它、将来卖给谁。",
              "tags": [
                "楼层折价"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：人定湖西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%BA%E5%AE%9A%E6%B9%96%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261203-house-2",
              "title": "议价攻略：在德胜从 -7% 开始谈",
              "desc": "10 月德胜 108 套成交里 99% 低于挂牌价，平均折价 7.2%、中位数 6.4%，平均每套让出约 67 万；高总价盘（阳光丽景均折 10.8%）让利空间更大。另有成交附带「免费住一年」等条件，租金也是钱。",
              "take": "挂牌价只是起点不是答案；谈价同时把「免费住」这类隐性让利也算进去。",
              "tags": [
                "议价策略"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261203-house-3",
              "title": "学位占用：成交记录里「三年级」「六年级」是什么意思",
              "desc": "德胜成交明细中每套都标注「X 年级」，指原业主孩子的学位占用状态——西城小学六年一学位、初中三年一学位。占用中的房子，你家孩子上学时学位可能已被锁，买前必须与业主书面确认并到社区核实。",
              "take": "这是学区房交易里最大的暗雷，宁可多花一周核实，也别赌口头承诺。",
              "tags": [
                "学位占用",
                "避坑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：学区房 学位占用 核实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A6%E5%8C%BA%E6%88%BF%20%E5%AD%A6%E4%BD%8D%E5%8D%A0%E7%94%A8%20%E6%A0%B8%E5%AE%9E"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-02",
      "weekday": "周三",
      "issue": 18,
      "updatedAt": "2026-12-02 01:56",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261202-ai-1",
              "title": "百度开源文心Unlimited SVG，像人一样画出原始图像，0.5B 本地一键跑",
              "desc": "12月1日，百度正式发布并开源文心 Unlimited SVG，能够以人类画师临摹作品的方式，一笔一画复刻原始图像，最终输出高度可编辑、可修改 SVG 矢量图。该模型仅约 0.5B 激活参数，可实时生成超过 10,000 个 Token 的。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "百度开源文心Unlimited SVG，像人一样画出原始图像，0.5B 本地一键",
                  "url": "https://www.leiphone.com/category/industrynews/gu8oO7GkK7kxTTHG.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：百度开源文心Unlimited SVG，",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%99%BE%E5%BA%A6%E5%BC%80%E6%BA%90%E6%96%87%E5%BF%83Unlimited%20SVG%20%E5%83%8F%E4%BA%BA%E4%B8%80%E6%A0%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：百度开源文心Unlimited SVG，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%99%BE%E5%BA%A6%E5%BC%80%E6%BA%90%E6%96%87%E5%BF%83Unlimited%20SVG%20%E5%83%8F%E4%BA%BA%E4%B8%80%E6%A0%B7"
                }
              ]
            },
            {
              "id": "20261202-ai-2",
              "title": "告别手敲代码！英伟达高管预言：开源 AI 正掀起一场软件界的“工业革命”",
              "desc": "IT之家 12 月 2 日消息，在华盛顿特区 GTC 大会期间，美国东部时间 12 月 1 日 15 点 40 分召开的《掌握你的智能：从开放模型到智能体》主题演讲中，英伟达开放模型与软件副总裁卡里 · 布里斯基（Kari Briski）围。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "告别手敲代码！英伟达高管预言：开源 AI 正掀起一场软件界的“工业革命”",
                  "url": "https://www.ithome.com/1/035/393.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：告别手敲代码！英伟达高管预言：开源 AI",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%91%8A%E5%88%AB%E6%89%8B%E6%95%B2%E4%BB%A3%E7%A0%81%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E9%AB%98%E7%AE%A1%E9%A2%84%E8%A8%80%EF%BC%9A%E5%BC%80%E6%BA%90%20AI%20%E6%AD%A3%E6%8E%80%E8%B5%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：告别手敲代码！英伟达高管预言：开源 AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%91%8A%E5%88%AB%E6%89%8B%E6%95%B2%E4%BB%A3%E7%A0%81%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E9%AB%98%E7%AE%A1%E9%A2%84%E8%A8%80%EF%BC%9A%E5%BC%80%E6%BA%90%20AI%20%E6%AD%A3%E6%8E%80%E8%B5%B7"
                }
              ]
            },
            {
              "id": "20261202-ai-3",
              "title": "黄仁勋缺席GTC，英伟达照样放开源大招：旗舰开源模型更新，主攻Coding和Agent",
              "desc": "来自量子位的热点：黄仁勋缺席GTC，英伟达照样放开源大招：旗舰开源模型更新，主攻Coding和Agent。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "黄仁勋缺席GTC，英伟达照样放开源大招：旗舰开源模型更新，主攻Coding和Ag",
                  "url": "https://www.qbitai.com/2026/12/514331.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：黄仁勋缺席GTC，英伟达照样放开源大招：",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%BB%84%E4%BB%81%E5%8B%8B%E7%BC%BA%E5%B8%ADGTC%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%85%A7%E6%A0%B7%E6%94%BE%E5%BC%80%E6%BA%90%E5%A4%A7%E6%8B%9B%EF%BC%9A%E6%97%97%E8%88%B0%E5%BC%80%E6%BA%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：黄仁勋缺席GTC，英伟达照样放开源大招：",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%BB%84%E4%BB%81%E5%8B%8B%E7%BC%BA%E5%B8%ADGTC%20%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%85%A7%E6%A0%B7%E6%94%BE%E5%BC%80%E6%BA%90%E5%A4%A7%E6%8B%9B%EF%BC%9A%E6%97%97%E8%88%B0%E5%BC%80%E6%BA%90"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261202-social-1",
              "title": "巴菲特去世前一周还在吃雪糕谈生意",
              "desc": "来自百度热搜的热点：巴菲特去世前一周还在吃雪糕谈生意。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "巴菲特去世前一周还在吃雪糕谈生意",
                  "url": "https://m.baidu.com/s?word=%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96%E5%89%8D%E4%B8%80%E5%91%A8%E8%BF%98%E5%9C%A8%E5%90%83%E9%9B%AA%E7%B3%95%E8%B0%88%E7%94%9F%E6%84%8F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：巴菲特去世前一周还在吃雪糕谈生意",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96%E5%89%8D%E4%B8%80%E5%91%A8%E8%BF%98%E5%9C%A8%E5%90%83%E9%9B%AA%E7%B3%95%E8%B0%88%E7%94%9F%E6%84%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：巴菲特去世前一周还在吃雪糕谈生意",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96%E5%89%8D%E4%B8%80%E5%91%A8%E8%BF%98%E5%9C%A8%E5%90%83%E9%9B%AA%E7%B3%95%E8%B0%88%E7%94%9F%E6%84%8F"
                }
              ]
            },
            {
              "id": "20261202-social-2",
              "title": "中国人的三餐四季 正被世界看见",
              "desc": "来自百度热搜的热点：中国人的三餐四季 正被世界看见。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国人的三餐四季 正被世界看见",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%9A%84%E4%B8%89%E9%A4%90%E5%9B%9B%E5%AD%A3+%E6%AD%A3%E8%A2%AB%E4%B8%96%E7%95%8C%E7%9C%8B%E8%A7%81&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国人的三餐四季 正被世界看见",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%9A%84%E4%B8%89%E9%A4%90%E5%9B%9B%E5%AD%A3%20%E6%AD%A3%E8%A2%AB%E4%B8%96%E7%95%8C%E7%9C%8B%E8%A7%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国人的三餐四季 正被世界看见",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%9A%84%E4%B8%89%E9%A4%90%E5%9B%9B%E5%AD%A3%20%E6%AD%A3%E8%A2%AB%E4%B8%96%E7%95%8C%E7%9C%8B%E8%A7%81"
                }
              ]
            },
            {
              "id": "20261202-social-3",
              "title": "72岁长子回应巴菲特去世",
              "desc": "来自百度热搜的热点：72岁长子回应巴菲特去世。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "72岁长子回应巴菲特去世",
                  "url": "https://m.baidu.com/s?word=72%E5%B2%81%E9%95%BF%E5%AD%90%E5%9B%9E%E5%BA%94%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：72岁长子回应巴菲特去世",
                  "url": "https://www.zhihu.com/search?type=content&q=72%E5%B2%81%E9%95%BF%E5%AD%90%E5%9B%9E%E5%BA%94%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：72岁长子回应巴菲特去世",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=72%E5%B2%81%E9%95%BF%E5%AD%90%E5%9B%9E%E5%BA%94%E5%B7%B4%E8%8F%B2%E7%89%B9%E5%8E%BB%E4%B8%96"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261202-meme-1",
              "title": "网友称避风塘是用味精炸出来的，这一说法究竟有多少真实性？传统避风塘做法到底是什么？",
              "desc": "[视频]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友称避风塘是用味精炸出来的，这一说法究竟有多少真实性？传统避风塘做法到底是什么",
                  "url": "https://www.zhihu.com/question/2110323116136035800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友称避风塘是用味精炸出来的，这一说法究",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E7%A7%B0%E9%81%BF%E9%A3%8E%E5%A1%98%E6%98%AF%E7%94%A8%E5%91%B3%E7%B2%BE%E7%82%B8%E5%87%BA%E6%9D%A5%E7%9A%84%20%E8%BF%99%E4%B8%80%E8%AF%B4%E6%B3%95%E7%A9%B6%E7%AB%9F%E6%9C%89%E5%A4%9A%E5%B0%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友称避风塘是用味精炸出来的，这一说法究",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E7%A7%B0%E9%81%BF%E9%A3%8E%E5%A1%98%E6%98%AF%E7%94%A8%E5%91%B3%E7%B2%BE%E7%82%B8%E5%87%BA%E6%9D%A5%E7%9A%84%20%E8%BF%99%E4%B8%80%E8%AF%B4%E6%B3%95%E7%A9%B6%E7%AB%9F%E6%9C%89%E5%A4%9A%E5%B0%91"
                }
              ]
            },
            {
              "id": "20261202-meme-2",
              "title": "如何看待DeepSeek 开源生产级昇腾推理代码，称国产算力已能按最高标准提供 AI 推理服",
              "desc": "我们正式开源 DeepInfer 在华为昇腾平台上的生产级推理代码。本次开源版本系统性地优化了核心算子、通信与内存管理、推理流程与任务调度等。 基于本次已完成的优化，DeepInfer 在华为昇腾平台上实现了全球第一梯队的低延迟和经济性，并。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待DeepSeek 开源生产级昇腾推理代码，称国产算力已能按最高标准提供 ",
                  "url": "https://www.zhihu.com/question/2111195290569131800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待DeepSeek 开源生产级昇腾",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85DeepSeek%20%E5%BC%80%E6%BA%90%E7%94%9F%E4%BA%A7%E7%BA%A7%E6%98%87%E8%85%BE%E6%8E%A8%E7%90%86%E4%BB%A3%E7%A0%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待DeepSeek 开源生产级昇腾",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85DeepSeek%20%E5%BC%80%E6%BA%90%E7%94%9F%E4%BA%A7%E7%BA%A7%E6%98%87%E8%85%BE%E6%8E%A8%E7%90%86%E4%BB%A3%E7%A0%81"
                }
              ]
            },
            {
              "id": "20261202-meme-3",
              "title": "中国大使分享美国人用三蹦子接娃视频",
              "desc": "来自百度热搜的热点：中国大使分享美国人用三蹦子接娃视频。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国大使分享美国人用三蹦子接娃视频",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E5%A4%A7%E4%BD%BF%E5%88%86%E4%BA%AB%E7%BE%8E%E5%9B%BD%E4%BA%BA%E7%94%A8%E4%B8%89%E8%B9%A6%E5%AD%90%E6%8E%A5%E5%A8%83%E8%A7%86%E9%A2%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国大使分享美国人用三蹦子接娃视频",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E5%A4%A7%E4%BD%BF%E5%88%86%E4%BA%AB%E7%BE%8E%E5%9B%BD%E4%BA%BA%E7%94%A8%E4%B8%89%E8%B9%A6%E5%AD%90%E6%8E%A5%E5%A8%83%E8%A7%86%E9%A2%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国大使分享美国人用三蹦子接娃视频",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E5%A4%A7%E4%BD%BF%E5%88%86%E4%BA%AB%E7%BE%8E%E5%9B%BD%E4%BA%BA%E7%94%A8%E4%B8%89%E8%B9%A6%E5%AD%90%E6%8E%A5%E5%A8%83%E8%A7%86%E9%A2%91"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261202-edu-1",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            },
            {
              "id": "20261202-edu-2",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261202-edu-3",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261202-house-1",
              "title": "黄寺大街 24 号院：挂实价的房子谈不动，也最抢手",
              "desc": "60㎡ 挂 539 万成交 528 万，议价仅 2%。10 月成交 4 套。这印证了当前买家的心态：不怕贵，怕不明码标价——虚高挂盘的房子要多挂两三个月再降价，实价房反而成交最快。",
              "take": "反过来用它：挂盘价接近实价的房源，遇到合适的就该果断。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：黄寺大街24号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%BB%84%E5%AF%BA%E5%A4%A7%E8%A1%9724%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261202-house-2",
              "title": "六铺炕一区 / 二区：西师附小划片，「上车票」逻辑的极致",
              "desc": "26.4㎡ 一居成交 425 万、单价 16.1 万/㎡，是当月单价最高——它的逻辑不是每平米值多少，而是 425 万是当周最便宜的上车票。西师附小划片房源本来就少，超小户型是稀有物种。",
              "take": "单价的房价≠房价的贵贱，小户型市场自成一套定价体系。",
              "tags": [
                "西师附小",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：六铺炕二区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%85%AD%E9%93%BA%E7%82%95%E4%BA%8C%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261202-house-3",
              "title": "税费速查：满五唯一、满二、不满二差多少钱",
              "desc": "德胜成交以满五唯一为主（免增值税与个税）；满二免增值税但有个税（或按原值差额）；不满二增值税+个税都要交，成本可差几十万。央产房还需办上市手续，二类经适房补交土地出让金。",
              "take": "同样总价的两套房，税费差出来的钱够装一整个房子，签前先算税。",
              "tags": [
                "税费"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京 二手房 满五唯一 税费",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%20%E4%BA%8C%E6%89%8B%E6%88%BF%20%E6%BB%A1%E4%BA%94%E5%94%AF%E4%B8%80%20%E7%A8%8E%E8%B4%B9"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-01",
      "weekday": "周二",
      "issue": 17,
      "updatedAt": "2026-12-01 01:35",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261201-ai-1",
              "title": "FAST 最佳论文得主、微软亚研刘璟，将入职犹他大学，正招募 PhD 和 RA",
              "desc": "聚焦 AI Systems、Agent Infrastructure 与 AI for Systems，探索大模型与 Agent 时代的下一代计算底座。 作者丨张岂萍 编辑丨张 驰 微软亚洲研究院高级研究员刘璟（Jing Liu）今日在社交。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "FAST 最佳论文得主、微软亚研刘璟，将入职犹他大学，正招募 PhD 和 RA",
                  "url": "https://www.leiphone.com/category/academic/rmJZq02GgM9YQiAS.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：FAST 最佳论文得主、微软亚研刘璟，将",
                  "url": "https://www.zhihu.com/search?type=content&q=FAST%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%BE%97%E4%B8%BB%E3%80%81%E5%BE%AE%E8%BD%AF%E4%BA%9A%E7%A0%94%E5%88%98%E7%92%9F%20%E5%B0%86%E5%85%A5%E8%81%8C%E7%8A%B9%E4%BB%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：FAST 最佳论文得主、微软亚研刘璟，将",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=FAST%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%BE%97%E4%B8%BB%E3%80%81%E5%BE%AE%E8%BD%AF%E4%BA%9A%E7%A0%94%E5%88%98%E7%92%9F%20%E5%B0%86%E5%85%A5%E8%81%8C%E7%8A%B9%E4%BB%96"
                }
              ]
            },
            {
              "id": "20261201-ai-2",
              "title": "谷歌让步：用户不用再为了阻止 AI 训练而关闭搜索历史记录功能",
              "desc": "IT之家 12 月 1 日消息，谷歌正在撤回今年早些时候宣布的一项有争议的政策调整，该政策原本允许这家科技巨头利用用户的搜索记录来训练其人工智能模型，除非用户完全关闭搜索记录功能。 按照旧政策，谷歌可以调取用户在搜索、地图、购物、航班、酒店。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "谷歌让步：用户不用再为了阻止 AI 训练而关闭搜索历史记录功能",
                  "url": "https://www.ithome.com/1/034/771.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：谷歌让步：用户不用再为了阻止 AI 训练",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B0%B7%E6%AD%8C%E8%AE%A9%E6%AD%A5%EF%BC%9A%E7%94%A8%E6%88%B7%E4%B8%8D%E7%94%A8%E5%86%8D%E4%B8%BA%E4%BA%86%E9%98%BB%E6%AD%A2%20AI%20%E8%AE%AD%E7%BB%83%E8%80%8C%E5%85%B3%E9%97%AD%E6%90%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：谷歌让步：用户不用再为了阻止 AI 训练",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B0%B7%E6%AD%8C%E8%AE%A9%E6%AD%A5%EF%BC%9A%E7%94%A8%E6%88%B7%E4%B8%8D%E7%94%A8%E5%86%8D%E4%B8%BA%E4%BA%86%E9%98%BB%E6%AD%A2%20AI%20%E8%AE%AD%E7%BB%83%E8%80%8C%E5%85%B3%E9%97%AD%E6%90%9C"
                }
              ]
            },
            {
              "id": "20261201-ai-3",
              "title": "70+机器人公司投出具身第一云：优化Ego视频位姿恢复，砍掉43%GPU用时",
              "desc": "来自量子位的热点：70+机器人公司投出具身第一云：优化Ego视频位姿恢复，砍掉43%GPU用时。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "70+机器人公司投出具身第一云：优化Ego视频位姿恢复，砍掉43%GPU用时",
                  "url": "https://www.qbitai.com/2026/11/513919.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：70+机器人公司投出具身第一云：优化Eg",
                  "url": "https://www.zhihu.com/search?type=content&q=70%2B%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%85%AC%E5%8F%B8%E6%8A%95%E5%87%BA%E5%85%B7%E8%BA%AB%E7%AC%AC%E4%B8%80%E4%BA%91%EF%BC%9A%E4%BC%98%E5%8C%96Ego%E8%A7%86%E9%A2%91%E4%BD%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：70+机器人公司投出具身第一云：优化Eg",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=70%2B%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%85%AC%E5%8F%B8%E6%8A%95%E5%87%BA%E5%85%B7%E8%BA%AB%E7%AC%AC%E4%B8%80%E4%BA%91%EF%BC%9A%E4%BC%98%E5%8C%96Ego%E8%A7%86%E9%A2%91%E4%BD%8D"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261201-social-1",
              "title": "无人驾驶加速驶向现实生活",
              "desc": "来自百度热搜的热点：无人驾驶加速驶向现实生活。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "无人驾驶加速驶向现实生活",
                  "url": "https://m.baidu.com/s?word=%E6%97%A0%E4%BA%BA%E9%A9%BE%E9%A9%B6%E5%8A%A0%E9%80%9F%E9%A9%B6%E5%90%91%E7%8E%B0%E5%AE%9E%E7%94%9F%E6%B4%BB&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：无人驾驶加速驶向现实生活",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%97%A0%E4%BA%BA%E9%A9%BE%E9%A9%B6%E5%8A%A0%E9%80%9F%E9%A9%B6%E5%90%91%E7%8E%B0%E5%AE%9E%E7%94%9F%E6%B4%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：无人驾驶加速驶向现实生活",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%97%A0%E4%BA%BA%E9%A9%BE%E9%A9%B6%E5%8A%A0%E9%80%9F%E9%A9%B6%E5%90%91%E7%8E%B0%E5%AE%9E%E7%94%9F%E6%B4%BB"
                }
              ]
            },
            {
              "id": "20261201-social-2",
              "title": "排队到2027年！这一行业非常缺人",
              "desc": "来自百度热搜的热点：排队到2027年！这一行业非常缺人。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "排队到2027年！这一行业非常缺人",
                  "url": "https://m.baidu.com/s?word=%E6%8E%92%E9%98%9F%E5%88%B02027%E5%B9%B4%EF%BC%81%E8%BF%99%E4%B8%80%E8%A1%8C%E4%B8%9A%E9%9D%9E%E5%B8%B8%E7%BC%BA%E4%BA%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：排队到2027年！这一行业非常缺人",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%8E%92%E9%98%9F%E5%88%B02027%E5%B9%B4%20%E8%BF%99%E4%B8%80%E8%A1%8C%E4%B8%9A%E9%9D%9E%E5%B8%B8%E7%BC%BA%E4%BA%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：排队到2027年！这一行业非常缺人",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%8E%92%E9%98%9F%E5%88%B02027%E5%B9%B4%20%E8%BF%99%E4%B8%80%E8%A1%8C%E4%B8%9A%E9%9D%9E%E5%B8%B8%E7%BC%BA%E4%BA%BA"
                }
              ]
            },
            {
              "id": "20261201-social-3",
              "title": "12名师范生入职三月等来一句不能聘",
              "desc": "来自百度热搜的热点：12名师范生入职三月等来一句不能聘。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "12名师范生入职三月等来一句不能聘",
                  "url": "https://m.baidu.com/s?word=12%E5%90%8D%E5%B8%88%E8%8C%83%E7%94%9F%E5%85%A5%E8%81%8C%E4%B8%89%E6%9C%88%E7%AD%89%E6%9D%A5%E4%B8%80%E5%8F%A5%E4%B8%8D%E8%83%BD%E8%81%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：12名师范生入职三月等来一句不能聘",
                  "url": "https://www.zhihu.com/search?type=content&q=12%E5%90%8D%E5%B8%88%E8%8C%83%E7%94%9F%E5%85%A5%E8%81%8C%E4%B8%89%E6%9C%88%E7%AD%89%E6%9D%A5%E4%B8%80%E5%8F%A5%E4%B8%8D%E8%83%BD%E8%81%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：12名师范生入职三月等来一句不能聘",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=12%E5%90%8D%E5%B8%88%E8%8C%83%E7%94%9F%E5%85%A5%E8%81%8C%E4%B8%89%E6%9C%88%E7%AD%89%E6%9D%A5%E4%B8%80%E5%8F%A5%E4%B8%8D%E8%83%BD%E8%81%98"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261201-meme-1",
              "title": "如何看待电视剧《两京十五日》播出后，朱亚文版的朱瞻基火了？",
              "desc": "近期《两京十五日》播出，但是多年前的《大明风华》被网友搬了出来，对比朱瞻基这个角色的演绎。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待电视剧《两京十五日》播出后，朱亚文版的朱瞻基火了？",
                  "url": "https://www.zhihu.com/question/2109578734303037400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待电视剧《两京十五日》播出后，朱亚",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E7%94%B5%E8%A7%86%E5%89%A7%E3%80%8A%E4%B8%A4%E4%BA%AC%E5%8D%81%E4%BA%94%E6%97%A5%E3%80%8B%E6%92%AD%E5%87%BA%E5%90%8E%20%E6%9C%B1%E4%BA%9A%E6%96%87%E7%89%88%E7%9A%84%E6%9C%B1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待电视剧《两京十五日》播出后，朱亚",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E7%94%B5%E8%A7%86%E5%89%A7%E3%80%8A%E4%B8%A4%E4%BA%AC%E5%8D%81%E4%BA%94%E6%97%A5%E3%80%8B%E6%92%AD%E5%87%BA%E5%90%8E%20%E6%9C%B1%E4%BA%9A%E6%96%87%E7%89%88%E7%9A%84%E6%9C%B1"
                }
              ]
            },
            {
              "id": "20261201-meme-2",
              "title": "如何看待云南瑞丽中缅跨国半程马拉松首次要求选手佩戴GPS定位，部分赛道在缅甸境内，官方称安全",
              "desc": "近日，2027中缅瑞丽—木姐跨国半程马拉松开启报名，“部分赛程在缅甸”的信息引发网友关注，很多网友期待“一马跑两国”的别样体验，也有个别网友担心参赛者的安全。11月29日，赛事承办单位向极目新闻记者回应称，赛事确有700多米赛程位于缅甸境内。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待云南瑞丽中缅跨国半程马拉松首次要求选手佩戴GPS定位，部分赛道在缅甸境内",
                  "url": "https://www.zhihu.com/question/2110686990966449400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待云南瑞丽中缅跨国半程马拉松首次要",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E4%BA%91%E5%8D%97%E7%91%9E%E4%B8%BD%E4%B8%AD%E7%BC%85%E8%B7%A8%E5%9B%BD%E5%8D%8A%E7%A8%8B%E9%A9%AC%E6%8B%89%E6%9D%BE%E9%A6%96%E6%AC%A1%E8%A6%81%E6%B1%82%E9%80%89%E6%89%8B%E4%BD%A9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待云南瑞丽中缅跨国半程马拉松首次要",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E4%BA%91%E5%8D%97%E7%91%9E%E4%B8%BD%E4%B8%AD%E7%BC%85%E8%B7%A8%E5%9B%BD%E5%8D%8A%E7%A8%8B%E9%A9%AC%E6%8B%89%E6%9D%BE%E9%A6%96%E6%AC%A1%E8%A6%81%E6%B1%82%E9%80%89%E6%89%8B%E4%BD%A9"
                }
              ]
            },
            {
              "id": "20261201-meme-3",
              "title": "“鲲鹏”之大 一屏装不下",
              "desc": "来自百度热搜的热点：“鲲鹏”之大 一屏装不下。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“鲲鹏”之大 一屏装不下",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E9%B2%B2%E9%B9%8F%E2%80%9D%E4%B9%8B%E5%A4%A7+%E4%B8%80%E5%B1%8F%E8%A3%85%E4%B8%8D%E4%B8%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“鲲鹏”之大 一屏装不下",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E9%B2%B2%E9%B9%8F%E2%80%9D%E4%B9%8B%E5%A4%A7%20%E4%B8%80%E5%B1%8F%E8%A3%85%E4%B8%8D%E4%B8%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“鲲鹏”之大 一屏装不下",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E9%B2%B2%E9%B9%8F%E2%80%9D%E4%B9%8B%E5%A4%A7%20%E4%B8%80%E5%B1%8F%E8%A3%85%E4%B8%8D%E4%B8%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261201-edu-1",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261201-edu-2",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            },
            {
              "id": "20261201-edu-3",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261201-house-1",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261201-house-2",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261201-house-3",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-30",
      "weekday": "周一",
      "issue": 16,
      "updatedAt": "2026-11-30 01:09",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261130-ai-1",
              "title": "第二十八届高交会科学智能分论坛：从理解科学到自主实验，AI4S如何跨越产业化拐点？",
              "desc": "当大模型开始调用科研软件，机器人能够执行实验，算法直接进入电池与中药研发流程，AI for Science所改变的，已不只是科研中的某一个环节，也在改变科学发现走向产业应用的方式。 2026年11月26日，深圳宝安。 第二十八届中国国际高新。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "第二十八届高交会科学智能分论坛：从理解科学到自主实验，AI4S如何跨越产业化拐点",
                  "url": "https://www.leiphone.com/category/ai/c8sG7O6YKz3vKB6a.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：第二十八届高交会科学智能分论坛：从理解科",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%AC%AC%E4%BA%8C%E5%8D%81%E5%85%AB%E5%B1%8A%E9%AB%98%E4%BA%A4%E4%BC%9A%E7%A7%91%E5%AD%A6%E6%99%BA%E8%83%BD%E5%88%86%E8%AE%BA%E5%9D%9B%EF%BC%9A%E4%BB%8E%E7%90%86%E8%A7%A3%E7%A7%91%E5%AD%A6%E5%88%B0%E8%87%AA%E4%B8%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：第二十八届高交会科学智能分论坛：从理解科",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%AC%AC%E4%BA%8C%E5%8D%81%E5%85%AB%E5%B1%8A%E9%AB%98%E4%BA%A4%E4%BC%9A%E7%A7%91%E5%AD%A6%E6%99%BA%E8%83%BD%E5%88%86%E8%AE%BA%E5%9D%9B%EF%BC%9A%E4%BB%8E%E7%90%86%E8%A7%A3%E7%A7%91%E5%AD%A6%E5%88%B0%E8%87%AA%E4%B8%BB"
                }
              ]
            },
            {
              "id": "20261130-ai-2",
              "title": "杨立昆：仅靠文本训练 AI 永远无法达到人类水平智能",
              "desc": "IT之家 11 月 30 日消息，知名人工智能研究者杨立昆（Yann LeCun）正在反驳业界对扩大文本型 LLM（大语言模型的简称）规模的严重依赖。他认为，只用书面数据训练系统，永远不可能产生达到人类水平的智能。在近日的一次访谈中，杨立昆。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "杨立昆：仅靠文本训练 AI 永远无法达到人类水平智能",
                  "url": "https://www.ithome.com/1/034/261.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：杨立昆：仅靠文本训练 AI 永远无法达到",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9D%A8%E7%AB%8B%E6%98%86%EF%BC%9A%E4%BB%85%E9%9D%A0%E6%96%87%E6%9C%AC%E8%AE%AD%E7%BB%83%20AI%20%E6%B0%B8%E8%BF%9C%E6%97%A0%E6%B3%95%E8%BE%BE%E5%88%B0%E4%BA%BA%E7%B1%BB%E6%B0%B4%E5%B9%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：杨立昆：仅靠文本训练 AI 永远无法达到",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9D%A8%E7%AB%8B%E6%98%86%EF%BC%9A%E4%BB%85%E9%9D%A0%E6%96%87%E6%9C%AC%E8%AE%AD%E7%BB%83%20AI%20%E6%B0%B8%E8%BF%9C%E6%97%A0%E6%B3%95%E8%BE%BE%E5%88%B0%E4%BA%BA%E7%B1%BB%E6%B0%B4%E5%B9%B3"
                }
              ]
            },
            {
              "id": "20261130-ai-3",
              "title": "无需Agent！Manifold AI流形空间登顶RoboDojo主榜，物理AI开始创造生产",
              "desc": "来自量子位的热点：无需Agent！Manifold AI流形空间登顶RoboDojo主榜，物理AI开始创造生产力。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "无需Agent！Manifold AI流形空间登顶RoboDojo主榜，物理AI",
                  "url": "https://www.qbitai.com/2026/11/513753.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：无需Agent！Manifold AI流",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%97%A0%E9%9C%80Agent%20Manifold%20AI%E6%B5%81%E5%BD%A2%E7%A9%BA%E9%97%B4%E7%99%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：无需Agent！Manifold AI流",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%97%A0%E9%9C%80Agent%20Manifold%20AI%E6%B5%81%E5%BD%A2%E7%A9%BA%E9%97%B4%E7%99%BB"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261130-social-1",
              "title": "神23返回舱着陆 五星红旗迎风飘扬",
              "desc": "来自百度热搜的热点：神23返回舱着陆 五星红旗迎风飘扬。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "神23返回舱着陆 五星红旗迎风飘扬",
                  "url": "https://m.baidu.com/s?word=%E7%A5%9E23%E8%BF%94%E5%9B%9E%E8%88%B1%E7%9D%80%E9%99%86+%E4%BA%94%E6%98%9F%E7%BA%A2%E6%97%97%E8%BF%8E%E9%A3%8E%E9%A3%98%E6%89%AC&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：神23返回舱着陆 五星红旗迎风飘扬",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A5%9E23%E8%BF%94%E5%9B%9E%E8%88%B1%E7%9D%80%E9%99%86%20%E4%BA%94%E6%98%9F%E7%BA%A2%E6%97%97%E8%BF%8E%E9%A3%8E%E9%A3%98%E6%89%AC"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：神23返回舱着陆 五星红旗迎风飘扬",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A5%9E23%E8%BF%94%E5%9B%9E%E8%88%B1%E7%9D%80%E9%99%86%20%E4%BA%94%E6%98%9F%E7%BA%A2%E6%97%97%E8%BF%8E%E9%A3%8E%E9%A3%98%E6%89%AC"
                }
              ]
            },
            {
              "id": "20261130-social-2",
              "title": "民生服务守护“一老一小”",
              "desc": "来自百度热搜的热点：民生服务守护“一老一小”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "民生服务守护“一老一小”",
                  "url": "https://m.baidu.com/s?word=%E6%B0%91%E7%94%9F%E6%9C%8D%E5%8A%A1%E5%AE%88%E6%8A%A4%E2%80%9C%E4%B8%80%E8%80%81%E4%B8%80%E5%B0%8F%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：民生服务守护“一老一小”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B0%91%E7%94%9F%E6%9C%8D%E5%8A%A1%E5%AE%88%E6%8A%A4%E2%80%9C%E4%B8%80%E8%80%81%E4%B8%80%E5%B0%8F%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：民生服务守护“一老一小”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B0%91%E7%94%9F%E6%9C%8D%E5%8A%A1%E5%AE%88%E6%8A%A4%E2%80%9C%E4%B8%80%E8%80%81%E4%B8%80%E5%B0%8F%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261130-social-3",
              "title": "巴航天员出舱 自己拉上拉链保暖",
              "desc": "来自百度热搜的热点：巴航天员出舱 自己拉上拉链保暖。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "巴航天员出舱 自己拉上拉链保暖",
                  "url": "https://m.baidu.com/s?word=%E5%B7%B4%E8%88%AA%E5%A4%A9%E5%91%98%E5%87%BA%E8%88%B1+%E8%87%AA%E5%B7%B1%E6%8B%89%E4%B8%8A%E6%8B%89%E9%93%BE%E4%BF%9D%E6%9A%96&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：巴航天员出舱 自己拉上拉链保暖",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%B7%B4%E8%88%AA%E5%A4%A9%E5%91%98%E5%87%BA%E8%88%B1%20%E8%87%AA%E5%B7%B1%E6%8B%89%E4%B8%8A%E6%8B%89%E9%93%BE%E4%BF%9D%E6%9A%96"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：巴航天员出舱 自己拉上拉链保暖",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%B7%B4%E8%88%AA%E5%A4%A9%E5%91%98%E5%87%BA%E8%88%B1%20%E8%87%AA%E5%B7%B1%E6%8B%89%E4%B8%8A%E6%8B%89%E9%93%BE%E4%BF%9D%E6%9A%96"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261130-meme-1",
              "title": "“我在中国过‘黑五’”为什么火了",
              "desc": "来自百度热搜的热点：“我在中国过‘黑五’”为什么火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“我在中国过‘黑五’”为什么火了",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E6%88%91%E5%9C%A8%E4%B8%AD%E5%9B%BD%E8%BF%87%E2%80%98%E9%BB%91%E4%BA%94%E2%80%99%E2%80%9D%E4%B8%BA%E4%BB%80%E4%B9%88%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“我在中国过‘黑五’”为什么火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E6%88%91%E5%9C%A8%E4%B8%AD%E5%9B%BD%E8%BF%87%E2%80%98%E9%BB%91%E4%BA%94%E2%80%99%E2%80%9D%E4%B8%BA%E4%BB%80%E4%B9%88%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“我在中国过‘黑五’”为什么火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E6%88%91%E5%9C%A8%E4%B8%AD%E5%9B%BD%E8%BF%87%E2%80%98%E9%BB%91%E4%BA%94%E2%80%99%E2%80%9D%E4%B8%BA%E4%BB%80%E4%B9%88%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261130-meme-2",
              "title": "乡村振兴“好样子”",
              "desc": "来自百度热搜的热点：乡村振兴“好样子”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "乡村振兴“好样子”",
                  "url": "https://m.baidu.com/s?word=%E4%B9%A1%E6%9D%91%E6%8C%AF%E5%85%B4%E2%80%9C%E5%A5%BD%E6%A0%B7%E5%AD%90%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：乡村振兴“好样子”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B9%A1%E6%9D%91%E6%8C%AF%E5%85%B4%E2%80%9C%E5%A5%BD%E6%A0%B7%E5%AD%90%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：乡村振兴“好样子”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B9%A1%E6%9D%91%E6%8C%AF%E5%85%B4%E2%80%9C%E5%A5%BD%E6%A0%B7%E5%AD%90%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261130-meme-3",
              "title": "男篮世预赛，中国男篮加时 100-101 黎巴嫩男篮，李弘权30分，周琦21+15，如何评价",
              "desc": "来自知乎热榜的热点：男篮世预赛，中国男篮加时 100-101 黎巴嫩男篮，李弘权30分，周琦21+15，如何评价本场比赛？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "男篮世预赛，中国男篮加时 100-101 黎巴嫩男篮，李弘权30分，周琦21+1",
                  "url": "https://www.zhihu.com/question/2110493581592848400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：男篮世预赛，中国男篮加时 100-101",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%94%B7%E7%AF%AE%E4%B8%96%E9%A2%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BD%E7%94%B7%E7%AF%AE%E5%8A%A0%E6%97%B6%20100-101%20%E9%BB%8E%E5%B7%B4%E5%AB%A9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：男篮世预赛，中国男篮加时 100-101",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%94%B7%E7%AF%AE%E4%B8%96%E9%A2%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BD%E7%94%B7%E7%AF%AE%E5%8A%A0%E6%97%B6%20100-101%20%E9%BB%8E%E5%B7%B4%E5%AB%A9"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261130-edu-1",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261130-edu-2",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261130-edu-3",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261130-house-1",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261130-house-2",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261130-house-3",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-29",
      "weekday": "周日",
      "issue": 15,
      "updatedAt": "2026-11-29 01:02",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261129-ai-1",
              "title": "双城联动首发｜共绩算力云平台，一站式跑通 AI 训推全流程",
              "desc": "一个AI应用从想法到落地，往往要跨过不少门槛： 从开发环境搭建、数据预处理，到模型训练微调、推理部署上线，每一步都离不开算力的支撑，也需要计算资源、运行环境、数据存储和任务调度的协同配合。 但对很多企业和开发者来说，这些环节往往分散在不同的。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "双城联动首发｜共绩算力云平台，一站式跑通 AI 训推全流程",
                  "url": "https://www.leiphone.com/category/industrynews/mFpSlgs8pnwUk320.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：双城联动首发｜共绩算力云平台，一站式跑通",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8F%8C%E5%9F%8E%E8%81%94%E5%8A%A8%E9%A6%96%E5%8F%91%EF%BD%9C%E5%85%B1%E7%BB%A9%E7%AE%97%E5%8A%9B%E4%BA%91%E5%B9%B3%E5%8F%B0%20%E4%B8%80%E7%AB%99%E5%BC%8F%E8%B7%91%E9%80%9A%20AI%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：双城联动首发｜共绩算力云平台，一站式跑通",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8F%8C%E5%9F%8E%E8%81%94%E5%8A%A8%E9%A6%96%E5%8F%91%EF%BD%9C%E5%85%B1%E7%BB%A9%E7%AE%97%E5%8A%9B%E4%BA%91%E5%B9%B3%E5%8F%B0%20%E4%B8%80%E7%AB%99%E5%BC%8F%E8%B7%91%E9%80%9A%20AI%20"
                }
              ]
            },
            {
              "id": "20261129-ai-2",
              "title": "刚刚，8192张昇腾训出285B大模型！权重开源，32页训练手册全公开",
              "desc": "来自量子位的热点：刚刚，8192张昇腾训出285B大模型！权重开源，32页训练手册全公开。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "刚刚，8192张昇腾训出285B大模型！权重开源，32页训练手册全公开",
                  "url": "https://www.qbitai.com/2026/11/513535.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：刚刚，8192张昇腾训出285B大模型！",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9A%E5%88%9A%208192%E5%BC%A0%E6%98%87%E8%85%BE%E8%AE%AD%E5%87%BA285B%E5%A4%A7%E6%A8%A1%E5%9E%8B%20%E6%9D%83%E9%87%8D%E5%BC%80%E6%BA%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：刚刚，8192张昇腾训出285B大模型！",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9A%E5%88%9A%208192%E5%BC%A0%E6%98%87%E8%85%BE%E8%AE%AD%E5%87%BA285B%E5%A4%A7%E6%A8%A1%E5%9E%8B%20%E6%9D%83%E9%87%8D%E5%BC%80%E6%BA%90"
                }
              ]
            },
            {
              "id": "20261129-ai-3",
              "title": "戴尔高管：早年 AI PC 或操之过急，现在比以往更真实",
              "desc": "IT之家 11 月 29 日消息，早在 Copilot+ PC 出现之前，微软和其合作伙伴就已经在推销可跑本地模型的“AI PC”了，只是那时搭载的神经网络处理器（NPU）性能更弱。到了 Copilot+ PC，微软的说法变成 AI 终于在。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "戴尔高管：早年 AI PC 或操之过急，现在比以往更真实",
                  "url": "https://www.ithome.com/1/034/031.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：戴尔高管：早年 AI PC 或操之过急，",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%88%B4%E5%B0%94%E9%AB%98%E7%AE%A1%EF%BC%9A%E6%97%A9%E5%B9%B4%20AI%20PC%20%E6%88%96%E6%93%8D%E4%B9%8B%E8%BF%87%E6%80%A5%20%E7%8E%B0%E5%9C%A8%E6%AF%94%E4%BB%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：戴尔高管：早年 AI PC 或操之过急，",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%88%B4%E5%B0%94%E9%AB%98%E7%AE%A1%EF%BC%9A%E6%97%A9%E5%B9%B4%20AI%20PC%20%E6%88%96%E6%93%8D%E4%B9%8B%E8%BF%87%E6%80%A5%20%E7%8E%B0%E5%9C%A8%E6%AF%94%E4%BB%A5"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261129-social-1",
              "title": "从“深圳时间”到“天宫”迎客",
              "desc": "来自百度热搜的热点：从“深圳时间”到“天宫”迎客。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从“深圳时间”到“天宫”迎客",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8E%E2%80%9C%E6%B7%B1%E5%9C%B3%E6%97%B6%E9%97%B4%E2%80%9D%E5%88%B0%E2%80%9C%E5%A4%A9%E5%AE%AB%E2%80%9D%E8%BF%8E%E5%AE%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从“深圳时间”到“天宫”迎客",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8E%E2%80%9C%E6%B7%B1%E5%9C%B3%E6%97%B6%E9%97%B4%E2%80%9D%E5%88%B0%E2%80%9C%E5%A4%A9%E5%AE%AB%E2%80%9D%E8%BF%8E%E5%AE%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从“深圳时间”到“天宫”迎客",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8E%E2%80%9C%E6%B7%B1%E5%9C%B3%E6%97%B6%E9%97%B4%E2%80%9D%E5%88%B0%E2%80%9C%E5%A4%A9%E5%AE%AB%E2%80%9D%E8%BF%8E%E5%AE%A2"
                }
              ]
            },
            {
              "id": "20261129-social-2",
              "title": "梅朗雄：没有人能在军事上击败中国",
              "desc": "来自百度热搜的热点：梅朗雄：没有人能在军事上击败中国。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "梅朗雄：没有人能在军事上击败中国",
                  "url": "https://m.baidu.com/s?word=%E6%A2%85%E6%9C%97%E9%9B%84%EF%BC%9A%E6%B2%A1%E6%9C%89%E4%BA%BA%E8%83%BD%E5%9C%A8%E5%86%9B%E4%BA%8B%E4%B8%8A%E5%87%BB%E8%B4%A5%E4%B8%AD%E5%9B%BD&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：梅朗雄：没有人能在军事上击败中国",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%A2%85%E6%9C%97%E9%9B%84%EF%BC%9A%E6%B2%A1%E6%9C%89%E4%BA%BA%E8%83%BD%E5%9C%A8%E5%86%9B%E4%BA%8B%E4%B8%8A%E5%87%BB%E8%B4%A5%E4%B8%AD%E5%9B%BD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：梅朗雄：没有人能在军事上击败中国",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%A2%85%E6%9C%97%E9%9B%84%EF%BC%9A%E6%B2%A1%E6%9C%89%E4%BA%BA%E8%83%BD%E5%9C%A8%E5%86%9B%E4%BA%8B%E4%B8%8A%E5%87%BB%E8%B4%A5%E4%B8%AD%E5%9B%BD"
                }
              ]
            },
            {
              "id": "20261129-social-3",
              "title": "30万亿市场大调整：大额存单10万能买",
              "desc": "来自百度热搜的热点：30万亿市场大调整：大额存单10万能买。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "30万亿市场大调整：大额存单10万能买",
                  "url": "https://m.baidu.com/s?word=30%E4%B8%87%E4%BA%BF%E5%B8%82%E5%9C%BA%E5%A4%A7%E8%B0%83%E6%95%B4%EF%BC%9A%E5%A4%A7%E9%A2%9D%E5%AD%98%E5%8D%9510%E4%B8%87%E8%83%BD%E4%B9%B0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：30万亿市场大调整：大额存单10万能买",
                  "url": "https://www.zhihu.com/search?type=content&q=30%E4%B8%87%E4%BA%BF%E5%B8%82%E5%9C%BA%E5%A4%A7%E8%B0%83%E6%95%B4%EF%BC%9A%E5%A4%A7%E9%A2%9D%E5%AD%98%E5%8D%9510%E4%B8%87%E8%83%BD%E4%B9%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：30万亿市场大调整：大额存单10万能买",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=30%E4%B8%87%E4%BA%BF%E5%B8%82%E5%9C%BA%E5%A4%A7%E8%B0%83%E6%95%B4%EF%BC%9A%E5%A4%A7%E9%A2%9D%E5%AD%98%E5%8D%9510%E4%B8%87%E8%83%BD%E4%B9%B0"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261129-meme-1",
              "title": "「老鼠钻进女老师裤子」被网友质疑为流量剧本，平台回应一经查实必从严处理，若属实发布者将承担哪",
              "desc": "据多家媒体报道，有网友发视频称，近日，她在上课时，一只七八厘米长的老鼠钻进自己的阔腿裤，快窜至腰间。为避免惊吓到学生、引发混乱，她强压恐惧，隔着裤子捏住老鼠，等到下课间隙独自到卫生间处理。 这一事件在网络热传，引发众多讨论。有人直呼“又心疼。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "「老鼠钻进女老师裤子」被网友质疑为流量剧本，平台回应一经查实必从严处理，若属实发",
                  "url": "https://www.zhihu.com/question/2109593802969019600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：「老鼠钻进女老师裤子」被网友质疑为流量剧",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8C%E8%80%81%E9%BC%A0%E9%92%BB%E8%BF%9B%E5%A5%B3%E8%80%81%E5%B8%88%E8%A3%A4%E5%AD%90%E3%80%8D%E8%A2%AB%E7%BD%91%E5%8F%8B%E8%B4%A8%E7%96%91%E4%B8%BA%E6%B5%81%E9%87%8F%E5%89%A7%E6%9C%AC%20%E5%B9%B3%E5%8F%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：「老鼠钻进女老师裤子」被网友质疑为流量剧",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8C%E8%80%81%E9%BC%A0%E9%92%BB%E8%BF%9B%E5%A5%B3%E8%80%81%E5%B8%88%E8%A3%A4%E5%AD%90%E3%80%8D%E8%A2%AB%E7%BD%91%E5%8F%8B%E8%B4%A8%E7%96%91%E4%B8%BA%E6%B5%81%E9%87%8F%E5%89%A7%E6%9C%AC%20%E5%B9%B3%E5%8F%B0"
                }
              ]
            },
            {
              "id": "20261129-meme-2",
              "title": "阿姨买120g金条藏鞋里寄网友被拦截",
              "desc": "来自百度热搜的热点：阿姨买120g金条藏鞋里寄网友被拦截。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "阿姨买120g金条藏鞋里寄网友被拦截",
                  "url": "https://m.baidu.com/s?word=%E9%98%BF%E5%A7%A8%E4%B9%B0120g%E9%87%91%E6%9D%A1%E8%97%8F%E9%9E%8B%E9%87%8C%E5%AF%84%E7%BD%91%E5%8F%8B%E8%A2%AB%E6%8B%A6%E6%88%AA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：阿姨买120g金条藏鞋里寄网友被拦截",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%98%BF%E5%A7%A8%E4%B9%B0120g%E9%87%91%E6%9D%A1%E8%97%8F%E9%9E%8B%E9%87%8C%E5%AF%84%E7%BD%91%E5%8F%8B%E8%A2%AB%E6%8B%A6%E6%88%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：阿姨买120g金条藏鞋里寄网友被拦截",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%98%BF%E5%A7%A8%E4%B9%B0120g%E9%87%91%E6%9D%A1%E8%97%8F%E9%9E%8B%E9%87%8C%E5%AF%84%E7%BD%91%E5%8F%8B%E8%A2%AB%E6%8B%A6%E6%88%AA"
                }
              ]
            },
            {
              "id": "20261129-meme-3",
              "title": "芒果台的《后会友期》第七期上播出后，为什么网友的观感和观察室嘉宾反差如此之大？",
              "desc": "来自知乎热榜的热点：芒果台的《后会友期》第七期上播出后，为什么网友的观感和观察室嘉宾反差如此之大？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "芒果台的《后会友期》第七期上播出后，为什么网友的观感和观察室嘉宾反差如此之大？",
                  "url": "https://www.zhihu.com/question/2109608896067380200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：芒果台的《后会友期》第七期上播出后，为什",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%8A%92%E6%9E%9C%E5%8F%B0%E7%9A%84%E3%80%8A%E5%90%8E%E4%BC%9A%E5%8F%8B%E6%9C%9F%E3%80%8B%E7%AC%AC%E4%B8%83%E6%9C%9F%E4%B8%8A%E6%92%AD%E5%87%BA%E5%90%8E%20%E4%B8%BA%E4%BB%80%E4%B9%88%E7%BD%91%E5%8F%8B%E7%9A%84"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：芒果台的《后会友期》第七期上播出后，为什",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%8A%92%E6%9E%9C%E5%8F%B0%E7%9A%84%E3%80%8A%E5%90%8E%E4%BC%9A%E5%8F%8B%E6%9C%9F%E3%80%8B%E7%AC%AC%E4%B8%83%E6%9C%9F%E4%B8%8A%E6%92%AD%E5%87%BA%E5%90%8E%20%E4%B8%BA%E4%BB%80%E4%B9%88%E7%BD%91%E5%8F%8B%E7%9A%84"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261129-edu-1",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261129-edu-2",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261129-edu-3",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261129-house-1",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261129-house-2",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261129-house-3",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-28",
      "weekday": "周六",
      "issue": 14,
      "updatedAt": "2026-11-28 01:07",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261128-ai-1",
              "title": "魏建军称车企竞争激烈，董明珠：有些产业害虫该灭就灭；英伟达暂停向东南亚四国出货服务器；腾讯、",
              "desc": "要闻提示 1.突发断供！英伟达暂停向东南亚四国出货服务器，戴尔、超微电脑已通知买家 2.魏建军称车企竞争激烈，董明珠：有些产业害虫该灭就灭 3.腾讯、小红书都在招人加码个人智能体 4.阿里加码北美招聘，Qwen团队今年已吸纳数百名AI人才 。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "魏建军称车企竞争激烈，董明珠：有些产业害虫该灭就灭；英伟达暂停向东南亚四国出货服",
                  "url": "https://www.leiphone.com/category/zaobao/VrpGC0c4wtt3NcEi.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：魏建军称车企竞争激烈，董明珠：有些产业害",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%AD%8F%E5%BB%BA%E5%86%9B%E7%A7%B0%E8%BD%A6%E4%BC%81%E7%AB%9E%E4%BA%89%E6%BF%80%E7%83%88%20%E8%91%A3%E6%98%8E%E7%8F%A0%EF%BC%9A%E6%9C%89%E4%BA%9B%E4%BA%A7%E4%B8%9A%E5%AE%B3%E8%99%AB%E8%AF%A5%E7%81%AD%E5%B0%B1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：魏建军称车企竞争激烈，董明珠：有些产业害",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%AD%8F%E5%BB%BA%E5%86%9B%E7%A7%B0%E8%BD%A6%E4%BC%81%E7%AB%9E%E4%BA%89%E6%BF%80%E7%83%88%20%E8%91%A3%E6%98%8E%E7%8F%A0%EF%BC%9A%E6%9C%89%E4%BA%9B%E4%BA%A7%E4%B8%9A%E5%AE%B3%E8%99%AB%E8%AF%A5%E7%81%AD%E5%B0%B1"
                }
              ]
            },
            {
              "id": "20261128-ai-2",
              "title": "字节火山引擎：豆包大模型已服务八成国内头部电视厂商，创维、长虹、海信、TCL 等推出量产电视",
              "desc": "IT之家 11 月 27 日消息，字节火山引擎今日宣布，目前， 豆包大模型已服务八成国内头部电视厂商， 创维、长虹、海信、TCL 等主流品牌，都推出了搭载豆包大模型的量产电视。 围绕豆包大模型版电视，火山引擎提供模型与接入支持，厂商完成硬件。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "字节火山引擎：豆包大模型已服务八成国内头部电视厂商，创维、长虹、海信、TCL 等",
                  "url": "https://www.ithome.com/1/033/718.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：字节火山引擎：豆包大模型已服务八成国内头",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%97%E8%8A%82%E7%81%AB%E5%B1%B1%E5%BC%95%E6%93%8E%EF%BC%9A%E8%B1%86%E5%8C%85%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%B7%B2%E6%9C%8D%E5%8A%A1%E5%85%AB%E6%88%90%E5%9B%BD%E5%86%85%E5%A4%B4%E9%83%A8%E7%94%B5%E8%A7%86%E5%8E%82"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：字节火山引擎：豆包大模型已服务八成国内头",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AD%97%E8%8A%82%E7%81%AB%E5%B1%B1%E5%BC%95%E6%93%8E%EF%BC%9A%E8%B1%86%E5%8C%85%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%B7%B2%E6%9C%8D%E5%8A%A1%E5%85%AB%E6%88%90%E5%9B%BD%E5%86%85%E5%A4%B4%E9%83%A8%E7%94%B5%E8%A7%86%E5%8E%82"
                }
              ]
            },
            {
              "id": "20261128-ai-3",
              "title": "具身公司抱团回应：通用大模型跨维打击？没那么简单",
              "desc": "来自量子位的热点：具身公司抱团回应：通用大模型跨维打击？没那么简单。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "具身公司抱团回应：通用大模型跨维打击？没那么简单",
                  "url": "https://www.qbitai.com/2026/11/513125.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：具身公司抱团回应：通用大模型跨维打击？没",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%B7%E8%BA%AB%E5%85%AC%E5%8F%B8%E6%8A%B1%E5%9B%A2%E5%9B%9E%E5%BA%94%EF%BC%9A%E9%80%9A%E7%94%A8%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%B7%A8%E7%BB%B4%E6%89%93%E5%87%BB%20%E6%B2%A1%E9%82%A3%E4%B9%88%E7%AE%80%E5%8D%95"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：具身公司抱团回应：通用大模型跨维打击？没",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%B7%E8%BA%AB%E5%85%AC%E5%8F%B8%E6%8A%B1%E5%9B%A2%E5%9B%9E%E5%BA%94%EF%BC%9A%E9%80%9A%E7%94%A8%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%B7%A8%E7%BB%B4%E6%89%93%E5%87%BB%20%E6%B2%A1%E9%82%A3%E4%B9%88%E7%AE%80%E5%8D%95"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261128-social-1",
              "title": "国常会首提“国家队” 释放什么信号",
              "desc": "来自百度热搜的热点：国常会首提“国家队” 释放什么信号。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国常会首提“国家队” 释放什么信号",
                  "url": "https://m.baidu.com/s?word=%E5%9B%BD%E5%B8%B8%E4%BC%9A%E9%A6%96%E6%8F%90%E2%80%9C%E5%9B%BD%E5%AE%B6%E9%98%9F%E2%80%9D+%E9%87%8A%E6%94%BE%E4%BB%80%E4%B9%88%E4%BF%A1%E5%8F%B7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国常会首提“国家队” 释放什么信号",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E5%B8%B8%E4%BC%9A%E9%A6%96%E6%8F%90%E2%80%9C%E5%9B%BD%E5%AE%B6%E9%98%9F%E2%80%9D%20%E9%87%8A%E6%94%BE%E4%BB%80%E4%B9%88%E4%BF%A1%E5%8F%B7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国常会首提“国家队” 释放什么信号",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E5%B8%B8%E4%BC%9A%E9%A6%96%E6%8F%90%E2%80%9C%E5%9B%BD%E5%AE%B6%E9%98%9F%E2%80%9D%20%E9%87%8A%E6%94%BE%E4%BB%80%E4%B9%88%E4%BF%A1%E5%8F%B7"
                }
              ]
            },
            {
              "id": "20261128-social-2",
              "title": "超40岁被拒入住酒店 一刀切合法吗",
              "desc": "来自百度热搜的热点：超40岁被拒入住酒店 一刀切合法吗。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "超40岁被拒入住酒店 一刀切合法吗",
                  "url": "https://m.baidu.com/s?word=%E8%B6%8540%E5%B2%81%E8%A2%AB%E6%8B%92%E5%85%A5%E4%BD%8F%E9%85%92%E5%BA%97+%E4%B8%80%E5%88%80%E5%88%87%E5%90%88%E6%B3%95%E5%90%97&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：超40岁被拒入住酒店 一刀切合法吗",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B6%8540%E5%B2%81%E8%A2%AB%E6%8B%92%E5%85%A5%E4%BD%8F%E9%85%92%E5%BA%97%20%E4%B8%80%E5%88%80%E5%88%87%E5%90%88%E6%B3%95%E5%90%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：超40岁被拒入住酒店 一刀切合法吗",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B6%8540%E5%B2%81%E8%A2%AB%E6%8B%92%E5%85%A5%E4%BD%8F%E9%85%92%E5%BA%97%20%E4%B8%80%E5%88%80%E5%88%87%E5%90%88%E6%B3%95%E5%90%97"
                }
              ]
            },
            {
              "id": "20261128-social-3",
              "title": "让二手商品“活”起来",
              "desc": "来自百度热搜的热点：让二手商品“活”起来。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "让二手商品“活”起来",
                  "url": "https://m.baidu.com/s?word=%E8%AE%A9%E4%BA%8C%E6%89%8B%E5%95%86%E5%93%81%E2%80%9C%E6%B4%BB%E2%80%9D%E8%B5%B7%E6%9D%A5&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：让二手商品“活”起来",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%AE%A9%E4%BA%8C%E6%89%8B%E5%95%86%E5%93%81%E2%80%9C%E6%B4%BB%E2%80%9D%E8%B5%B7%E6%9D%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：让二手商品“活”起来",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%AE%A9%E4%BA%8C%E6%89%8B%E5%95%86%E5%93%81%E2%80%9C%E6%B4%BB%E2%80%9D%E8%B5%B7%E6%9D%A5"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261128-meme-1",
              "title": "《后会友期》「告密门」播出后，厉娜风评光速下滑，网友要求她向许飞道歉，她们的矛盾真的只是友情",
              "desc": "[视频]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "《后会友期》「告密门」播出后，厉娜风评光速下滑，网友要求她向许飞道歉，她们的矛盾",
                  "url": "https://www.zhihu.com/question/2109309669831172600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：《后会友期》「告密门」播出后，厉娜风评光",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8A%E5%90%8E%E4%BC%9A%E5%8F%8B%E6%9C%9F%E3%80%8B%E3%80%8C%E5%91%8A%E5%AF%86%E9%97%A8%E3%80%8D%E6%92%AD%E5%87%BA%E5%90%8E%20%E5%8E%89%E5%A8%9C%E9%A3%8E%E8%AF%84%E5%85%89%E9%80%9F%E4%B8%8B%E6%BB%91%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：《后会友期》「告密门」播出后，厉娜风评光",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8A%E5%90%8E%E4%BC%9A%E5%8F%8B%E6%9C%9F%E3%80%8B%E3%80%8C%E5%91%8A%E5%AF%86%E9%97%A8%E3%80%8D%E6%92%AD%E5%87%BA%E5%90%8E%20%E5%8E%89%E5%A8%9C%E9%A3%8E%E8%AF%84%E5%85%89%E9%80%9F%E4%B8%8B%E6%BB%91%20"
                }
              ]
            },
            {
              "id": "20261128-meme-2",
              "title": "让伊春老林区焕发青春活力",
              "desc": "来自百度热搜的热点：让伊春老林区焕发青春活力。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "让伊春老林区焕发青春活力",
                  "url": "https://m.baidu.com/s?word=%E8%AE%A9%E4%BC%8A%E6%98%A5%E8%80%81%E6%9E%97%E5%8C%BA%E7%84%95%E5%8F%91%E9%9D%92%E6%98%A5%E6%B4%BB%E5%8A%9B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：让伊春老林区焕发青春活力",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%AE%A9%E4%BC%8A%E6%98%A5%E8%80%81%E6%9E%97%E5%8C%BA%E7%84%95%E5%8F%91%E9%9D%92%E6%98%A5%E6%B4%BB%E5%8A%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：让伊春老林区焕发青春活力",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%AE%A9%E4%BC%8A%E6%98%A5%E8%80%81%E6%9E%97%E5%8C%BA%E7%84%95%E5%8F%91%E9%9D%92%E6%98%A5%E6%B4%BB%E5%8A%9B"
                }
              ]
            },
            {
              "id": "20261128-meme-3",
              "title": "国常会的通稿首次使用了「国家队」、类「平准基金」这些提法，释放了哪些信号？",
              "desc": "国常会的通稿首次使用了“国家队”、类“平准基金”这些提法。11月内召开了两场提及资本市场的国常会，这也是近年来首次大篇幅提及资本市场发展的国常会。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国常会的通稿首次使用了「国家队」、类「平准基金」这些提法，释放了哪些信号？",
                  "url": "https://www.zhihu.com/question/2109697976268321300"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国常会的通稿首次使用了「国家队」、类「平",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E5%B8%B8%E4%BC%9A%E7%9A%84%E9%80%9A%E7%A8%BF%E9%A6%96%E6%AC%A1%E4%BD%BF%E7%94%A8%E4%BA%86%E3%80%8C%E5%9B%BD%E5%AE%B6%E9%98%9F%E3%80%8D%E3%80%81%E7%B1%BB%E3%80%8C%E5%B9%B3%E5%87%86%E5%9F%BA%E9%87%91%E3%80%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国常会的通稿首次使用了「国家队」、类「平",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E5%B8%B8%E4%BC%9A%E7%9A%84%E9%80%9A%E7%A8%BF%E9%A6%96%E6%AC%A1%E4%BD%BF%E7%94%A8%E4%BA%86%E3%80%8C%E5%9B%BD%E5%AE%B6%E9%98%9F%E3%80%8D%E3%80%81%E7%B1%BB%E3%80%8C%E5%B9%B3%E5%87%86%E5%9F%BA%E9%87%91%E3%80%8D"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261128-edu-1",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261128-edu-2",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            },
            {
              "id": "20261128-edu-3",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261128-house-1",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261128-house-2",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261128-house-3",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-27",
      "weekday": "周五",
      "issue": 13,
      "updatedAt": "2026-11-27 01:14",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261127-ai-1",
              "title": "直播 25 天训出一个模型，五项登顶，一群 00 后的 Physical AI 实验",
              "desc": "聊聊榜单之外的 Motubrain 2.0，和它背后那支不太一样的团队。 作者丨 齐铖湧 编辑丨岑 峰 近日，行业独角兽企业 生数科技 正式发布 Motubrain 2.0，并宣布将于近期开源。 这次发布包括一个 20B 参数的世界动作模型。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "直播 25 天训出一个模型，五项登顶，一群 00 后的 Physical AI ",
                  "url": "https://www.leiphone.com/category/ai/0DEts3fxmZTZ7ojp.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：直播 25 天训出一个模型，五项登顶，一",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%9B%B4%E6%92%AD%2025%20%E5%A4%A9%E8%AE%AD%E5%87%BA%E4%B8%80%E4%B8%AA%E6%A8%A1%E5%9E%8B%20%E4%BA%94%E9%A1%B9%E7%99%BB%E9%A1%B6%20%E4%B8%80%E7%BE%A4%2000"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：直播 25 天训出一个模型，五项登顶，一",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%9B%B4%E6%92%AD%2025%20%E5%A4%A9%E8%AE%AD%E5%87%BA%E4%B8%80%E4%B8%AA%E6%A8%A1%E5%9E%8B%20%E4%BA%94%E9%A1%B9%E7%99%BB%E9%A1%B6%20%E4%B8%80%E7%BE%A4%2000"
                }
              ]
            },
            {
              "id": "20261127-ai-2",
              "title": "微软发布 Visual Studio Code 1.148：电脑可在智能体运行时保持唤醒",
              "desc": "IT之家 11 月 27 日消息，当地时间 25 日，微软推出 Visual Studio Code 1.148，进一步完善了应用的 AI 功能，重点优化智能体的使用体验。本次更新最受关注的新功能，是允许 AI 智能体工作时阻止电脑自动进入。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "微软发布 Visual Studio Code 1.148：电脑可在智能体运行时",
                  "url": "https://www.ithome.com/1/033/155.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：微软发布 Visual Studio C",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BE%AE%E8%BD%AF%E5%8F%91%E5%B8%83%20Visual%20Studio%20Code%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：微软发布 Visual Studio C",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BE%AE%E8%BD%AF%E5%8F%91%E5%B8%83%20Visual%20Studio%20Code%20"
                }
              ]
            },
            {
              "id": "20261127-ai-3",
              "title": "顶尖商用级AI视频每秒只要5毛！中国开源新势力拿下全球第一",
              "desc": "来自量子位的热点：顶尖商用级AI视频每秒只要5毛！中国开源新势力拿下全球第一。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "顶尖商用级AI视频每秒只要5毛！中国开源新势力拿下全球第一",
                  "url": "https://www.qbitai.com/2026/11/512916.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：顶尖商用级AI视频每秒只要5毛！中国开源",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A1%B6%E5%B0%96%E5%95%86%E7%94%A8%E7%BA%A7AI%E8%A7%86%E9%A2%91%E6%AF%8F%E7%A7%92%E5%8F%AA%E8%A6%815%E6%AF%9B%20%E4%B8%AD%E5%9B%BD%E5%BC%80%E6%BA%90%E6%96%B0%E5%8A%BF%E5%8A%9B%E6%8B%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：顶尖商用级AI视频每秒只要5毛！中国开源",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A1%B6%E5%B0%96%E5%95%86%E7%94%A8%E7%BA%A7AI%E8%A7%86%E9%A2%91%E6%AF%8F%E7%A7%92%E5%8F%AA%E8%A6%815%E6%AF%9B%20%E4%B8%AD%E5%9B%BD%E5%BC%80%E6%BA%90%E6%96%B0%E5%8A%BF%E5%8A%9B%E6%8B%BF"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261127-social-1",
              "title": "国字号男足时隔21年世界杯出线",
              "desc": "来自百度热搜的热点：国字号男足时隔21年世界杯出线。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国字号男足时隔21年世界杯出线",
                  "url": "https://m.baidu.com/s?word=%E5%9B%BD%E5%AD%97%E5%8F%B7%E7%94%B7%E8%B6%B3%E6%97%B6%E9%9A%9421%E5%B9%B4%E4%B8%96%E7%95%8C%E6%9D%AF%E5%87%BA%E7%BA%BF&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国字号男足时隔21年世界杯出线",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E5%AD%97%E5%8F%B7%E7%94%B7%E8%B6%B3%E6%97%B6%E9%9A%9421%E5%B9%B4%E4%B8%96%E7%95%8C%E6%9D%AF%E5%87%BA%E7%BA%BF"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国字号男足时隔21年世界杯出线",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E5%AD%97%E5%8F%B7%E7%94%B7%E8%B6%B3%E6%97%B6%E9%9A%9421%E5%B9%B4%E4%B8%96%E7%95%8C%E6%9D%AF%E5%87%BA%E7%BA%BF"
                }
              ]
            },
            {
              "id": "20261127-social-2",
              "title": "今起电视开机广告没了",
              "desc": "来自百度热搜的热点：今起电视开机广告没了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "今起电视开机广告没了",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8A%E8%B5%B7%E7%94%B5%E8%A7%86%E5%BC%80%E6%9C%BA%E5%B9%BF%E5%91%8A%E6%B2%A1%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：今起电视开机广告没了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8A%E8%B5%B7%E7%94%B5%E8%A7%86%E5%BC%80%E6%9C%BA%E5%B9%BF%E5%91%8A%E6%B2%A1%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：今起电视开机广告没了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8A%E8%B5%B7%E7%94%B5%E8%A7%86%E5%BC%80%E6%9C%BA%E5%B9%BF%E5%91%8A%E6%B2%A1%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261127-social-3",
              "title": "从世界经济版图看中国经济之韧",
              "desc": "来自百度热搜的热点：从世界经济版图看中国经济之韧。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "从世界经济版图看中国经济之韧",
                  "url": "https://m.baidu.com/s?word=%E4%BB%8E%E4%B8%96%E7%95%8C%E7%BB%8F%E6%B5%8E%E7%89%88%E5%9B%BE%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E4%B9%8B%E9%9F%A7&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：从世界经济版图看中国经济之韧",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BB%8E%E4%B8%96%E7%95%8C%E7%BB%8F%E6%B5%8E%E7%89%88%E5%9B%BE%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E4%B9%8B%E9%9F%A7"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：从世界经济版图看中国经济之韧",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BB%8E%E4%B8%96%E7%95%8C%E7%BB%8F%E6%B5%8E%E7%89%88%E5%9B%BE%E7%9C%8B%E4%B8%AD%E5%9B%BD%E7%BB%8F%E6%B5%8E%E4%B9%8B%E9%9F%A7"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261127-meme-1",
              "title": "网友爆料小米YU7车型前视摄像头集中故障，行车录像无法录制，前向防碰撞失效，是批次质量问题吗",
              "desc": "[5 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友爆料小米YU7车型前视摄像头集中故障，行车录像无法录制，前向防碰撞失效，是批",
                  "url": "https://www.zhihu.com/question/2109256447582266600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友爆料小米YU7车型前视摄像头集中故障",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E7%88%86%E6%96%99%E5%B0%8F%E7%B1%B3YU7%E8%BD%A6%E5%9E%8B%E5%89%8D%E8%A7%86%E6%91%84%E5%83%8F%E5%A4%B4%E9%9B%86%E4%B8%AD%E6%95%85%E9%9A%9C%20%E8%A1%8C%E8%BD%A6%E5%BD%95"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友爆料小米YU7车型前视摄像头集中故障",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E7%88%86%E6%96%99%E5%B0%8F%E7%B1%B3YU7%E8%BD%A6%E5%9E%8B%E5%89%8D%E8%A7%86%E6%91%84%E5%83%8F%E5%A4%B4%E9%9B%86%E4%B8%AD%E6%95%85%E9%9A%9C%20%E8%A1%8C%E8%BD%A6%E5%BD%95"
                }
              ]
            },
            {
              "id": "20261127-meme-2",
              "title": "大河奔涌启新章",
              "desc": "来自百度热搜的热点：大河奔涌启新章。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "大河奔涌启新章",
                  "url": "https://m.baidu.com/s?word=%E5%A4%A7%E6%B2%B3%E5%A5%94%E6%B6%8C%E5%90%AF%E6%96%B0%E7%AB%A0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：大河奔涌启新章",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%A7%E6%B2%B3%E5%A5%94%E6%B6%8C%E5%90%AF%E6%96%B0%E7%AB%A0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：大河奔涌启新章",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E6%B2%B3%E5%A5%94%E6%B6%8C%E5%90%AF%E6%96%B0%E7%AB%A0"
                }
              ]
            },
            {
              "id": "20261127-meme-3",
              "title": "U17世界杯男足小组赛，中国U17男足 8-0 斐济U17男足，如何评价本场比赛？",
              "desc": "来自知乎热榜的热点：U17世界杯男足小组赛，中国U17男足 8-0 斐济U17男足，如何评价本场比赛？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "U17世界杯男足小组赛，中国U17男足 8-0 斐济U17男足，如何评价本场比赛",
                  "url": "https://www.zhihu.com/question/2109332098678879700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：U17世界杯男足小组赛，中国U17男足 ",
                  "url": "https://www.zhihu.com/search?type=content&q=U17%E4%B8%96%E7%95%8C%E6%9D%AF%E7%94%B7%E8%B6%B3%E5%B0%8F%E7%BB%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BDU17%E7%94%B7%E8%B6%B3%208-0%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：U17世界杯男足小组赛，中国U17男足 ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=U17%E4%B8%96%E7%95%8C%E6%9D%AF%E7%94%B7%E8%B6%B3%E5%B0%8F%E7%BB%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BDU17%E7%94%B7%E8%B6%B3%208-0%20"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261127-edu-1",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261127-edu-2",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            },
            {
              "id": "20261127-edu-3",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261127-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261127-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261127-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-26",
      "weekday": "周四",
      "issue": 12,
      "updatedAt": "2026-11-26 01:07",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261126-ai-1",
              "title": "OpenAI 联手 AMD，在旗舰 GPU 中抠出 14% 物理极限",
              "desc": "不到 5 个月完成约 1 年工程进展，从自研推理芯片 Jalapeño 到商用流片，大模型正式接管前端微架构。 作者丨 郑佳美 编辑丨岑 峰 刚刚，OpenAI 让 AI 直接改写的芯片电路，进入了 AMD 的实际制造流程。 而且，改的还是。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI 联手 AMD，在旗舰 GPU 中抠出 14% 物理极限",
                  "url": "https://www.leiphone.com/category/ai/9tAw4Cw8AcxtFzUm.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI 联手 AMD，在旗舰 GP",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20%E8%81%94%E6%89%8B%20AMD%20%E5%9C%A8%E6%97%97%E8%88%B0%20GPU%20%E4%B8%AD%E6%8A%A0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI 联手 AMD，在旗舰 GP",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20%E8%81%94%E6%89%8B%20AMD%20%E5%9C%A8%E6%97%97%E8%88%B0%20GPU%20%E4%B8%AD%E6%8A%A0"
                }
              ]
            },
            {
              "id": "20261126-ai-2",
              "title": "高端 GPU“急寻下家”：数千枚英伟达 B300 涌入海外转售市场",
              "desc": "IT之家 11 月 26 日消息，CNBC 昨日（11 月 25 日）报道，在美国收紧相关规定后，英伟达 GPU 销售商正急于为手中的高端芯片寻找新买家。市场人士称， 大量英伟达 GPU 涌入转售市场，其中涉及数千枚先进 B300 芯片的交。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "高端 GPU“急寻下家”：数千枚英伟达 B300 涌入海外转售市场",
                  "url": "https://www.ithome.com/1/032/547.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：高端 GPU“急寻下家”：数千枚英伟达 ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%AB%98%E7%AB%AF%20GPU%E2%80%9C%E6%80%A5%E5%AF%BB%E4%B8%8B%E5%AE%B6%E2%80%9D%EF%BC%9A%E6%95%B0%E5%8D%83%E6%9E%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%20B300"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：高端 GPU“急寻下家”：数千枚英伟达 ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%AB%98%E7%AB%AF%20GPU%E2%80%9C%E6%80%A5%E5%AF%BB%E4%B8%8B%E5%AE%B6%E2%80%9D%EF%BC%9A%E6%95%B0%E5%8D%83%E6%9E%9A%E8%8B%B1%E4%BC%9F%E8%BE%BE%20B300"
                }
              ]
            },
            {
              "id": "20261126-ai-3",
              "title": "零基础也能做开发，智元灵心平台一年孵化超3万个机器人智能体",
              "desc": "来自量子位的热点：零基础也能做开发，智元灵心平台一年孵化超3万个机器人智能体。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "零基础也能做开发，智元灵心平台一年孵化超3万个机器人智能体",
                  "url": "https://www.qbitai.com/2026/11/512715.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：零基础也能做开发，智元灵心平台一年孵化超",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%9B%B6%E5%9F%BA%E7%A1%80%E4%B9%9F%E8%83%BD%E5%81%9A%E5%BC%80%E5%8F%91%20%E6%99%BA%E5%85%83%E7%81%B5%E5%BF%83%E5%B9%B3%E5%8F%B0%E4%B8%80%E5%B9%B4%E5%AD%B5%E5%8C%96%E8%B6%853%E4%B8%87%E4%B8%AA%E6%9C%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：零基础也能做开发，智元灵心平台一年孵化超",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%9B%B6%E5%9F%BA%E7%A1%80%E4%B9%9F%E8%83%BD%E5%81%9A%E5%BC%80%E5%8F%91%20%E6%99%BA%E5%85%83%E7%81%B5%E5%BF%83%E5%B9%B3%E5%8F%B0%E4%B8%80%E5%B9%B4%E5%AD%B5%E5%8C%96%E8%B6%853%E4%B8%87%E4%B8%AA%E6%9C%BA"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261126-social-1",
              "title": "6G要来了",
              "desc": "来自百度热搜的热点：6G要来了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "6G要来了",
                  "url": "https://m.baidu.com/s?word=6G%E8%A6%81%E6%9D%A5%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：6G要来了",
                  "url": "https://www.zhihu.com/search?type=content&q=6G%E8%A6%81%E6%9D%A5%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：6G要来了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=6G%E8%A6%81%E6%9D%A5%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261126-social-2",
              "title": "中外航天员在中国空间站合影",
              "desc": "来自百度热搜的热点：中外航天员在中国空间站合影。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中外航天员在中国空间站合影",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%A4%96%E8%88%AA%E5%A4%A9%E5%91%98%E5%9C%A8%E4%B8%AD%E5%9B%BD%E7%A9%BA%E9%97%B4%E7%AB%99%E5%90%88%E5%BD%B1&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中外航天员在中国空间站合影",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%A4%96%E8%88%AA%E5%A4%A9%E5%91%98%E5%9C%A8%E4%B8%AD%E5%9B%BD%E7%A9%BA%E9%97%B4%E7%AB%99%E5%90%88%E5%BD%B1"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中外航天员在中国空间站合影",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%A4%96%E8%88%AA%E5%A4%A9%E5%91%98%E5%9C%A8%E4%B8%AD%E5%9B%BD%E7%A9%BA%E9%97%B4%E7%AB%99%E5%90%88%E5%BD%B1"
                }
              ]
            },
            {
              "id": "20261126-social-3",
              "title": "AI正在帮忙抓贪官",
              "desc": "来自百度热搜的热点：AI正在帮忙抓贪官。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "AI正在帮忙抓贪官",
                  "url": "https://m.baidu.com/s?word=AI%E6%AD%A3%E5%9C%A8%E5%B8%AE%E5%BF%99%E6%8A%93%E8%B4%AA%E5%AE%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：AI正在帮忙抓贪官",
                  "url": "https://www.zhihu.com/search?type=content&q=AI%E6%AD%A3%E5%9C%A8%E5%B8%AE%E5%BF%99%E6%8A%93%E8%B4%AA%E5%AE%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：AI正在帮忙抓贪官",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=AI%E6%AD%A3%E5%9C%A8%E5%B8%AE%E5%BF%99%E6%8A%93%E8%B4%AA%E5%AE%98"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261126-meme-1",
              "title": "朱亚文版朱瞻基翻红",
              "desc": "来自百度热搜的热点：朱亚文版朱瞻基翻红。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "朱亚文版朱瞻基翻红",
                  "url": "https://m.baidu.com/s?word=%E6%9C%B1%E4%BA%9A%E6%96%87%E7%89%88%E6%9C%B1%E7%9E%BB%E5%9F%BA%E7%BF%BB%E7%BA%A2&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：朱亚文版朱瞻基翻红",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9C%B1%E4%BA%9A%E6%96%87%E7%89%88%E6%9C%B1%E7%9E%BB%E5%9F%BA%E7%BF%BB%E7%BA%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：朱亚文版朱瞻基翻红",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9C%B1%E4%BA%9A%E6%96%87%E7%89%88%E6%9C%B1%E7%9E%BB%E5%9F%BA%E7%BF%BB%E7%BA%A2"
                }
              ]
            },
            {
              "id": "20261126-meme-2",
              "title": "央视曝光3.8万余份孕妇血走私案，国安部警示孕妇血样走私或泄露我国遗传弱点，科学依据和风险具",
              "desc": "孕妇血样承载着人类遗传基因关键信息，属国家严格限制进出口物品。然而，有人置法治红线于不顾，大量走私孕妇血样出境，直接威胁十四亿人口的生物安全。 11月25日，央视新闻披露，深圳海关缉私局2025年3月接到线索称，一辆白色车疑载大量孕妇血样，。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "央视曝光3.8万余份孕妇血走私案，国安部警示孕妇血样走私或泄露我国遗传弱点，科学",
                  "url": "https://www.zhihu.com/question/2109003777294295000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：央视曝光3.8万余份孕妇血走私案，国安部",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%AE%E8%A7%86%E6%9B%9D%E5%85%893.8%E4%B8%87%E4%BD%99%E4%BB%BD%E5%AD%95%E5%A6%87%E8%A1%80%E8%B5%B0%E7%A7%81%E6%A1%88%20%E5%9B%BD%E5%AE%89%E9%83%A8%E8%AD%A6%E7%A4%BA%E5%AD%95%E5%A6%87"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：央视曝光3.8万余份孕妇血走私案，国安部",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%AE%E8%A7%86%E6%9B%9D%E5%85%893.8%E4%B8%87%E4%BD%99%E4%BB%BD%E5%AD%95%E5%A6%87%E8%A1%80%E8%B5%B0%E7%A7%81%E6%A1%88%20%E5%9B%BD%E5%AE%89%E9%83%A8%E8%AD%A6%E7%A4%BA%E5%AD%95%E5%A6%87"
                }
              ]
            },
            {
              "id": "20261126-meme-3",
              "title": "“天下第一财神庙”重新开放",
              "desc": "来自百度热搜的热点：“天下第一财神庙”重新开放。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“天下第一财神庙”重新开放",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E5%A4%A9%E4%B8%8B%E7%AC%AC%E4%B8%80%E8%B4%A2%E7%A5%9E%E5%BA%99%E2%80%9D%E9%87%8D%E6%96%B0%E5%BC%80%E6%94%BE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“天下第一财神庙”重新开放",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E5%A4%A9%E4%B8%8B%E7%AC%AC%E4%B8%80%E8%B4%A2%E7%A5%9E%E5%BA%99%E2%80%9D%E9%87%8D%E6%96%B0%E5%BC%80%E6%94%BE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“天下第一财神庙”重新开放",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E5%A4%A9%E4%B8%8B%E7%AC%AC%E4%B8%80%E8%B4%A2%E7%A5%9E%E5%BA%99%E2%80%9D%E9%87%8D%E6%96%B0%E5%BC%80%E6%94%BE"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261126-edu-1",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261126-edu-2",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261126-edu-3",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261126-house-1",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261126-house-2",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261126-house-3",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-25",
      "weekday": "周三",
      "issue": 11,
      "updatedAt": "2026-11-25 01:08",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261125-ai-1",
              "title": "英伟达恢复黄仁勋CEO职务！黄仁勋重返公司总部，受到数百名员工迎接；DeepSeek最新估值",
              "desc": "要闻提示 1.英伟达恢复黄仁勋CEO职务！黄仁勋重返公司总部，受到数百名员工迎接 2.DeepSeek最新估值或达6078亿元 3.送100台iPhone Duo被质疑内定！影视飓风Tim：很难自证，但这点信誉还是有的 4.智谱发布新一代大。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "英伟达恢复黄仁勋CEO职务！黄仁勋重返公司总部，受到数百名员工迎接；DeepSe",
                  "url": "https://www.leiphone.com/category/zaobao/Ao31dQuXPBTU7qpK.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：英伟达恢复黄仁勋CEO职务！黄仁勋重返公",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%81%A2%E5%A4%8D%E9%BB%84%E4%BB%81%E5%8B%8BCEO%E8%81%8C%E5%8A%A1%20%E9%BB%84%E4%BB%81%E5%8B%8B%E9%87%8D%E8%BF%94%E5%85%AC%E5%8F%B8%E6%80%BB%E9%83%A8%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：英伟达恢复黄仁勋CEO职务！黄仁勋重返公",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%8B%B1%E4%BC%9F%E8%BE%BE%E6%81%A2%E5%A4%8D%E9%BB%84%E4%BB%81%E5%8B%8BCEO%E8%81%8C%E5%8A%A1%20%E9%BB%84%E4%BB%81%E5%8B%8B%E9%87%8D%E8%BF%94%E5%85%AC%E5%8F%B8%E6%80%BB%E9%83%A8%20"
                }
              ]
            },
            {
              "id": "20261125-ai-2",
              "title": "OpenAI 称 GPT-6 无需“外援”即可设计蛋白质，实验室初步验证有效",
              "desc": "IT之家 11 月 25 日消息，OpenAI 昨日（11 月 24 日）发布预印本论文，称 GPT-6 系列模型无需依赖专用生物模型， 仅靠推理和通用编程工具，就能设计新的蛋白质三维结构和氨基酸序列，且已在多轮实验室测试中验证结合效果。 。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "OpenAI 称 GPT-6 无需“外援”即可设计蛋白质，实验室初步验证有效",
                  "url": "https://www.ithome.com/1/031/902.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：OpenAI 称 GPT-6 无需“外援",
                  "url": "https://www.zhihu.com/search?type=content&q=OpenAI%20%E7%A7%B0%20GPT-6%20%E6%97%A0%E9%9C%80%E2%80%9C%E5%A4%96%E6%8F%B4%E2%80%9D%E5%8D%B3%E5%8F%AF%E8%AE%BE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：OpenAI 称 GPT-6 无需“外援",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=OpenAI%20%E7%A7%B0%20GPT-6%20%E6%97%A0%E9%9C%80%E2%80%9C%E5%A4%96%E6%8F%B4%E2%80%9D%E5%8D%B3%E5%8F%AF%E8%AE%BE"
                }
              ]
            },
            {
              "id": "20261125-ai-3",
              "title": "业界首提“端侧超节点”，让端侧AI组队计算：AI效率暴涨270%，不用换芯片或模型",
              "desc": "来自量子位的热点：业界首提“端侧超节点”，让端侧AI组队计算：AI效率暴涨270%，不用换芯片或模型。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "业界首提“端侧超节点”，让端侧AI组队计算：AI效率暴涨270%，不用换芯片或模",
                  "url": "https://www.qbitai.com/2026/11/512362.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：业界首提“端侧超节点”，让端侧AI组队计",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%9A%E7%95%8C%E9%A6%96%E6%8F%90%E2%80%9C%E7%AB%AF%E4%BE%A7%E8%B6%85%E8%8A%82%E7%82%B9%E2%80%9D%20%E8%AE%A9%E7%AB%AF%E4%BE%A7AI%E7%BB%84%E9%98%9F%E8%AE%A1%E7%AE%97%EF%BC%9AAI"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：业界首提“端侧超节点”，让端侧AI组队计",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%9A%E7%95%8C%E9%A6%96%E6%8F%90%E2%80%9C%E7%AB%AF%E4%BE%A7%E8%B6%85%E8%8A%82%E7%82%B9%E2%80%9D%20%E8%AE%A9%E7%AB%AF%E4%BE%A7AI%E7%BB%84%E9%98%9F%E8%AE%A1%E7%AE%97%EF%BC%9AAI"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261125-social-1",
              "title": "神舟二十四号发射成功",
              "desc": "来自百度热搜的热点：神舟二十四号发射成功。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "神舟二十四号发射成功",
                  "url": "https://m.baidu.com/s?word=%E7%A5%9E%E8%88%9F%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B7%E5%8F%91%E5%B0%84%E6%88%90%E5%8A%9F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：神舟二十四号发射成功",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A5%9E%E8%88%9F%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B7%E5%8F%91%E5%B0%84%E6%88%90%E5%8A%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：神舟二十四号发射成功",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A5%9E%E8%88%9F%E4%BA%8C%E5%8D%81%E5%9B%9B%E5%8F%B7%E5%8F%91%E5%B0%84%E6%88%90%E5%8A%9F"
                }
              ]
            },
            {
              "id": "20261125-social-2",
              "title": "人才缺口超百万 新职业来了",
              "desc": "来自百度热搜的热点：人才缺口超百万 新职业来了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "人才缺口超百万 新职业来了",
                  "url": "https://m.baidu.com/s?word=%E4%BA%BA%E6%89%8D%E7%BC%BA%E5%8F%A3%E8%B6%85%E7%99%BE%E4%B8%87+%E6%96%B0%E8%81%8C%E4%B8%9A%E6%9D%A5%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：人才缺口超百万 新职业来了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%BA%E6%89%8D%E7%BC%BA%E5%8F%A3%E8%B6%85%E7%99%BE%E4%B8%87%20%E6%96%B0%E8%81%8C%E4%B8%9A%E6%9D%A5%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：人才缺口超百万 新职业来了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%BA%E6%89%8D%E7%BC%BA%E5%8F%A3%E8%B6%85%E7%99%BE%E4%B8%87%20%E6%96%B0%E8%81%8C%E4%B8%9A%E6%9D%A5%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261125-social-3",
              "title": "中国人登月又近一步",
              "desc": "来自百度热搜的热点：中国人登月又近一步。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国人登月又近一步",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%99%BB%E6%9C%88%E5%8F%88%E8%BF%91%E4%B8%80%E6%AD%A5&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国人登月又近一步",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%99%BB%E6%9C%88%E5%8F%88%E8%BF%91%E4%B8%80%E6%AD%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国人登月又近一步",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E4%BA%BA%E7%99%BB%E6%9C%88%E5%8F%88%E8%BF%91%E4%B8%80%E6%AD%A5"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261125-meme-1",
              "title": "在胳膊上贴个“小圆片”火了",
              "desc": "来自百度热搜的热点：在胳膊上贴个“小圆片”火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "在胳膊上贴个“小圆片”火了",
                  "url": "https://m.baidu.com/s?word=%E5%9C%A8%E8%83%B3%E8%86%8A%E4%B8%8A%E8%B4%B4%E4%B8%AA%E2%80%9C%E5%B0%8F%E5%9C%86%E7%89%87%E2%80%9D%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：在胳膊上贴个“小圆片”火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9C%A8%E8%83%B3%E8%86%8A%E4%B8%8A%E8%B4%B4%E4%B8%AA%E2%80%9C%E5%B0%8F%E5%9C%86%E7%89%87%E2%80%9D%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：在胳膊上贴个“小圆片”火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9C%A8%E8%83%B3%E8%86%8A%E4%B8%8A%E8%B4%B4%E4%B8%AA%E2%80%9C%E5%B0%8F%E5%9C%86%E7%89%87%E2%80%9D%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261125-meme-2",
              "title": "培养更多高技能人才和大国工匠",
              "desc": "来自百度热搜的热点：培养更多高技能人才和大国工匠。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "培养更多高技能人才和大国工匠",
                  "url": "https://m.baidu.com/s?word=%E5%9F%B9%E5%85%BB%E6%9B%B4%E5%A4%9A%E9%AB%98%E6%8A%80%E8%83%BD%E4%BA%BA%E6%89%8D%E5%92%8C%E5%A4%A7%E5%9B%BD%E5%B7%A5%E5%8C%A0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：培养更多高技能人才和大国工匠",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9F%B9%E5%85%BB%E6%9B%B4%E5%A4%9A%E9%AB%98%E6%8A%80%E8%83%BD%E4%BA%BA%E6%89%8D%E5%92%8C%E5%A4%A7%E5%9B%BD%E5%B7%A5%E5%8C%A0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：培养更多高技能人才和大国工匠",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9F%B9%E5%85%BB%E6%9B%B4%E5%A4%9A%E9%AB%98%E6%8A%80%E8%83%BD%E4%BA%BA%E6%89%8D%E5%92%8C%E5%A4%A7%E5%9B%BD%E5%B7%A5%E5%8C%A0"
                }
              ]
            },
            {
              "id": "20261125-meme-3",
              "title": "AI 短剧《丑狐》爆火后引发大量讨论，它能戳中观众的核心原因是什么？",
              "desc": "继《持械入宋》之后，又一部AI短剧《丑狐》爆火出圈。该剧改编自《聊斋志异》，共8集，总时长不到50分钟，由创作者“夜梦人”一人完成全流程。据公开报道，该剧首集上线3天全网播放量即突破1亿。 记者在红果平台看到，该剧热度已突破5000万，目前。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "AI 短剧《丑狐》爆火后引发大量讨论，它能戳中观众的核心原因是什么？",
                  "url": "https://www.zhihu.com/question/2108451365806776800"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：AI 短剧《丑狐》爆火后引发大量讨论，它",
                  "url": "https://www.zhihu.com/search?type=content&q=AI%20%E7%9F%AD%E5%89%A7%E3%80%8A%E4%B8%91%E7%8B%90%E3%80%8B%E7%88%86%E7%81%AB%E5%90%8E%E5%BC%95%E5%8F%91%E5%A4%A7%E9%87%8F%E8%AE%A8%E8%AE%BA%20%E5%AE%83%E8%83%BD%E6%88%B3%E4%B8%AD%E8%A7%82"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：AI 短剧《丑狐》爆火后引发大量讨论，它",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=AI%20%E7%9F%AD%E5%89%A7%E3%80%8A%E4%B8%91%E7%8B%90%E3%80%8B%E7%88%86%E7%81%AB%E5%90%8E%E5%BC%95%E5%8F%91%E5%A4%A7%E9%87%8F%E8%AE%A8%E8%AE%BA%20%E5%AE%83%E8%83%BD%E6%88%B3%E4%B8%AD%E8%A7%82"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261125-edu-1",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            },
            {
              "id": "20261125-edu-2",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            },
            {
              "id": "20261125-edu-3",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261125-house-1",
              "title": "学位占用：成交记录里「三年级」「六年级」是什么意思",
              "desc": "德胜成交明细中每套都标注「X 年级」，指原业主孩子的学位占用状态——西城小学六年一学位、初中三年一学位。占用中的房子，你家孩子上学时学位可能已被锁，买前必须与业主书面确认并到社区核实。",
              "take": "这是学区房交易里最大的暗雷，宁可多花一周核实，也别赌口头承诺。",
              "tags": [
                "学位占用",
                "避坑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：学区房 学位占用 核实",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A6%E5%8C%BA%E6%88%BF%20%E5%AD%A6%E4%BD%8D%E5%8D%A0%E7%94%A8%20%E6%A0%B8%E5%AE%9E"
                }
              ]
            },
            {
              "id": "20261125-house-2",
              "title": "人定湖西里：半地下 5.95 万/㎡，便宜都是有理由的",
              "desc": "63.68㎡ 两居成交 378.8 万、单价 5.95 万，是当周全片区最低——因为它是 -1 层。德胜 10 月 34 套成交里顶层 9 套、一层 2 套、半地下 1 套，接近三分之一是「折价房」。",
              "take": "顶层一层不是禁区，但必须想清楚为什么买它、将来卖给谁。",
              "tags": [
                "楼层折价"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：人定湖西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%BA%E5%AE%9A%E6%B9%96%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261125-house-3",
              "title": "议价攻略：在德胜从 -7% 开始谈",
              "desc": "10 月德胜 108 套成交里 99% 低于挂牌价，平均折价 7.2%、中位数 6.4%，平均每套让出约 67 万；高总价盘（阳光丽景均折 10.8%）让利空间更大。另有成交附带「免费住一年」等条件，租金也是钱。",
              "take": "挂牌价只是起点不是答案；谈价同时把「免费住」这类隐性让利也算进去。",
              "tags": [
                "议价策略"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-24",
      "weekday": "周二",
      "issue": 10,
      "updatedAt": "2026-11-24 01:02",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261124-ai-1",
              "title": "马斯克承认 AI 研发落后对手：出租 SpaceXSI 算力比自研 Grok 更赚钱",
              "desc": "IT之家 11 月 24 日消息，据《纽约时报》当地时间 11 月 23 日报道，SpaceX 首席执行官埃隆・马斯克近日向员工表示，公司在人工智能（AI）研发方面正落后于 Anthropic、OpenAI 等竞争对手，因此，与其将数据中心。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "马斯克承认 AI 研发落后对手：出租 SpaceXSI 算力比自研 Grok 更",
                  "url": "https://www.ithome.com/1/031/246.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：马斯克承认 AI 研发落后对手：出租 S",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%A9%AC%E6%96%AF%E5%85%8B%E6%89%BF%E8%AE%A4%20AI%20%E7%A0%94%E5%8F%91%E8%90%BD%E5%90%8E%E5%AF%B9%E6%89%8B%EF%BC%9A%E5%87%BA%E7%A7%9F%20Space"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：马斯克承认 AI 研发落后对手：出租 S",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%A9%AC%E6%96%AF%E5%85%8B%E6%89%BF%E8%AE%A4%20AI%20%E7%A0%94%E5%8F%91%E8%90%BD%E5%90%8E%E5%AF%B9%E6%89%8B%EF%BC%9A%E5%87%BA%E7%A7%9F%20Space"
                }
              ]
            },
            {
              "id": "20261124-ai-2",
              "title": "蚂蚁阿福同款大模型宣布开源，全球医生一台电脑就能解锁专业医疗 AI 能力",
              "desc": "来自量子位的热点：蚂蚁阿福同款大模型宣布开源，全球医生一台电脑就能解锁专业医疗 AI 能力。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "蚂蚁阿福同款大模型宣布开源，全球医生一台电脑就能解锁专业医疗 AI 能力",
                  "url": "https://www.qbitai.com/2026/11/511998.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：蚂蚁阿福同款大模型宣布开源，全球医生一台",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%9A%82%E8%9A%81%E9%98%BF%E7%A6%8F%E5%90%8C%E6%AC%BE%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%AE%A3%E5%B8%83%E5%BC%80%E6%BA%90%20%E5%85%A8%E7%90%83%E5%8C%BB%E7%94%9F%E4%B8%80%E5%8F%B0%E7%94%B5%E8%84%91%E5%B0%B1%E8%83%BD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：蚂蚁阿福同款大模型宣布开源，全球医生一台",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%9A%82%E8%9A%81%E9%98%BF%E7%A6%8F%E5%90%8C%E6%AC%BE%E5%A4%A7%E6%A8%A1%E5%9E%8B%E5%AE%A3%E5%B8%83%E5%BC%80%E6%BA%90%20%E5%85%A8%E7%90%83%E5%8C%BB%E7%94%9F%E4%B8%80%E5%8F%B0%E7%94%B5%E8%84%91%E5%B0%B1%E8%83%BD"
                }
              ]
            },
            {
              "id": "20261124-ai-3",
              "title": "亚太经合组织深圳会议蕴含深刻启迪",
              "desc": "来自百度热搜的热点：亚太经合组织深圳会议蕴含深刻启迪。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "亚太经合组织深圳会议蕴含深刻启迪",
                  "url": "https://m.baidu.com/s?word=%E4%BA%9A%E5%A4%AA%E7%BB%8F%E5%90%88%E7%BB%84%E7%BB%87%E6%B7%B1%E5%9C%B3%E4%BC%9A%E8%AE%AE%E8%95%B4%E5%90%AB%E6%B7%B1%E5%88%BB%E5%90%AF%E8%BF%AA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：亚太经合组织深圳会议蕴含深刻启迪",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%9A%E5%A4%AA%E7%BB%8F%E5%90%88%E7%BB%84%E7%BB%87%E6%B7%B1%E5%9C%B3%E4%BC%9A%E8%AE%AE%E8%95%B4%E5%90%AB%E6%B7%B1%E5%88%BB%E5%90%AF%E8%BF%AA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：亚太经合组织深圳会议蕴含深刻启迪",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%9A%E5%A4%AA%E7%BB%8F%E5%90%88%E7%BB%84%E7%BB%87%E6%B7%B1%E5%9C%B3%E4%BC%9A%E8%AE%AE%E8%95%B4%E5%90%AB%E6%B7%B1%E5%88%BB%E5%90%AF%E8%BF%AA"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261124-social-1",
              "title": "探秘中国高铁的强大“内核”",
              "desc": "来自百度热搜的热点：探秘中国高铁的强大“内核”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "探秘中国高铁的强大“内核”",
                  "url": "https://m.baidu.com/s?word=%E6%8E%A2%E7%A7%98%E4%B8%AD%E5%9B%BD%E9%AB%98%E9%93%81%E7%9A%84%E5%BC%BA%E5%A4%A7%E2%80%9C%E5%86%85%E6%A0%B8%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：探秘中国高铁的强大“内核”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%8E%A2%E7%A7%98%E4%B8%AD%E5%9B%BD%E9%AB%98%E9%93%81%E7%9A%84%E5%BC%BA%E5%A4%A7%E2%80%9C%E5%86%85%E6%A0%B8%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：探秘中国高铁的强大“内核”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%8E%A2%E7%A7%98%E4%B8%AD%E5%9B%BD%E9%AB%98%E9%93%81%E7%9A%84%E5%BC%BA%E5%A4%A7%E2%80%9C%E5%86%85%E6%A0%B8%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261124-social-2",
              "title": "关乎“养老钱” 人社部公开征求意见",
              "desc": "来自百度热搜的热点：关乎“养老钱” 人社部公开征求意见。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "关乎“养老钱” 人社部公开征求意见",
                  "url": "https://m.baidu.com/s?word=%E5%85%B3%E4%B9%8E%E2%80%9C%E5%85%BB%E8%80%81%E9%92%B1%E2%80%9D+%E4%BA%BA%E7%A4%BE%E9%83%A8%E5%85%AC%E5%BC%80%E5%BE%81%E6%B1%82%E6%84%8F%E8%A7%81&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：关乎“养老钱” 人社部公开征求意见",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%B3%E4%B9%8E%E2%80%9C%E5%85%BB%E8%80%81%E9%92%B1%E2%80%9D%20%E4%BA%BA%E7%A4%BE%E9%83%A8%E5%85%AC%E5%BC%80%E5%BE%81%E6%B1%82%E6%84%8F%E8%A7%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：关乎“养老钱” 人社部公开征求意见",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%B3%E4%B9%8E%E2%80%9C%E5%85%BB%E8%80%81%E9%92%B1%E2%80%9D%20%E4%BA%BA%E7%A4%BE%E9%83%A8%E5%85%AC%E5%BC%80%E5%BE%81%E6%B1%82%E6%84%8F%E8%A7%81"
                }
              ]
            },
            {
              "id": "20261124-social-3",
              "title": "中方就以总理等被发逮捕令表态",
              "desc": "来自百度热搜的热点：中方就以总理等被发逮捕令表态。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中方就以总理等被发逮捕令表态",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E6%96%B9%E5%B0%B1%E4%BB%A5%E6%80%BB%E7%90%86%E7%AD%89%E8%A2%AB%E5%8F%91%E9%80%AE%E6%8D%95%E4%BB%A4%E8%A1%A8%E6%80%81&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中方就以总理等被发逮捕令表态",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E6%96%B9%E5%B0%B1%E4%BB%A5%E6%80%BB%E7%90%86%E7%AD%89%E8%A2%AB%E5%8F%91%E9%80%AE%E6%8D%95%E4%BB%A4%E8%A1%A8%E6%80%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中方就以总理等被发逮捕令表态",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E6%96%B9%E5%B0%B1%E4%BB%A5%E6%80%BB%E7%90%86%E7%AD%89%E8%A2%AB%E5%8F%91%E9%80%AE%E6%8D%95%E4%BB%A4%E8%A1%A8%E6%80%81"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261124-meme-1",
              "title": "孩子放学后跟我说「妈妈，今天班主任又发火了，在班里骂我们班考得真差，丢人」，你怎么回答？",
              "desc": "如果是你家孩子，你怎么回答呢？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "孩子放学后跟我说「妈妈，今天班主任又发火了，在班里骂我们班考得真差，丢人」，你怎",
                  "url": "https://www.zhihu.com/question/2106763437380523300"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：孩子放学后跟我说「妈妈，今天班主任又发火",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%AD%A9%E5%AD%90%E6%94%BE%E5%AD%A6%E5%90%8E%E8%B7%9F%E6%88%91%E8%AF%B4%E3%80%8C%E5%A6%88%E5%A6%88%20%E4%BB%8A%E5%A4%A9%E7%8F%AD%E4%B8%BB%E4%BB%BB%E5%8F%88%E5%8F%91%E7%81%AB%E4%BA%86%20%E5%9C%A8%E7%8F%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：孩子放学后跟我说「妈妈，今天班主任又发火",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%AD%A9%E5%AD%90%E6%94%BE%E5%AD%A6%E5%90%8E%E8%B7%9F%E6%88%91%E8%AF%B4%E3%80%8C%E5%A6%88%E5%A6%88%20%E4%BB%8A%E5%A4%A9%E7%8F%AD%E4%B8%BB%E4%BB%BB%E5%8F%88%E5%8F%91%E7%81%AB%E4%BA%86%20%E5%9C%A8%E7%8F%AD"
                }
              ]
            },
            {
              "id": "20261124-meme-2",
              "title": "U17世界杯小组赛，中国U17男足补时读秒阶段遭绝平，最终2比2摩洛哥，怎样评价本场比赛？",
              "desc": "来自知乎热榜的热点：U17世界杯小组赛，中国U17男足补时读秒阶段遭绝平，最终2比2摩洛哥，怎样评价本场比赛？",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "U17世界杯小组赛，中国U17男足补时读秒阶段遭绝平，最终2比2摩洛哥，怎样评价",
                  "url": "https://www.zhihu.com/question/2108346189238067700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：U17世界杯小组赛，中国U17男足补时读",
                  "url": "https://www.zhihu.com/search?type=content&q=U17%E4%B8%96%E7%95%8C%E6%9D%AF%E5%B0%8F%E7%BB%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BDU17%E7%94%B7%E8%B6%B3%E8%A1%A5%E6%97%B6%E8%AF%BB%E7%A7%92%E9%98%B6%E6%AE%B5%E9%81%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：U17世界杯小组赛，中国U17男足补时读",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=U17%E4%B8%96%E7%95%8C%E6%9D%AF%E5%B0%8F%E7%BB%84%E8%B5%9B%20%E4%B8%AD%E5%9B%BDU17%E7%94%B7%E8%B6%B3%E8%A1%A5%E6%97%B6%E8%AF%BB%E7%A7%92%E9%98%B6%E6%AE%B5%E9%81%AD"
                }
              ]
            },
            {
              "id": "20261124-meme-3",
              "title": "多地景区密集免票",
              "desc": "来自百度热搜的热点：多地景区密集免票。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "多地景区密集免票",
                  "url": "https://m.baidu.com/s?word=%E5%A4%9A%E5%9C%B0%E6%99%AF%E5%8C%BA%E5%AF%86%E9%9B%86%E5%85%8D%E7%A5%A8&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：多地景区密集免票",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%9A%E5%9C%B0%E6%99%AF%E5%8C%BA%E5%AF%86%E9%9B%86%E5%85%8D%E7%A5%A8"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：多地景区密集免票",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%9A%E5%9C%B0%E6%99%AF%E5%8C%BA%E5%AF%86%E9%9B%86%E5%85%8D%E7%A5%A8"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261124-edu-1",
              "title": "初中到高中的通路：西城中考公办普高录取率 93.55%",
              "desc": "2026 年西城约 1.56 万人中考，公办普高录取率 93.55%。德胜学区初中（德胜中学、华夏女中）平均分领跑全区。四中、八中、北师大实验、北师大附中等为头部高中，校额到校比例持续提高。",
              "take": "进了西城初中只是起点，中考才是第一次真正分层，校额到校让普通初中也有通道。",
              "tags": [
                "中考",
                "高中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261124-edu-2",
              "title": "初中新增「三年一学位」：学位记录小学初中分开算",
              "desc": "自 2026 年 5 月起，房产地址用于转学或回西城升初中后，登记当年至初中毕业原则上不再提供转学及回区初中学位。小学「六年一学位」与初中「三年一学位」独立记录、互不干扰。",
              "take": "买二手学区房前要同时查小学和初中的学位占用记录，两个系统是分开的。",
              "tags": [
                "学位政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261124-edu-3",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261124-house-1",
              "title": "税费速查：满五唯一、满二、不满二差多少钱",
              "desc": "德胜成交以满五唯一为主（免增值税与个税）；满二免增值税但有个税（或按原值差额）；不满二增值税+个税都要交，成本可差几十万。央产房还需办上市手续，二类经适房补交土地出让金。",
              "take": "同样总价的两套房，税费差出来的钱够装一整个房子，签前先算税。",
              "tags": [
                "税费"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京 二手房 满五唯一 税费",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%20%E4%BA%8C%E6%89%8B%E6%88%BF%20%E6%BB%A1%E4%BA%94%E5%94%AF%E4%B8%80%20%E7%A8%8E%E8%B4%B9"
                }
              ]
            },
            {
              "id": "20261124-house-2",
              "title": "黄寺大街 24 号院：挂实价的房子谈不动，也最抢手",
              "desc": "60㎡ 挂 539 万成交 528 万，议价仅 2%。10 月成交 4 套。这印证了当前买家的心态：不怕贵，怕不明码标价——虚高挂盘的房子要多挂两三个月再降价，实价房反而成交最快。",
              "take": "反过来用它：挂盘价接近实价的房源，遇到合适的就该果断。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：黄寺大街24号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%BB%84%E5%AF%BA%E5%A4%A7%E8%A1%9724%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261124-house-3",
              "title": "六铺炕一区 / 二区：西师附小划片，「上车票」逻辑的极致",
              "desc": "26.4㎡ 一居成交 425 万、单价 16.1 万/㎡，是当月单价最高——它的逻辑不是每平米值多少，而是 425 万是当周最便宜的上车票。西师附小划片房源本来就少，超小户型是稀有物种。",
              "take": "单价的房价≠房价的贵贱，小户型市场自成一套定价体系。",
              "tags": [
                "西师附小",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：六铺炕二区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%85%AD%E9%93%BA%E7%82%95%E4%BA%8C%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-23",
      "weekday": "周一",
      "issue": 9,
      "updatedAt": "2026-11-23 01:02",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261123-ai-1",
              "title": "签约后也能涨价：消息称 AI 服务器厂商交付前提价，涨幅最高达 45%",
              "desc": "IT之家 11 月 22 日消息，据金融时报报道，随着人工智能基础设施成本飙升并向下游客户传导，销售数据中心设备的科技公司正在与买家签署合同数月后，大幅上调搭载英伟达芯片的人工智能服务器价格。 包括戴尔、慧与科技（HPE）、联想和超微电脑（。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "签约后也能涨价：消息称 AI 服务器厂商交付前提价，涨幅最高达 45%",
                  "url": "https://www.ithome.com/1/030/713.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：签约后也能涨价：消息称 AI 服务器厂商",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%AD%BE%E7%BA%A6%E5%90%8E%E4%B9%9F%E8%83%BD%E6%B6%A8%E4%BB%B7%EF%BC%9A%E6%B6%88%E6%81%AF%E7%A7%B0%20AI%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%8E%82%E5%95%86%E4%BA%A4%E4%BB%98%E5%89%8D%E6%8F%90"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：签约后也能涨价：消息称 AI 服务器厂商",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%AD%BE%E7%BA%A6%E5%90%8E%E4%B9%9F%E8%83%BD%E6%B6%A8%E4%BB%B7%EF%BC%9A%E6%B6%88%E6%81%AF%E7%A7%B0%20AI%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%8E%82%E5%95%86%E4%BA%A4%E4%BB%98%E5%89%8D%E6%8F%90"
                }
              ]
            },
            {
              "id": "20261123-ai-2",
              "title": "灵掌机器人太空灵巧手亮相世界智能制造博览会",
              "desc": "11月19日至21日，第十一届世界智能制造博览会（以下简称“智博会”）在南京国际博览中心举办。无锡灵掌机器人科技有限公司（以下简称“灵掌机器人”）携全系列共9款灵巧手产品参展，重点展示了灵巧手在工业制造、太空任务、特种作业、科研与人形机器人。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "灵掌机器人太空灵巧手亮相世界智能制造博览会",
                  "url": "https://www.leiphone.com/category/industrynews/leaIWtsEkg58zaCy.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：灵掌机器人太空灵巧手亮相世界智能制造博览",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%81%B5%E6%8E%8C%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%A4%AA%E7%A9%BA%E7%81%B5%E5%B7%A7%E6%89%8B%E4%BA%AE%E7%9B%B8%E4%B8%96%E7%95%8C%E6%99%BA%E8%83%BD%E5%88%B6%E9%80%A0%E5%8D%9A%E8%A7%88%E4%BC%9A"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：灵掌机器人太空灵巧手亮相世界智能制造博览",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%81%B5%E6%8E%8C%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%A4%AA%E7%A9%BA%E7%81%B5%E5%B7%A7%E6%89%8B%E4%BA%AE%E7%9B%B8%E4%B8%96%E7%95%8C%E6%99%BA%E8%83%BD%E5%88%B6%E9%80%A0%E5%8D%9A%E8%A7%88%E4%BC%9A"
                }
              ]
            },
            {
              "id": "20261123-ai-3",
              "title": "三个时间坐标 读懂APEC“中国年”",
              "desc": "来自百度热搜的热点：三个时间坐标 读懂APEC“中国年”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "三个时间坐标 读懂APEC“中国年”",
                  "url": "https://m.baidu.com/s?word=%E4%B8%89%E4%B8%AA%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87+%E8%AF%BB%E6%87%82APEC%E2%80%9C%E4%B8%AD%E5%9B%BD%E5%B9%B4%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：三个时间坐标 读懂APEC“中国年”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%89%E4%B8%AA%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87%20%E8%AF%BB%E6%87%82APEC%E2%80%9C%E4%B8%AD%E5%9B%BD%E5%B9%B4%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：三个时间坐标 读懂APEC“中国年”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%89%E4%B8%AA%E6%97%B6%E9%97%B4%E5%9D%90%E6%A0%87%20%E8%AF%BB%E6%87%82APEC%E2%80%9C%E4%B8%AD%E5%9B%BD%E5%B9%B4%E2%80%9D"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261123-social-1",
              "title": "赖清德沈伯洋穿日本祭祀服造势引公愤",
              "desc": "来自百度热搜的热点：赖清德沈伯洋穿日本祭祀服造势引公愤。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "赖清德沈伯洋穿日本祭祀服造势引公愤",
                  "url": "https://m.baidu.com/s?word=%E8%B5%96%E6%B8%85%E5%BE%B7%E6%B2%88%E4%BC%AF%E6%B4%8B%E7%A9%BF%E6%97%A5%E6%9C%AC%E7%A5%AD%E7%A5%80%E6%9C%8D%E9%80%A0%E5%8A%BF%E5%BC%95%E5%85%AC%E6%84%A4&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：赖清德沈伯洋穿日本祭祀服造势引公愤",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B5%96%E6%B8%85%E5%BE%B7%E6%B2%88%E4%BC%AF%E6%B4%8B%E7%A9%BF%E6%97%A5%E6%9C%AC%E7%A5%AD%E7%A5%80%E6%9C%8D%E9%80%A0%E5%8A%BF%E5%BC%95%E5%85%AC%E6%84%A4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：赖清德沈伯洋穿日本祭祀服造势引公愤",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B5%96%E6%B8%85%E5%BE%B7%E6%B2%88%E4%BC%AF%E6%B4%8B%E7%A9%BF%E6%97%A5%E6%9C%AC%E7%A5%AD%E7%A5%80%E6%9C%8D%E9%80%A0%E5%8A%BF%E5%BC%95%E5%85%AC%E6%84%A4"
                }
              ]
            },
            {
              "id": "20261123-social-2",
              "title": "智能穿戴打开消费新空间",
              "desc": "来自百度热搜的热点：智能穿戴打开消费新空间。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "智能穿戴打开消费新空间",
                  "url": "https://m.baidu.com/s?word=%E6%99%BA%E8%83%BD%E7%A9%BF%E6%88%B4%E6%89%93%E5%BC%80%E6%B6%88%E8%B4%B9%E6%96%B0%E7%A9%BA%E9%97%B4&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：智能穿戴打开消费新空间",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%99%BA%E8%83%BD%E7%A9%BF%E6%88%B4%E6%89%93%E5%BC%80%E6%B6%88%E8%B4%B9%E6%96%B0%E7%A9%BA%E9%97%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：智能穿戴打开消费新空间",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%99%BA%E8%83%BD%E7%A9%BF%E6%88%B4%E6%89%93%E5%BC%80%E6%B6%88%E8%B4%B9%E6%96%B0%E7%A9%BA%E9%97%B4"
                }
              ]
            },
            {
              "id": "20261123-social-3",
              "title": "上交所、深交所、北交所打出重磅组合拳",
              "desc": "来自百度热搜的热点：上交所、深交所、北交所打出重磅组合拳。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "上交所、深交所、北交所打出重磅组合拳",
                  "url": "https://m.baidu.com/s?word=%E4%B8%8A%E4%BA%A4%E6%89%80%E3%80%81%E6%B7%B1%E4%BA%A4%E6%89%80%E3%80%81%E5%8C%97%E4%BA%A4%E6%89%80%E6%89%93%E5%87%BA%E9%87%8D%E7%A3%85%E7%BB%84%E5%90%88%E6%8B%B3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：上交所、深交所、北交所打出重磅组合拳",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%8A%E4%BA%A4%E6%89%80%E3%80%81%E6%B7%B1%E4%BA%A4%E6%89%80%E3%80%81%E5%8C%97%E4%BA%A4%E6%89%80%E6%89%93%E5%87%BA%E9%87%8D%E7%A3%85%E7%BB%84%E5%90%88%E6%8B%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：上交所、深交所、北交所打出重磅组合拳",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%8A%E4%BA%A4%E6%89%80%E3%80%81%E6%B7%B1%E4%BA%A4%E6%89%80%E3%80%81%E5%8C%97%E4%BA%A4%E6%89%80%E6%89%93%E5%87%BA%E9%87%8D%E7%A3%85%E7%BB%84%E5%90%88%E6%8B%B3"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261123-meme-1",
              "title": "日本网友对比石破茂与高市APEC表现",
              "desc": "来自百度热搜的热点：日本网友对比石破茂与高市APEC表现。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "日本网友对比石破茂与高市APEC表现",
                  "url": "https://m.baidu.com/s?word=%E6%97%A5%E6%9C%AC%E7%BD%91%E5%8F%8B%E5%AF%B9%E6%AF%94%E7%9F%B3%E7%A0%B4%E8%8C%82%E4%B8%8E%E9%AB%98%E5%B8%82APEC%E8%A1%A8%E7%8E%B0&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：日本网友对比石破茂与高市APEC表现",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%97%A5%E6%9C%AC%E7%BD%91%E5%8F%8B%E5%AF%B9%E6%AF%94%E7%9F%B3%E7%A0%B4%E8%8C%82%E4%B8%8E%E9%AB%98%E5%B8%82APEC%E8%A1%A8%E7%8E%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：日本网友对比石破茂与高市APEC表现",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%97%A5%E6%9C%AC%E7%BD%91%E5%8F%8B%E5%AF%B9%E6%AF%94%E7%9F%B3%E7%A0%B4%E8%8C%82%E4%B8%8E%E9%AB%98%E5%B8%82APEC%E8%A1%A8%E7%8E%B0"
                }
              ]
            },
            {
              "id": "20261123-meme-2",
              "title": "方力申耗时 8 小时 37 分 24 秒从香港游到澳门破吉尼斯纪录，完成这样的挑战难度有多大",
              "desc": "据报道，21日，方力申耗时8小时37分24秒从香港游到澳门，刷新“香港至澳门游泳用时最短（男性）”的吉尼斯世界纪录。他又紧接着登台演出，结束后他表示其实身体已经发出预警，在水里时冷得差点撑不住。 另外，方力申回应二胎是儿子，称原以为这胎会再。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "方力申耗时 8 小时 37 分 24 秒从香港游到澳门破吉尼斯纪录，完成这样的挑",
                  "url": "https://www.zhihu.com/question/2107848989819326700"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：方力申耗时 8 小时 37 分 24 秒",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%B9%E5%8A%9B%E7%94%B3%E8%80%97%E6%97%B6%208%20%E5%B0%8F%E6%97%B6%2037%20%E5%88%86%2024%20%E7%A7%92%E4%BB%8E%E9%A6%99%E6%B8%AF%E6%B8%B8"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：方力申耗时 8 小时 37 分 24 秒",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%B9%E5%8A%9B%E7%94%B3%E8%80%97%E6%97%B6%208%20%E5%B0%8F%E6%97%B6%2037%20%E5%88%86%2024%20%E7%A7%92%E4%BB%8E%E9%A6%99%E6%B8%AF%E6%B8%B8"
                }
              ]
            },
            {
              "id": "20261123-meme-3",
              "title": "八马茶业回应被暂停全军采购资格",
              "desc": "来自百度热搜的热点：八马茶业回应被暂停全军采购资格。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "八马茶业回应被暂停全军采购资格",
                  "url": "https://m.baidu.com/s?word=%E5%85%AB%E9%A9%AC%E8%8C%B6%E4%B8%9A%E5%9B%9E%E5%BA%94%E8%A2%AB%E6%9A%82%E5%81%9C%E5%85%A8%E5%86%9B%E9%87%87%E8%B4%AD%E8%B5%84%E6%A0%BC&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：八马茶业回应被暂停全军采购资格",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%85%AB%E9%A9%AC%E8%8C%B6%E4%B8%9A%E5%9B%9E%E5%BA%94%E8%A2%AB%E6%9A%82%E5%81%9C%E5%85%A8%E5%86%9B%E9%87%87%E8%B4%AD%E8%B5%84%E6%A0%BC"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：八马茶业回应被暂停全军采购资格",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%85%AB%E9%A9%AC%E8%8C%B6%E4%B8%9A%E5%9B%9E%E5%BA%94%E8%A2%AB%E6%9A%82%E5%81%9C%E5%85%A8%E5%86%9B%E9%87%87%E8%B4%AD%E8%B5%84%E6%A0%BC"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261123-edu-1",
              "title": "集团化与「0.5+3」：贯通培养正在改变升学打法",
              "desc": "北京推动教育集团贯通：集团内直升（0.5+3、1+3 项目）可提前锁定高中资源，名额逐年扩容。择校时「选集团」与「选学区」成为两条并行路线，集团内初中往往有隐性升学优势。",
              "take": "看一所初中别只看派位名单，它属于哪个教育集团，同样影响三年后的去向。",
              "tags": [
                "中考",
                "集团化"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261123-edu-2",
              "title": "学区派位是兜底批次：学区内初中必须全部填满",
              "desc": "前面所有途径都没录取的孩子，最终按学区派位入学，且必须把学区内所有初中不重不漏填满才能提交，否则视为按系统默认顺序随机派位。志愿顺序按真实意愿排，最后一志愿放门槛较低的学校。",
              "take": "兜底批次也有策略：填满且排好序，才不会被调剂到不想要的学校。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261123-edu-3",
              "title": "学区登记入学：420 人的「提前下车」通道",
              "desc": "在学区内选一所对口初中（三中、七中、三十九中、五十六中等 14 所）自愿登记，报名不超过计划就直接录取。2026 年总计划 420 人。适合想提前锁定中段校、结束小升初焦虑的家庭。",
              "take": "不求顶尖、求确定的家庭，可以在这一批次提前下车。",
              "tags": [
                "小升初",
                "学区登记"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261123-house-1",
              "title": "户型结构：两居是德胜主力，三居改善行情开始回暖",
              "desc": "10 月德胜成交：两居 59 套占近半（10.09 万/㎡），一居 28 套单价最硬（12.01 万/㎡），三居 33 套且单价环比上涨 0.2 万——改善客户入场，大三居行情回暖，四居成交极少、波动大。",
              "take": "改善买三居正在变得有议价筹码：供应增多、行情刚抬头、卖家在让价。",
              "tags": [
                "户型选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            },
            {
              "id": "20261123-house-2",
              "title": "马甸南村：月成交 10 套的老盘，议价空间典型案例",
              "desc": "10 月成交 10 套，76.6㎡ 三居从挂牌 795 万谈到 681 万（议价 14.3%）。1985-89 年楼龄，南北两居三居为主。议价率高的房子多半一开始就挂高了，谈价空间要按挂牌价的虚高程度算。",
              "take": "在德胜没有「按挂牌价成交」的默认选项，平均折价 7-8% 是常态。",
              "tags": [
                "议价案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：马甸南村",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%A9%AC%E7%94%B8%E5%8D%97%E6%9D%91/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261123-house-3",
              "title": "新外大街甲 8 号院：央产房集中，也是高折价警示区",
              "desc": "1979-92 年央产房社区，62-87㎡ 南北户型 10.3-11.4 万/㎡。10 月曾出现 81.5㎡ 从 910 万砍到 603.6 万成交（折价 33.7%）的极端个案——反常低价背后往往有硬伤（楼层、学位、抵押、户型）。",
              "take": "占坑心态捡漏之前，先把产权、抵押、学位占用三件事查透。",
              "tags": [
                "央产房",
                "风险案例"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新外大街甲8号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E5%A4%96%E5%A4%A7%E8%A1%97%E7%94%B28%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-22",
      "weekday": "周日",
      "issue": 8,
      "updatedAt": "2026-11-22 00:59",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261122-ai-1",
              "title": "华中科技大学与阿里巴巴联合成立 AI 前沿安全研究中心，课题覆盖大模型安全攻防等",
              "desc": "IT之家 11 月 21 日消息，华中科技大学与阿里巴巴集团于 11 月 18 日签署合作协议，聚焦 AI 安全共建“智能攻防与前沿安全联合研究中心”，首批启动 9 个课题。 IT之家获悉，联合研究中心首批启动的 9 个课题，覆盖 大模型安。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "华中科技大学与阿里巴巴联合成立 AI 前沿安全研究中心，课题覆盖大模型安全攻防等",
                  "url": "https://www.ithome.com/1/030/423.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：华中科技大学与阿里巴巴联合成立 AI 前",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%8E%E4%B8%AD%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E4%B8%8E%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E8%81%94%E5%90%88%E6%88%90%E7%AB%8B%20AI%20%E5%89%8D%E6%B2%BF%E5%AE%89%E5%85%A8%E7%A0%94"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：华中科技大学与阿里巴巴联合成立 AI 前",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%8E%E4%B8%AD%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E4%B8%8E%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E8%81%94%E5%90%88%E6%88%90%E7%AB%8B%20AI%20%E5%89%8D%E6%B2%BF%E5%AE%89%E5%85%A8%E7%A0%94"
                }
              ]
            },
            {
              "id": "20261122-ai-2",
              "title": "GPT-6.2 Astra再次暴击具身模型：16项任务成功率较GPT-6 Astra翻倍",
              "desc": "来自量子位的热点：GPT-6.2 Astra再次暴击具身模型：16项任务成功率较GPT-6 Astra翻倍。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "GPT-6.2 Astra再次暴击具身模型：16项任务成功率较GPT-6 Ast",
                  "url": "https://www.qbitai.com/2026/11/511779.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：GPT-6.2 Astra再次暴击具身模",
                  "url": "https://www.zhihu.com/search?type=content&q=GPT-6.2%20Astra%E5%86%8D%E6%AC%A1%E6%9A%B4%E5%87%BB%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%EF%BC%9A16"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：GPT-6.2 Astra再次暴击具身模",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=GPT-6.2%20Astra%E5%86%8D%E6%AC%A1%E6%9A%B4%E5%87%BB%E5%85%B7%E8%BA%AB%E6%A8%A1%E5%9E%8B%EF%BC%9A16"
                }
              ]
            },
            {
              "id": "20261122-ai-3",
              "title": "当 Kling Image 4.0 自己出设计方案，生图的门槛又变了！",
              "desc": "过去几年，AI 生图模型在真实感、分辨率和光影表现上不断刷新人们的认知。但当这些图片真正被用于海报、广告这些商业场景时仍会面临文字能否准确呈现、局部修改是否能保留原有设计等问题。 这些看似不起眼的要求，至今仍是图像模型的难题。（雷峰网） 今。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "当 Kling Image 4.0 自己出设计方案，生图的门槛又变了！",
                  "url": "https://www.leiphone.com/category/yanxishe/zjw3hyGGqzhBaPj7.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：当 Kling Image 4.0 自己",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BD%93%20Kling%20Image%204.0%20%E8%87%AA%E5%B7%B1%E5%87%BA%E8%AE%BE%E8%AE%A1%E6%96%B9"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：当 Kling Image 4.0 自己",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BD%93%20Kling%20Image%204.0%20%E8%87%AA%E5%B7%B1%E5%87%BA%E8%AE%BE%E8%AE%A1%E6%96%B9"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261122-social-1",
              "title": "看五十年的中国就来深圳",
              "desc": "来自百度热搜的热点：看五十年的中国就来深圳。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "看五十年的中国就来深圳",
                  "url": "https://m.baidu.com/s?word=%E7%9C%8B%E4%BA%94%E5%8D%81%E5%B9%B4%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%B0%B1%E6%9D%A5%E6%B7%B1%E5%9C%B3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：看五十年的中国就来深圳",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%9C%8B%E4%BA%94%E5%8D%81%E5%B9%B4%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%B0%B1%E6%9D%A5%E6%B7%B1%E5%9C%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：看五十年的中国就来深圳",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%9C%8B%E4%BA%94%E5%8D%81%E5%B9%B4%E7%9A%84%E4%B8%AD%E5%9B%BD%E5%B0%B1%E6%9D%A5%E6%B7%B1%E5%9C%B3"
                }
              ]
            },
            {
              "id": "20261122-social-2",
              "title": "央视揭秘网络女主播真实生态",
              "desc": "来自百度热搜的热点：央视揭秘网络女主播真实生态。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "央视揭秘网络女主播真实生态",
                  "url": "https://m.baidu.com/s?word=%E5%A4%AE%E8%A7%86%E6%8F%AD%E7%A7%98%E7%BD%91%E7%BB%9C%E5%A5%B3%E4%B8%BB%E6%92%AD%E7%9C%9F%E5%AE%9E%E7%94%9F%E6%80%81&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：央视揭秘网络女主播真实生态",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%AE%E8%A7%86%E6%8F%AD%E7%A7%98%E7%BD%91%E7%BB%9C%E5%A5%B3%E4%B8%BB%E6%92%AD%E7%9C%9F%E5%AE%9E%E7%94%9F%E6%80%81"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：央视揭秘网络女主播真实生态",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%AE%E8%A7%86%E6%8F%AD%E7%A7%98%E7%BD%91%E7%BB%9C%E5%A5%B3%E4%B8%BB%E6%92%AD%E7%9C%9F%E5%AE%9E%E7%94%9F%E6%80%81"
                }
              ]
            },
            {
              "id": "20261122-social-3",
              "title": "“深圳展望”为何成APEC新的里程碑",
              "desc": "来自百度热搜的热点：“深圳展望”为何成APEC新的里程碑。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“深圳展望”为何成APEC新的里程碑",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E6%B7%B1%E5%9C%B3%E5%B1%95%E6%9C%9B%E2%80%9D%E4%B8%BA%E4%BD%95%E6%88%90APEC%E6%96%B0%E7%9A%84%E9%87%8C%E7%A8%8B%E7%A2%91&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“深圳展望”为何成APEC新的里程碑",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E6%B7%B1%E5%9C%B3%E5%B1%95%E6%9C%9B%E2%80%9D%E4%B8%BA%E4%BD%95%E6%88%90APEC%E6%96%B0%E7%9A%84%E9%87%8C%E7%A8%8B%E7%A2%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“深圳展望”为何成APEC新的里程碑",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E6%B7%B1%E5%9C%B3%E5%B1%95%E6%9C%9B%E2%80%9D%E4%B8%BA%E4%BD%95%E6%88%90APEC%E6%96%B0%E7%9A%84%E9%87%8C%E7%A8%8B%E7%A2%91"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261122-meme-1",
              "title": "《GTA 6》火了 游戏主机也涨疯了",
              "desc": "来自百度热搜的热点：《GTA 6》火了 游戏主机也涨疯了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "《GTA 6》火了 游戏主机也涨疯了",
                  "url": "https://m.baidu.com/s?word=%E3%80%8AGTA+6%E3%80%8B%E7%81%AB%E4%BA%86+%E6%B8%B8%E6%88%8F%E4%B8%BB%E6%9C%BA%E4%B9%9F%E6%B6%A8%E7%96%AF%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：《GTA 6》火了 游戏主机也涨疯了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8AGTA%206%E3%80%8B%E7%81%AB%E4%BA%86%20%E6%B8%B8%E6%88%8F%E4%B8%BB%E6%9C%BA%E4%B9%9F%E6%B6%A8%E7%96%AF%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：《GTA 6》火了 游戏主机也涨疯了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8AGTA%206%E3%80%8B%E7%81%AB%E4%BA%86%20%E6%B8%B8%E6%88%8F%E4%B8%BB%E6%9C%BA%E4%B9%9F%E6%B6%A8%E7%96%AF%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261122-meme-2",
              "title": "网友称零跑A10装啤酒致后备厢储物盒脱落，客服称未接到反馈，具体是怎么回事？储物盒能如何规避",
              "desc": "拉几箱啤酒，就把汽车后备厢压得露了底？11月19日晚，一段疑似零跑A10后备厢储物盒脱落的视频在网络流传。视频中，一辆汽车车尾下方的黑色箱状部件明显下垂，车后地面上还放着一箱啤酒。有网友称，车辆装载啤酒后出现了这一情况。新黄河记者获得的这段。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友称零跑A10装啤酒致后备厢储物盒脱落，客服称未接到反馈，具体是怎么回事？储物",
                  "url": "https://www.zhihu.com/question/2107047283686691600"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友称零跑A10装啤酒致后备厢储物盒脱落",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E7%A7%B0%E9%9B%B6%E8%B7%91A10%E8%A3%85%E5%95%A4%E9%85%92%E8%87%B4%E5%90%8E%E5%A4%87%E5%8E%A2%E5%82%A8%E7%89%A9%E7%9B%92%E8%84%B1%E8%90%BD%20%E5%AE%A2%E6%9C%8D%E7%A7%B0"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友称零跑A10装啤酒致后备厢储物盒脱落",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E7%A7%B0%E9%9B%B6%E8%B7%91A10%E8%A3%85%E5%95%A4%E9%85%92%E8%87%B4%E5%90%8E%E5%A4%87%E5%8E%A2%E5%82%A8%E7%89%A9%E7%9B%92%E8%84%B1%E8%90%BD%20%E5%AE%A2%E6%9C%8D%E7%A7%B0"
                }
              ]
            },
            {
              "id": "20261122-meme-3",
              "title": "网友扫共享单车半小时15元",
              "desc": "来自百度热搜的热点：网友扫共享单车半小时15元。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友扫共享单车半小时15元",
                  "url": "https://m.baidu.com/s?word=%E7%BD%91%E5%8F%8B%E6%89%AB%E5%85%B1%E4%BA%AB%E5%8D%95%E8%BD%A6%E5%8D%8A%E5%B0%8F%E6%97%B615%E5%85%83&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友扫共享单车半小时15元",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E6%89%AB%E5%85%B1%E4%BA%AB%E5%8D%95%E8%BD%A6%E5%8D%8A%E5%B0%8F%E6%97%B615%E5%85%83"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友扫共享单车半小时15元",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E6%89%AB%E5%85%B1%E4%BA%AB%E5%8D%95%E8%BD%A6%E5%8D%8A%E5%B0%8F%E6%97%B615%E5%85%83"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261122-edu-1",
              "title": "幼升小到小升初的完整时间线（西城）",
              "desc": "4 月 30 日前完成毕业生信息核对；5 月 8-14 日受理外区/外省市回西城审核；5 月下旬直升资格认定；5 月 19-21 日一次性填报全部入学意向；6 月完成全区派位等批次；7 月 2 日学区派位录取，7 月上旬发通知书。",
              "take": "西城升学是按月推进的流程战，5 月中下旬的填报窗口错过就只剩兜底。",
              "tags": [
                "时间线"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261122-edu-2",
              "title": "德胜学区初中盘点：无弱校的「第一梯队」学区",
              "desc": "德胜学区初中含四中、八中、十三中、十三分什刹海校区、三帆、三帆裕中、北师大二附中西城实验、西城外国语等。小学端有实验二小德胜校区、育翔、五路通、西师附小、三帆附小，是西城公认顶配学区。",
              "take": "五路通小学所在的德胜学区，兜底校质量全区最高，这是它的底牌。",
              "tags": [
                "德胜学区",
                "初中"
              ],
              "links": [
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城区德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261122-edu-3",
              "title": "西城学区三大梯队：德胜、月坛、金融街居首",
              "desc": "家长圈通行分法：德胜（小学初中双顶配、无弱校）、月坛（初中实力超强）、金融街（直升名额多但有掉坑率）为第一梯队；什刹海、展览路、新街口、陶白为均衡的第二梯队。梯队决定了学区房的价差。",
              "take": "梯队是房价的底层逻辑：德胜贵，贵在「哪所学校都不差」的确定性。",
              "tags": [
                "学区选择"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261122-house-1",
              "title": "总价段分布：500-800 万是德胜的主战场",
              "desc": "10 月成交中 500-800 万占 74%，这就是德胜刚改家庭的主力区间。低于 500 万的多为小面积或特殊房况，高于 900 万的塔尖房源买家池小、去化慢，议价空间反而更大。",
              "take": "你的预算落在主力区间，选择最多、可以慢慢挑；越偏离主力，越要警惕流动性。",
              "tags": [
                "预算规划"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261122-house-2",
              "title": "新风南里：同一小区同一周，单价能差 4.6 万",
              "desc": "10 月同一周内：35.6㎡ 一居成交 486 万（13.65 万/㎡），62.8㎡ 两居成交 567 万（9.03 万/㎡）。小户型的价格按「最低上车门槛」定价，不看每平米值多少，看最少多少钱能进来。",
              "take": "均价是小户型的记分牌——你买大户型，就别被小户型的高单价吓到。",
              "tags": [
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风南里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E5%8D%97%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261122-house-3",
              "title": "裕中西里 / 裕中东里：德胜的成交量发动机",
              "desc": "三帆附小划片，两个小区 10 月各成交 11 套并列第一，单价多在 8-11 万、总价 500-700 万，挂牌量大、流通性最好。80% 直升三帆中学的通路在这两个老院子里兑现得最直接。",
              "take": "预算 600 万上下求直升确定性，这两个盘是绕不开的第一站。",
              "tags": [
                "三帆附小",
                "走量盘"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：裕中西里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E8%A3%95%E4%B8%AD%E8%A5%BF%E9%87%8C/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-21",
      "weekday": "周六",
      "issue": 7,
      "updatedAt": "2026-11-21 01:02",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261121-ai-1",
              "title": "匿名 AI 模型 Gestalt 登顶 Contra 前沿设计榜单：性能远超 Claude ",
              "desc": "IT之家 11 月 21 日消息，Contra Labs 于当地时间 11 月 18 日发布 AI 设计能力评测榜单 Frontier Design Benchmark。 其中，一款代号为 Gestalt、目前处于隐身开发状态（Stealt。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "匿名 AI 模型 Gestalt 登顶 Contra 前沿设计榜单：性能远超 C",
                  "url": "https://www.ithome.com/1/030/291.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：匿名 AI 模型 Gestalt 登顶 ",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%BF%E5%90%8D%20AI%20%E6%A8%A1%E5%9E%8B%20Gestalt%20%E7%99%BB%E9%A1%B6%20Cont"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：匿名 AI 模型 Gestalt 登顶 ",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8C%BF%E5%90%8D%20AI%20%E6%A8%A1%E5%9E%8B%20Gestalt%20%E7%99%BB%E9%A1%B6%20Cont"
                }
              ]
            },
            {
              "id": "20261121-ai-2",
              "title": "昇腾算力训出了双榜SOTA的具身世界模型，华为云这次想把整套底座开放出来",
              "desc": "来自量子位的热点：昇腾算力训出了双榜SOTA的具身世界模型，华为云这次想把整套底座开放出来。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "昇腾算力训出了双榜SOTA的具身世界模型，华为云这次想把整套底座开放出来",
                  "url": "https://www.qbitai.com/2026/11/511610.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：昇腾算力训出了双榜SOTA的具身世界模型",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%98%87%E8%85%BE%E7%AE%97%E5%8A%9B%E8%AE%AD%E5%87%BA%E4%BA%86%E5%8F%8C%E6%A6%9CSOTA%E7%9A%84%E5%85%B7%E8%BA%AB%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%20%E5%8D%8E%E4%B8%BA%E4%BA%91"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：昇腾算力训出了双榜SOTA的具身世界模型",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%98%87%E8%85%BE%E7%AE%97%E5%8A%9B%E8%AE%AD%E5%87%BA%E4%BA%86%E5%8F%8C%E6%A6%9CSOTA%E7%9A%84%E5%85%B7%E8%BA%AB%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%20%E5%8D%8E%E4%B8%BA%E4%BA%91"
                }
              ]
            },
            {
              "id": "20261121-ai-3",
              "title": "独家丨荣耀、腾讯背景团队创业做 AI 交互吊坠，已获李泽湘早期投资",
              "desc": "创始人肖裕炜曾在荣耀工作五年，经历横跨 GPU 底层技术与 AI 终端设备。 作者丨黄艳冰 编辑丨 姚单 雷峰网·鲸犀独家获悉， 荣耀前高级算法工程师肖裕炜已离职创业，于今年年中创立 AI 交互硬件公司 KnowVoice。 其目前正在李泽。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "独家丨荣耀、腾讯背景团队创业做 AI 交互吊坠，已获李泽湘早期投资",
                  "url": "https://www.leiphone.com/category/weiwu/cmj50XKwCB4drkus.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：独家丨荣耀、腾讯背景团队创业做 AI 交",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8B%AC%E5%AE%B6%E4%B8%A8%E8%8D%A3%E8%80%80%E3%80%81%E8%85%BE%E8%AE%AF%E8%83%8C%E6%99%AF%E5%9B%A2%E9%98%9F%E5%88%9B%E4%B8%9A%E5%81%9A%20AI%20%E4%BA%A4%E4%BA%92%E5%90%8A%E5%9D%A0%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：独家丨荣耀、腾讯背景团队创业做 AI 交",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8B%AC%E5%AE%B6%E4%B8%A8%E8%8D%A3%E8%80%80%E3%80%81%E8%85%BE%E8%AE%AF%E8%83%8C%E6%99%AF%E5%9B%A2%E9%98%9F%E5%88%9B%E4%B8%9A%E5%81%9A%20AI%20%E4%BA%A4%E4%BA%92%E5%90%8A%E5%9D%A0%20"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261121-social-1",
              "title": "科技新国货成“深圳特产”",
              "desc": "来自百度热搜的热点：科技新国货成“深圳特产”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "科技新国货成“深圳特产”",
                  "url": "https://m.baidu.com/s?word=%E7%A7%91%E6%8A%80%E6%96%B0%E5%9B%BD%E8%B4%A7%E6%88%90%E2%80%9C%E6%B7%B1%E5%9C%B3%E7%89%B9%E4%BA%A7%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：科技新国货成“深圳特产”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%A7%91%E6%8A%80%E6%96%B0%E5%9B%BD%E8%B4%A7%E6%88%90%E2%80%9C%E6%B7%B1%E5%9C%B3%E7%89%B9%E4%BA%A7%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：科技新国货成“深圳特产”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%A7%91%E6%8A%80%E6%96%B0%E5%9B%BD%E8%B4%A7%E6%88%90%E2%80%9C%E6%B7%B1%E5%9C%B3%E7%89%B9%E4%BA%A7%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261121-social-2",
              "title": "一家人遛弯误入剧组还上了央视",
              "desc": "来自百度热搜的热点：一家人遛弯误入剧组还上了央视。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "一家人遛弯误入剧组还上了央视",
                  "url": "https://m.baidu.com/s?word=%E4%B8%80%E5%AE%B6%E4%BA%BA%E9%81%9B%E5%BC%AF%E8%AF%AF%E5%85%A5%E5%89%A7%E7%BB%84%E8%BF%98%E4%B8%8A%E4%BA%86%E5%A4%AE%E8%A7%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：一家人遛弯误入剧组还上了央视",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%80%E5%AE%B6%E4%BA%BA%E9%81%9B%E5%BC%AF%E8%AF%AF%E5%85%A5%E5%89%A7%E7%BB%84%E8%BF%98%E4%B8%8A%E4%BA%86%E5%A4%AE%E8%A7%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：一家人遛弯误入剧组还上了央视",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%80%E5%AE%B6%E4%BA%BA%E9%81%9B%E5%BC%AF%E8%AF%AF%E5%85%A5%E5%89%A7%E7%BB%84%E8%BF%98%E4%B8%8A%E4%BA%86%E5%A4%AE%E8%A7%86"
                }
              ]
            },
            {
              "id": "20261121-social-3",
              "title": "睡觉穿袜子有助入睡 但5类人不建议",
              "desc": "来自百度热搜的热点：睡觉穿袜子有助入睡 但5类人不建议。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "睡觉穿袜子有助入睡 但5类人不建议",
                  "url": "https://m.baidu.com/s?word=%E7%9D%A1%E8%A7%89%E7%A9%BF%E8%A2%9C%E5%AD%90%E6%9C%89%E5%8A%A9%E5%85%A5%E7%9D%A1+%E4%BD%865%E7%B1%BB%E4%BA%BA%E4%B8%8D%E5%BB%BA%E8%AE%AE&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：睡觉穿袜子有助入睡 但5类人不建议",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%9D%A1%E8%A7%89%E7%A9%BF%E8%A2%9C%E5%AD%90%E6%9C%89%E5%8A%A9%E5%85%A5%E7%9D%A1%20%E4%BD%865%E7%B1%BB%E4%BA%BA%E4%B8%8D%E5%BB%BA%E8%AE%AE"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：睡觉穿袜子有助入睡 但5类人不建议",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%9D%A1%E8%A7%89%E7%A9%BF%E8%A2%9C%E5%AD%90%E6%9C%89%E5%8A%A9%E5%85%A5%E7%9D%A1%20%E4%BD%865%E7%B1%BB%E4%BA%BA%E4%B8%8D%E5%BB%BA%E8%AE%AE"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261121-meme-1",
              "title": "两张历史性同框照为何在中国定格",
              "desc": "来自百度热搜的热点：两张历史性同框照为何在中国定格。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "两张历史性同框照为何在中国定格",
                  "url": "https://m.baidu.com/s?word=%E4%B8%A4%E5%BC%A0%E5%8E%86%E5%8F%B2%E6%80%A7%E5%90%8C%E6%A1%86%E7%85%A7%E4%B8%BA%E4%BD%95%E5%9C%A8%E4%B8%AD%E5%9B%BD%E5%AE%9A%E6%A0%BC&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：两张历史性同框照为何在中国定格",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%A4%E5%BC%A0%E5%8E%86%E5%8F%B2%E6%80%A7%E5%90%8C%E6%A1%86%E7%85%A7%E4%B8%BA%E4%BD%95%E5%9C%A8%E4%B8%AD%E5%9B%BD%E5%AE%9A%E6%A0%BC"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：两张历史性同框照为何在中国定格",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%A4%E5%BC%A0%E5%8E%86%E5%8F%B2%E6%80%A7%E5%90%8C%E6%A1%86%E7%85%A7%E4%B8%BA%E4%BD%95%E5%9C%A8%E4%B8%AD%E5%9B%BD%E5%AE%9A%E6%A0%BC"
                }
              ]
            },
            {
              "id": "20261121-meme-2",
              "title": "数学家称与 AI 合作证明了黎曼猜想，证明稿超 25 万页，黎曼猜想真的被解决了吗？",
              "desc": "近期，levent alpoge 公开了一份名为 remark.pdf`的文档（见alpo.ge/remark.pdf），宣称自己与Claude 合作，发现了黎曼猜想（Riemann Hypothesis）的证明。 根据公开文档中的内容，作。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "数学家称与 AI 合作证明了黎曼猜想，证明稿超 25 万页，黎曼猜想真的被解决了",
                  "url": "https://www.zhihu.com/question/2107239235015263500"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：数学家称与 AI 合作证明了黎曼猜想，证",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%95%B0%E5%AD%A6%E5%AE%B6%E7%A7%B0%E4%B8%8E%20AI%20%E5%90%88%E4%BD%9C%E8%AF%81%E6%98%8E%E4%BA%86%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%20%E8%AF%81%E6%98%8E%E7%A8%BF%E8%B6%85%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：数学家称与 AI 合作证明了黎曼猜想，证",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%95%B0%E5%AD%A6%E5%AE%B6%E7%A7%B0%E4%B8%8E%20AI%20%E5%90%88%E4%BD%9C%E8%AF%81%E6%98%8E%E4%BA%86%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%20%E8%AF%81%E6%98%8E%E7%A8%BF%E8%B6%85%20"
                }
              ]
            },
            {
              "id": "20261121-meme-3",
              "title": "人民日报评“老人拆墙让路遭质疑”",
              "desc": "来自百度热搜的热点：人民日报评“老人拆墙让路遭质疑”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "人民日报评“老人拆墙让路遭质疑”",
                  "url": "https://m.baidu.com/s?word=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E8%AF%84%E2%80%9C%E8%80%81%E4%BA%BA%E6%8B%86%E5%A2%99%E8%AE%A9%E8%B7%AF%E9%81%AD%E8%B4%A8%E7%96%91%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：人民日报评“老人拆墙让路遭质疑”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E8%AF%84%E2%80%9C%E8%80%81%E4%BA%BA%E6%8B%86%E5%A2%99%E8%AE%A9%E8%B7%AF%E9%81%AD%E8%B4%A8%E7%96%91%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：人民日报评“老人拆墙让路遭质疑”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E8%AF%84%E2%80%9C%E8%80%81%E4%BA%BA%E6%8B%86%E5%A2%99%E8%AE%A9%E8%B7%AF%E9%81%AD%E8%B4%A8%E7%96%91%E2%80%9D"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261121-edu-1",
              "title": "非京籍家庭在西城：四证审核与工作居住证新规",
              "desc": "非京籍入学需通过四证审核（就业、住所、户口簿、居住证明）。2026 年北京工作居住证社保要求缩短至 3-12 个月，部分学历可凭中级职称申请。非京籍在西城小升初与京籍同平台填报，但住房产多校划片规则一致。",
              "take": "非京籍家庭的关键词是「提前一年准备材料」，临到报名再办基本来不及。",
              "tags": [
                "非京籍"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261121-edu-2",
              "title": "对口直升：80% 比例的 14 组小学-初中组合",
              "desc": "西城 14 组直升组合（如三帆附小→三帆、宏庙→北师大实验分校、西什库→四中），直升比例 80%，要求连续 6 年本校学籍。注意：731 后购房家庭在部分热门直升校（三帆附小、宏庙、西什库等）暂不享直升资格。",
              "take": "直升是最确定的通路，但「连续六年学籍 + 731 前购房」两个条件缺一不可。",
              "tags": [
                "小升初",
                "对口直升"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261121-edu-3",
              "title": "2026 年西城小升初新增三所优质初中，全部面向全区派位",
              "desc": "十三分德胜校区（本部直属，8 个班约 320 人）、北京第四实验学校（初中寄宿班约 80 人，保留西城学籍）、北师大实验中学广外校区（360 人）。三所新校 2026 年 9 月开学，全部纳入全区派位。",
              "take": "新增学位集中投放，对德胜等热门学区的派位池是直接利好。",
              "tags": [
                "小升初",
                "新校"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新增 3 所优质初中",
                  "url": "https://www.xscxx.com/youshengxiao/zhuanti/2025032713587.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261121-house-1",
              "title": "731 政策对购房的直接影响：买房 ≠ 锁定学校",
              "desc": "2020 年 7 月 31 日后购房，幼升小走多校划片（在学区或相邻学区内派位），「买哪套房 = 上哪所学校」的公式在西城已不成立。房子决定的是划片池，摇号与调剂仍有变数，二孩顺位是唯一的强确定项。",
              "take": "为「某所学校」付高溢价的逻辑已经变了，为「学区整体质量」付费更稳。",
              "tags": [
                "731政策",
                "购房逻辑"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 多校划片 买房",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%20%E5%A4%9A%E6%A0%A1%E5%88%92%E7%89%87%20%E4%B9%B0%E6%88%BF"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261121-house-2",
              "title": "新明胡同：育翔/实验二小双划片的老社区",
              "desc": "划片育翔小学与实验二小德胜校区，2021 年高点约 16 万/㎡，2026 年约 9.7 万/㎡（跌幅 40%）。社区老但紧邻人定湖公园，生活配套成熟，月成交稳定在 5 套上下，流通性不错。",
              "take": "公园旁边的老社区，居住体验比数字上的「老」要好，适合实地验证。",
              "tags": [
                "改善盘",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新明胡同",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E6%98%8E%E8%83%A1%E5%90%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261121-house-3",
              "title": "德胜里一区：1987 年楼龄，成交活跃的育翔划片盘",
              "desc": "育翔小学划片，1987 年建成，18 层带电梯塔楼，10 月成交 48-60㎡ 户型单价 10.3-11.4 万/㎡。满五唯一房源为主，挂牌价与成交价差距不大，是德胜置换链条里的标准盘。",
              "take": "带电梯的老塔楼比无电梯板楼抗跌，看房时先看楼体形态再谈价格。",
              "tags": [
                "育翔划片",
                "成交活跃"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德胜里一区",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E8%83%9C%E9%87%8C%E4%B8%80%E5%8C%BA/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年 10 月西城德胜成交汇总",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152369&idx=2&sn=40a421b4464690556aab4807c525e744&chksm=f21aa41911b6db671c72d89bdb7773ee33402441c482263dc2723d20148bb5b4dfdc7cd34322#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-20",
      "weekday": "周五",
      "issue": 6,
      "updatedAt": "2026-11-20 00:58",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261120-ai-1",
              "title": "阿里巴巴 CEO 吴泳铭：2027、2028 年将是中国算力最紧缺的两年",
              "desc": "IT之家 11 月 19 日消息，据界面新闻今日报道，在 2027 财年第二季度财报分析师电话会上，阿里巴巴集团 CEO 吴泳铭表示， 2027 年和 2028 年，将是中国算力最紧缺的两年 。2027 年以后，阿里云的芯片供给都会以国产平。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "阿里巴巴 CEO 吴泳铭：2027、2028 年将是中国算力最紧缺的两年",
                  "url": "https://www.ithome.com/1/029/682.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：阿里巴巴 CEO 吴泳铭：2027、20",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%20CEO%20%E5%90%B4%E6%B3%B3%E9%93%AD%EF%BC%9A2027%E3%80%812028%20%E5%B9%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：阿里巴巴 CEO 吴泳铭：2027、20",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%20CEO%20%E5%90%B4%E6%B3%B3%E9%93%AD%EF%BC%9A2027%E3%80%812028%20%E5%B9%B4"
                }
              ]
            },
            {
              "id": "20261120-ai-2",
              "title": "英伟达临时CEO称将不再向中国出货H200芯片；一天之内173名管理人员被免，宗馥莉大规模「",
              "desc": "要闻提示 1.英特尔被曝再度裁员，波及全球IT员工 2.英伟达临时CEO称将不再向中国出货H200芯片，外交部回应 3.权志龙母公司将推机器人女团，与宇树合作的K-pop演唱会12月首演 4.宗馥莉再掀人事风暴：173名管理人员被免职 5.。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "英伟达临时CEO称将不再向中国出货H200芯片；一天之内173名管理人员被免，宗",
                  "url": "https://www.leiphone.com/category/zaobao/wMg9SCFKwT7JSsGq.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：英伟达临时CEO称将不再向中国出货H20",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%8B%B1%E4%BC%9F%E8%BE%BE%E4%B8%B4%E6%97%B6CEO%E7%A7%B0%E5%B0%86%E4%B8%8D%E5%86%8D%E5%90%91%E4%B8%AD%E5%9B%BD%E5%87%BA%E8%B4%A7H200%E8%8A%AF%E7%89%87%EF%BC%9B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：英伟达临时CEO称将不再向中国出货H20",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%8B%B1%E4%BC%9F%E8%BE%BE%E4%B8%B4%E6%97%B6CEO%E7%A7%B0%E5%B0%86%E4%B8%8D%E5%86%8D%E5%90%91%E4%B8%AD%E5%9B%BD%E5%87%BA%E8%B4%A7H200%E8%8A%AF%E7%89%87%EF%BC%9B"
                }
              ]
            },
            {
              "id": "20261120-ai-3",
              "title": "范式下场做基模了！国产算力全链路训练，双模型同步亮相",
              "desc": "来自量子位的热点：范式下场做基模了！国产算力全链路训练，双模型同步亮相。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "范式下场做基模了！国产算力全链路训练，双模型同步亮相",
                  "url": "https://www.qbitai.com/2026/11/511071.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：范式下场做基模了！国产算力全链路训练，双",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%8C%83%E5%BC%8F%E4%B8%8B%E5%9C%BA%E5%81%9A%E5%9F%BA%E6%A8%A1%E4%BA%86%20%E5%9B%BD%E4%BA%A7%E7%AE%97%E5%8A%9B%E5%85%A8%E9%93%BE%E8%B7%AF%E8%AE%AD%E7%BB%83%20%E5%8F%8C%E6%A8%A1%E5%9E%8B%E5%90%8C%E6%AD%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：范式下场做基模了！国产算力全链路训练，双",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%8C%83%E5%BC%8F%E4%B8%8B%E5%9C%BA%E5%81%9A%E5%9F%BA%E6%A8%A1%E4%BA%86%20%E5%9B%BD%E4%BA%A7%E7%AE%97%E5%8A%9B%E5%85%A8%E9%93%BE%E8%B7%AF%E8%AE%AD%E7%BB%83%20%E5%8F%8C%E6%A8%A1%E5%9E%8B%E5%90%8C%E6%AD%A5"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261120-social-1",
              "title": "中俄美元首和平宣言",
              "desc": "来自百度热搜的热点：中俄美元首和平宣言。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中俄美元首和平宣言",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%92%8C%E5%B9%B3%E5%AE%A3%E8%A8%80&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中俄美元首和平宣言",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%92%8C%E5%B9%B3%E5%AE%A3%E8%A8%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中俄美元首和平宣言",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%92%8C%E5%B9%B3%E5%AE%A3%E8%A8%80"
                }
              ]
            },
            {
              "id": "20261120-social-2",
              "title": "30年 第一次叫“倡议”",
              "desc": "来自百度热搜的热点：30年 第一次叫“倡议”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "30年 第一次叫“倡议”",
                  "url": "https://m.baidu.com/s?word=30%E5%B9%B4+%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%8F%AB%E2%80%9C%E5%80%A1%E8%AE%AE%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：30年 第一次叫“倡议”",
                  "url": "https://www.zhihu.com/search?type=content&q=30%E5%B9%B4%20%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%8F%AB%E2%80%9C%E5%80%A1%E8%AE%AE%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：30年 第一次叫“倡议”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=30%E5%B9%B4%20%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%8F%AB%E2%80%9C%E5%80%A1%E8%AE%AE%E2%80%9D"
                }
              ]
            },
            {
              "id": "20261120-social-3",
              "title": "中国支持成立新联盟",
              "desc": "来自百度热搜的热点：中国支持成立新联盟。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国支持成立新联盟",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E5%9B%BD%E6%94%AF%E6%8C%81%E6%88%90%E7%AB%8B%E6%96%B0%E8%81%94%E7%9B%9F&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国支持成立新联盟",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E6%94%AF%E6%8C%81%E6%88%90%E7%AB%8B%E6%96%B0%E8%81%94%E7%9B%9F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国支持成立新联盟",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E6%94%AF%E6%8C%81%E6%88%90%E7%AB%8B%E6%96%B0%E8%81%94%E7%9B%9F"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261120-meme-1",
              "title": "起床后这4件事易引发心梗",
              "desc": "来自百度热搜的热点：起床后这4件事易引发心梗。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "起床后这4件事易引发心梗",
                  "url": "https://m.baidu.com/s?word=%E8%B5%B7%E5%BA%8A%E5%90%8E%E8%BF%994%E4%BB%B6%E4%BA%8B%E6%98%93%E5%BC%95%E5%8F%91%E5%BF%83%E6%A2%97&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：起床后这4件事易引发心梗",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B5%B7%E5%BA%8A%E5%90%8E%E8%BF%994%E4%BB%B6%E4%BA%8B%E6%98%93%E5%BC%95%E5%8F%91%E5%BF%83%E6%A2%97"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：起床后这4件事易引发心梗",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B5%B7%E5%BA%8A%E5%90%8E%E8%BF%994%E4%BB%B6%E4%BA%8B%E6%98%93%E5%BC%95%E5%8F%91%E5%BF%83%E6%A2%97"
                }
              ]
            },
            {
              "id": "20261120-meme-2",
              "title": "网友偶遇泰国总理夫妇逛深圳南头古城",
              "desc": "来自百度热搜的热点：网友偶遇泰国总理夫妇逛深圳南头古城。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "网友偶遇泰国总理夫妇逛深圳南头古城",
                  "url": "https://m.baidu.com/s?word=%E7%BD%91%E5%8F%8B%E5%81%B6%E9%81%87%E6%B3%B0%E5%9B%BD%E6%80%BB%E7%90%86%E5%A4%AB%E5%A6%87%E9%80%9B%E6%B7%B1%E5%9C%B3%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：网友偶遇泰国总理夫妇逛深圳南头古城",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BD%91%E5%8F%8B%E5%81%B6%E9%81%87%E6%B3%B0%E5%9B%BD%E6%80%BB%E7%90%86%E5%A4%AB%E5%A6%87%E9%80%9B%E6%B7%B1%E5%9C%B3%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：网友偶遇泰国总理夫妇逛深圳南头古城",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BD%91%E5%8F%8B%E5%81%B6%E9%81%87%E6%B3%B0%E5%9B%BD%E6%80%BB%E7%90%86%E5%A4%AB%E5%A6%87%E9%80%9B%E6%B7%B1%E5%9C%B3%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E"
                }
              ]
            },
            {
              "id": "20261120-meme-3",
              "title": "中俄美元首发表和平宣言，三国元首重申核战争打不赢也打不得，哪些信息值得重点关注？",
              "desc": "中俄美元首和平宣言 中国国家主席习近平、俄罗斯总统普京、美国总统特朗普于2026年11月19日在深圳举行会晤。俄美领导人感谢中方主办此次历史性会晤。三国元首就当前国际形势深入交换了意见，致力于维护战略稳定和国际安全。 一、中国、俄罗斯、美国。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中俄美元首发表和平宣言，三国元首重申核战争打不赢也打不得，哪些信息值得重点关注？",
                  "url": "https://www.zhihu.com/question/2106822157141534200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中俄美元首发表和平宣言，三国元首重申核战",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%8F%91%E8%A1%A8%E5%92%8C%E5%B9%B3%E5%AE%A3%E8%A8%80%20%E4%B8%89%E5%9B%BD%E5%85%83%E9%A6%96%E9%87%8D%E7%94%B3%E6%A0%B8%E6%88%98%E4%BA%89%E6%89%93%E4%B8%8D%E8%B5%A2"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中俄美元首发表和平宣言，三国元首重申核战",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%8F%91%E8%A1%A8%E5%92%8C%E5%B9%B3%E5%AE%A3%E8%A8%80%20%E4%B8%89%E5%9B%BD%E5%85%83%E9%A6%96%E9%87%8D%E7%94%B3%E6%A0%B8%E6%88%98%E4%BA%89%E6%89%93%E4%B8%8D%E8%B5%A2"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261120-edu-1",
              "title": "特色校、寄宿班与民办校：第二优先级的三类选择",
              "desc": "与全区派位同批填报：特色校 6 所（回民学校、徐悲鸿美术、月坛日语、西城外国语多语种等）、寄宿校 3 所、民办校可兼报多所。特色校之间不可兼报，被多校同时初录只能确认 1 所且不可更改。",
              "take": "有明确特长方向（外语、美术）的孩子，这一批次值得用足。",
              "tags": [
                "小升初",
                "特色校"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            },
            {
              "id": "20261120-edu-2",
              "title": "西城小升初六大途径的录取顺序，一次填报全部生效",
              "desc": "所有入学意向 5 月下旬一次性同时填报，按顺序录取：全区派位 → 特色/寄宿/民办 → 对口直升 → 学区登记 → 学区派位。前一批次录取后，后面批次自动作废。理解顺序是填志愿的前提。",
              "take": "全区派位是「冲高」机会，一旦命中后面志愿全部作废，顺序要按真实意愿排。",
              "tags": [
                "小升初",
                "志愿填报"
              ],
              "links": [
                {
                  "platform": "小升初信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 西城小升初新政全解析",
                  "url": "https://www.xscxx.com/xiaoshengchu/xcqxsc/2026040813504.html"
                }
              ]
            },
            {
              "id": "20261120-edu-3",
              "title": "全区派位：西城小升初的第一优先级，2026 年扩招 1200 人",
              "desc": "全区派位可自愿填 1-5 所全区任意初中，不看学区。2026 年总计划 6010 人，较上年扩招超 25%：十三分什刹海校区 +320、一六一广安分校 +160、四中道元 +80、三帆 +70、北师大附中 +80。",
              "take": "名额多的学校中签概率相对高，这是普通学区内孩子进优质初中最公平的一扇门。",
              "tags": [
                "小升初",
                "全区派位"
              ],
              "links": [
                {
                  "platform": "北京小升初网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "西城小升初全区派位招生计划汇总",
                  "url": "https://www.xschu.com/zhengcezixun/88628.html"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261120-house-1",
              "title": "改善看房的九项硬清单",
              "desc": "德胜老房子情况复杂，实地看房逐项过：产权性质（商品房/央产/经适房）、抵押查封、学位占用、税费年限、楼层与电梯、户型改造空间、车位、物业与取暖费、腾房时间。成交快的房子都是条件干净的。",
              "take": "九项里任何一项含糊，就先别交定金——条件说清楚比藏着值钱。",
              "tags": [
                "看房清单"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：二手房 看房 注意事项 清单",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BA%8C%E6%89%8B%E6%88%BF%20%E7%9C%8B%E6%88%BF%20%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9%20%E6%B8%85%E5%8D%95"
                }
              ]
            },
            {
              "id": "20261120-house-2",
              "title": "双旗杆东里：五路通划片的主力老公房社区",
              "desc": "五路通小学划片内体量较大的社区，2021 年高点约 14.6 万/㎡，2026 年回落至 9.4 万/㎡左右（跌幅约 36%）。户型以一居、两居为主，楼龄老但位置紧贴五路通，是「以五路通为中心」搜索时的第一圈层。",
              "take": "价格已从高点回落三成以上，同样是老公房，它比高点时便宜了三分之一。",
              "tags": [
                "五路通划片",
                "老公房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：双旗杆东里",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%8F%8C%E6%97%97%E6%9D%86%E4%B8%9C%E9%87%8C/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261120-house-3",
              "title": "什坊街 2 号院：跌幅最大的五路通划片盘，水分挤得最干",
              "desc": "五路通小学划片，2021 年高点 17.86 万/㎡，2026 年回落至约 9.6 万/㎡，跌幅约 47%，是德胜跌得最狠的小区之一。老楼无电梯、户型旧，高点的溢价主要来自学位，如今已基本挤干。",
              "take": "它标注了纯学位房的定价底线：学区溢价退潮后，房子本身值多少钱。",
              "tags": [
                "五路通划片",
                "价格参考"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：什坊街2号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BB%80%E5%9D%8A%E8%A1%972%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-19",
      "weekday": "周四",
      "issue": 5,
      "updatedAt": "2026-11-19 01:04",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261119-ai-1",
              "title": "谷歌推出 Gemini 4 Neon 模型，编程 AI 智能体指数超 Claude Opus",
              "desc": "IT之家 11 月 19 日消息，谷歌今天（11 月 18 日）宣布推出 AI 模型 Gemini 4 Neon， 主攻复杂编程、科学研究和企业工作流程，更好平衡推理能力、任务处理速度与成本 ，目前已开始向开发者、企业及部分付费订阅用户开放。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "谷歌推出 Gemini 4 Neon 模型，编程 AI 智能体指数超 Claud",
                  "url": "https://www.ithome.com/1/029/144.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：谷歌推出 Gemini 4 Neon 模",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B0%B7%E6%AD%8C%E6%8E%A8%E5%87%BA%20Gemini%204%20Neon%20%E6%A8%A1%E5%9E%8B%20%E7%BC%96%E7%A8%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：谷歌推出 Gemini 4 Neon 模",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B0%B7%E6%AD%8C%E6%8E%A8%E5%87%BA%20Gemini%204%20Neon%20%E6%A8%A1%E5%9E%8B%20%E7%BC%96%E7%A8%8B"
                }
              ]
            },
            {
              "id": "20261119-ai-2",
              "title": "纽娲机器人创始人杨睿刚：自动驾驶踩过的数据坑，机器人还会再踩一遍丨物理 AI 50 人",
              "desc": "做了十多年自动驾驶之后，杨睿刚决定把下一次创业的方向，从高速公路转向居民社区。 在此之前，他曾在美国高校研究三维视觉，后来加入百度研究院，负责机器人与自动驾驶实验室，又担任嬴彻科技CTO，推动自动驾驶重卡前装量产。从研究算法到让几十吨重的卡。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "纽娲机器人创始人杨睿刚：自动驾驶踩过的数据坑，机器人还会再踩一遍丨物理 AI 5",
                  "url": "https://www.leiphone.com/category/transportation/GLv3yGaPGK64teuS.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：纽娲机器人创始人杨睿刚：自动驾驶踩过的数",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BA%BD%E5%A8%B2%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%88%9B%E5%A7%8B%E4%BA%BA%E6%9D%A8%E7%9D%BF%E5%88%9A%EF%BC%9A%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E8%B8%A9%E8%BF%87%E7%9A%84%E6%95%B0%E6%8D%AE%E5%9D%91%20%E6%9C%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：纽娲机器人创始人杨睿刚：自动驾驶踩过的数",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BA%BD%E5%A8%B2%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%88%9B%E5%A7%8B%E4%BA%BA%E6%9D%A8%E7%9D%BF%E5%88%9A%EF%BC%9A%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E8%B8%A9%E8%BF%87%E7%9A%84%E6%95%B0%E6%8D%AE%E5%9D%91%20%E6%9C%BA"
                }
              ]
            },
            {
              "id": "20261119-ai-3",
              "title": "GPT-6.2难产！OpenAI怕了",
              "desc": "来自量子位的热点：GPT-6.2难产！OpenAI怕了。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "GPT-6.2难产！OpenAI怕了",
                  "url": "https://www.qbitai.com/2026/11/510914.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：GPT-6.2难产！OpenAI怕了",
                  "url": "https://www.zhihu.com/search?type=content&q=GPT-6.2%E9%9A%BE%E4%BA%A7%20OpenAI%E6%80%95%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：GPT-6.2难产！OpenAI怕了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=GPT-6.2%E9%9A%BE%E4%BA%A7%20OpenAI%E6%80%95%E4%BA%86"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261119-social-1",
              "title": "APEC工商领导人峰会什么话题最热",
              "desc": "来自百度热搜的热点：APEC工商领导人峰会什么话题最热。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "APEC工商领导人峰会什么话题最热",
                  "url": "https://m.baidu.com/s?word=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E4%BB%80%E4%B9%88%E8%AF%9D%E9%A2%98%E6%9C%80%E7%83%AD&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：APEC工商领导人峰会什么话题最热",
                  "url": "https://www.zhihu.com/search?type=content&q=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E4%BB%80%E4%B9%88%E8%AF%9D%E9%A2%98%E6%9C%80%E7%83%AD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：APEC工商领导人峰会什么话题最热",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E4%BB%80%E4%B9%88%E8%AF%9D%E9%A2%98%E6%9C%80%E7%83%AD"
                }
              ]
            },
            {
              "id": "20261119-social-2",
              "title": "国产“空中重卡”来了",
              "desc": "来自百度热搜的热点：国产“空中重卡”来了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "国产“空中重卡”来了",
                  "url": "https://m.baidu.com/s?word=%E5%9B%BD%E4%BA%A7%E2%80%9C%E7%A9%BA%E4%B8%AD%E9%87%8D%E5%8D%A1%E2%80%9D%E6%9D%A5%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：国产“空中重卡”来了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9B%BD%E4%BA%A7%E2%80%9C%E7%A9%BA%E4%B8%AD%E9%87%8D%E5%8D%A1%E2%80%9D%E6%9D%A5%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：国产“空中重卡”来了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9B%BD%E4%BA%A7%E2%80%9C%E7%A9%BA%E4%B8%AD%E9%87%8D%E5%8D%A1%E2%80%9D%E6%9D%A5%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261119-social-3",
              "title": "超市服装区挤满了年轻人",
              "desc": "来自百度热搜的热点：超市服装区挤满了年轻人。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "超市服装区挤满了年轻人",
                  "url": "https://m.baidu.com/s?word=%E8%B6%85%E5%B8%82%E6%9C%8D%E8%A3%85%E5%8C%BA%E6%8C%A4%E6%BB%A1%E4%BA%86%E5%B9%B4%E8%BD%BB%E4%BA%BA&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：超市服装区挤满了年轻人",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%B6%85%E5%B8%82%E6%9C%8D%E8%A3%85%E5%8C%BA%E6%8C%A4%E6%BB%A1%E4%BA%86%E5%B9%B4%E8%BD%BB%E4%BA%BA"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：超市服装区挤满了年轻人",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%B6%85%E5%B8%82%E6%9C%8D%E8%A3%85%E5%8C%BA%E6%8C%A4%E6%BB%A1%E4%BA%86%E5%B9%B4%E8%BD%BB%E4%BA%BA"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261119-meme-1",
              "title": "如何看待雷军 APEC 发言紧张，网友称「好像略微有点社恐」？",
              "desc": "来自APEC工商领导人峰会中外嘉宾的声音 11月17日，雷军晒出APEC发言图，并配文“APEC CEO Summit 2026！”雷军在评论区写道“给台下朋友们拍了一张合影 ”。 评论区里，有粉丝问道，“全程看完雷总发言，好像略微有点社恐。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待雷军 APEC 发言紧张，网友称「好像略微有点社恐」？",
                  "url": "https://www.zhihu.com/question/2106133971863954400"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待雷军 APEC 发言紧张，网友称",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%9B%B7%E5%86%9B%20APEC%20%E5%8F%91%E8%A8%80%E7%B4%A7%E5%BC%A0%20%E7%BD%91%E5%8F%8B%E7%A7%B0%E3%80%8C%E5%A5%BD%E5%83%8F%E7%95%A5"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待雷军 APEC 发言紧张，网友称",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E9%9B%B7%E5%86%9B%20APEC%20%E5%8F%91%E8%A8%80%E7%B4%A7%E5%BC%A0%20%E7%BD%91%E5%8F%8B%E7%A7%B0%E3%80%8C%E5%A5%BD%E5%83%8F%E7%95%A5"
                }
              ]
            },
            {
              "id": "20261119-meme-2",
              "title": "在大湾区看如何促进亚太共同繁荣",
              "desc": "来自百度热搜的热点：在大湾区看如何促进亚太共同繁荣。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "在大湾区看如何促进亚太共同繁荣",
                  "url": "https://m.baidu.com/s?word=%E5%9C%A8%E5%A4%A7%E6%B9%BE%E5%8C%BA%E7%9C%8B%E5%A6%82%E4%BD%95%E4%BF%83%E8%BF%9B%E4%BA%9A%E5%A4%AA%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：在大湾区看如何促进亚太共同繁荣",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%9C%A8%E5%A4%A7%E6%B9%BE%E5%8C%BA%E7%9C%8B%E5%A6%82%E4%BD%95%E4%BF%83%E8%BF%9B%E4%BA%9A%E5%A4%AA%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：在大湾区看如何促进亚太共同繁荣",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%9C%A8%E5%A4%A7%E6%B9%BE%E5%8C%BA%E7%9C%8B%E5%A6%82%E4%BD%95%E4%BF%83%E8%BF%9B%E4%BA%9A%E5%A4%AA%E5%85%B1%E5%90%8C%E7%B9%81%E8%8D%A3"
                }
              ]
            },
            {
              "id": "20261119-meme-3",
              "title": "中俄美元首同框",
              "desc": "来自百度热搜的热点：中俄美元首同框。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中俄美元首同框",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%90%8C%E6%A1%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中俄美元首同框",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%90%8C%E6%A1%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中俄美元首同框",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E4%BF%84%E7%BE%8E%E5%85%83%E9%A6%96%E5%90%8C%E6%A1%86"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261119-edu-1",
              "title": "热门学区小升初的隐性门槛：六年级上学期成绩",
              "desc": "2026 年热门学区（如德胜）部分学校录取中，六年级上学期 290 分以上成为坊间流传的参考硬门槛（非官方标准）。小升初名义免试，但热门校的实际筛选仍会参考过程性评价与校内排名。",
              "take": "免试就近是规则，但校内成绩始终是隐性货币，六上这一学期别松。",
              "tags": [
                "小升初",
                "校内成绩"
              ],
              "links": [
                {
                  "platform": "北京中考信息网",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 北京小升初热点汇总",
                  "url": "https://www.zhongkaobj.cn/zhaosheng/tcszs/2025050713469.html"
                }
              ]
            },
            {
              "id": "20261119-edu-2",
              "title": "「731 政策」：2020 年 7 月 31 日是西城幼升小的分水岭",
              "desc": "731 后在西城购房或迁入户籍的，孩子幼升小不再对应单一划片学校，全部以多校划片方式在学区或相邻学区入学；731 前购房的仍可单校划片。这是西城学区房最核心的一条时间线。",
              "take": "买房时间点直接决定入学方式，比选哪个小区更要紧。",
              "tags": [
                "幼升小",
                "731政策"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城 731 政策",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20731%E6%94%BF%E7%AD%96"
                }
              ]
            },
            {
              "id": "20261119-edu-3",
              "title": "多校划片的「三优先」：二孩顺位、房本早、父母房",
              "desc": "731 后多校划片录取顺序：同一家庭二孩可直接顺位继承老大就读的学校；同类房产中房本取得时间越早越有优势；父母房优先于四老房（祖辈房）。2027 年起父母新购房可重新超越 731 前的四老房本。",
              "take": "多校划片不是纯摇号，家庭房产结构本身就有先后手。",
              "tags": [
                "幼升小",
                "多校划片"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "2026 年西城区小升初完整指南",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzU5ODAzMzgyMA==&mid=2247485350&idx=1&sn=4b30e035077d8d780b35e08c24ef1f98&chksm=ffa781ca29eb3303aab20aedfae1c871ace8524229ca796cfd643b91e20165d65fc40be633d6#rd"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261119-house-1",
              "title": "德外大街乙 12 号院：五路通划片的价格洼地样本",
              "desc": "五路通小学划片内价格较低的社区，2026 年单价约 9.9 万/㎡（高点跌约 43%）。楼龄老、临街户型多，但总价门槛在五路通划片里相对友好，适合预算有限、认准划片池的家庭。",
              "take": "洼地=有理由的便宜，实地确认硬伤可接受，它就是性价比。",
              "tags": [
                "五路通划片",
                "价格洼地"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：德外大街乙12号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E5%BE%B7%E5%A4%96%E5%A4%A7%E8%A1%97%E4%B9%9912%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            },
            {
              "id": "20261119-house-2",
              "title": "阳光丽景：德胜少有的次新商品房，改善绕不开的小区",
              "desc": "黄寺大街 23 号院，首创开发，2002-2008 年分期建成，7 栋 2063 户，容积率 2.8、绿化率 40%，车位比 1:0.8。主力三居 130-148㎡，另有二居 92-112㎡。育翔/西师附小双划片，10 月成交单价约 13.3 万/㎡。",
              "take": "德胜老公房占绝对多数，想要「学区 + 居住品质」，它几乎没对手——稀缺就是溢价。",
              "tags": [
                "改善盘",
                "次新房"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "阳光丽景小区楼书档案",
                  "url": "https://m.ke.com/news/bj/xiaoqu/1111027381668.html"
                },
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：阳光丽景",
                  "url": "https://bj.ke.com/xiaoqu/rs%E9%98%B3%E5%85%89%E4%B8%BD%E6%99%AF/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261119-house-3",
              "title": "新风街 1 号院：2000 年央产大三居，德胜的「能住的老房」",
              "desc": "2000 年央产房社区，高楼层正规三居 112㎡ 成交约 12.5 万/㎡、总价 1400 万级，满五唯一。德胜不缺老破小，缺的是楼体、户型、采光都站得住的「能住的老房」，这类房源一年出不了几套。",
              "take": "高总价老房能撑住单价，靠的不是学区而是稀缺的居住品质。",
              "tags": [
                "改善盘",
                "大三居"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：新风街1号院",
                  "url": "https://bj.ke.com/xiaoqu/rs%E6%96%B0%E9%A3%8E%E8%A1%971%E5%8F%B7%E9%99%A2/"
                },
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-18",
      "weekday": "周三",
      "issue": 4,
      "updatedAt": "2026-11-18 01:06",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261118-ai-1",
              "title": "微软自研芯片 Maia 200 投入生产：每瓦 token 性能提升 1.7 倍",
              "desc": "IT之家 11 月 18 日消息，昨日（11 月 17 日）召开的 Ignite 2026 活动中，微软宣布旗下第二代自研人工智能加速器 Maia 200 现已正式投入规模化生产， 并开始在数据中心运行微软最大规模的前沿 AI 大模型。 与。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "微软自研芯片 Maia 200 投入生产：每瓦 token 性能提升 1.7 倍",
                  "url": "https://www.ithome.com/1/028/597.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：微软自研芯片 Maia 200 投入生产",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%BE%AE%E8%BD%AF%E8%87%AA%E7%A0%94%E8%8A%AF%E7%89%87%20Maia%20200%20%E6%8A%95%E5%85%A5%E7%94%9F%E4%BA%A7%EF%BC%9A%E6%AF%8F%E7%93%A6%20"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：微软自研芯片 Maia 200 投入生产",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%BE%AE%E8%BD%AF%E8%87%AA%E7%A0%94%E8%8A%AF%E7%89%87%20Maia%20200%20%E6%8A%95%E5%85%A5%E7%94%9F%E4%BA%A7%EF%BC%9A%E6%AF%8F%E7%93%A6%20"
                }
              ]
            },
            {
              "id": "20261118-ai-2",
              "title": "独家丨腾讯优图实验室研究总监孙星离职",
              "desc": "雷峰网独家消息，腾讯优图实验室研究总监、专家研究员孙星已离职。 据公开资源显示，孙星本科毕业于南京理工大学，博士毕业于香港大学工程学院。2016年加入腾讯优图实验室。 早期，他主要深耕医疗影像 AI，参与了肺癌识别和糖尿病视网膜病变筛查研究。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "独家丨腾讯优图实验室研究总监孙星离职",
                  "url": "https://www.leiphone.com/category/CorporateServices/ndF7IsEHBffZkbzy.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：独家丨腾讯优图实验室研究总监孙星离职",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%8B%AC%E5%AE%B6%E4%B8%A8%E8%85%BE%E8%AE%AF%E4%BC%98%E5%9B%BE%E5%AE%9E%E9%AA%8C%E5%AE%A4%E7%A0%94%E7%A9%B6%E6%80%BB%E7%9B%91%E5%AD%99%E6%98%9F%E7%A6%BB%E8%81%8C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：独家丨腾讯优图实验室研究总监孙星离职",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%8B%AC%E5%AE%B6%E4%B8%A8%E8%85%BE%E8%AE%AF%E4%BC%98%E5%9B%BE%E5%AE%9E%E9%AA%8C%E5%AE%A4%E7%A0%94%E7%A9%B6%E6%80%BB%E7%9B%91%E5%AD%99%E6%98%9F%E7%A6%BB%E8%81%8C"
                }
              ]
            },
            {
              "id": "20261118-ai-3",
              "title": "材料科学智能体MatOS正式开源！大幅提高材料研发任务成功率",
              "desc": "来自量子位的热点：材料科学智能体MatOS正式开源！大幅提高材料研发任务成功率。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "材料科学智能体MatOS正式开源！大幅提高材料研发任务成功率",
                  "url": "https://www.qbitai.com/2026/11/510652.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：材料科学智能体MatOS正式开源！大幅提",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%9D%90%E6%96%99%E7%A7%91%E5%AD%A6%E6%99%BA%E8%83%BD%E4%BD%93MatOS%E6%AD%A3%E5%BC%8F%E5%BC%80%E6%BA%90%20%E5%A4%A7%E5%B9%85%E6%8F%90%E9%AB%98%E6%9D%90%E6%96%99%E7%A0%94"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：材料科学智能体MatOS正式开源！大幅提",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%9D%90%E6%96%99%E7%A7%91%E5%AD%A6%E6%99%BA%E8%83%BD%E4%BD%93MatOS%E6%AD%A3%E5%BC%8F%E5%BC%80%E6%BA%90%20%E5%A4%A7%E5%B9%85%E6%8F%90%E9%AB%98%E6%9D%90%E6%96%99%E7%A0%94"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261118-social-1",
              "title": "凌晨接机 “中国排面”依旧整齐划一",
              "desc": "来自百度热搜的热点：凌晨接机 “中国排面”依旧整齐划一。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "凌晨接机 “中国排面”依旧整齐划一",
                  "url": "https://m.baidu.com/s?word=%E5%87%8C%E6%99%A8%E6%8E%A5%E6%9C%BA+%E2%80%9C%E4%B8%AD%E5%9B%BD%E6%8E%92%E9%9D%A2%E2%80%9D%E4%BE%9D%E6%97%A7%E6%95%B4%E9%BD%90%E5%88%92%E4%B8%80&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：凌晨接机 “中国排面”依旧整齐划一",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%87%8C%E6%99%A8%E6%8E%A5%E6%9C%BA%20%E2%80%9C%E4%B8%AD%E5%9B%BD%E6%8E%92%E9%9D%A2%E2%80%9D%E4%BE%9D%E6%97%A7%E6%95%B4%E9%BD%90%E5%88%92%E4%B8%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：凌晨接机 “中国排面”依旧整齐划一",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%87%8C%E6%99%A8%E6%8E%A5%E6%9C%BA%20%E2%80%9C%E4%B8%AD%E5%9B%BD%E6%8E%92%E9%9D%A2%E2%80%9D%E4%BE%9D%E6%97%A7%E6%95%B4%E9%BD%90%E5%88%92%E4%B8%80"
                }
              ]
            },
            {
              "id": "20261118-social-2",
              "title": "APEC工商领导人峰会聚焦哪些议题",
              "desc": "来自百度热搜的热点：APEC工商领导人峰会聚焦哪些议题。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "APEC工商领导人峰会聚焦哪些议题",
                  "url": "https://m.baidu.com/s?word=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E8%81%9A%E7%84%A6%E5%93%AA%E4%BA%9B%E8%AE%AE%E9%A2%98&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：APEC工商领导人峰会聚焦哪些议题",
                  "url": "https://www.zhihu.com/search?type=content&q=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E8%81%9A%E7%84%A6%E5%93%AA%E4%BA%9B%E8%AE%AE%E9%A2%98"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：APEC工商领导人峰会聚焦哪些议题",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=APEC%E5%B7%A5%E5%95%86%E9%A2%86%E5%AF%BC%E4%BA%BA%E5%B3%B0%E4%BC%9A%E8%81%9A%E7%84%A6%E5%93%AA%E4%BA%9B%E8%AE%AE%E9%A2%98"
                }
              ]
            },
            {
              "id": "20261118-social-3",
              "title": "文莱领导人特意和中方保卫人员握手",
              "desc": "来自百度热搜的热点：文莱领导人特意和中方保卫人员握手。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "文莱领导人特意和中方保卫人员握手",
                  "url": "https://m.baidu.com/s?word=%E6%96%87%E8%8E%B1%E9%A2%86%E5%AF%BC%E4%BA%BA%E7%89%B9%E6%84%8F%E5%92%8C%E4%B8%AD%E6%96%B9%E4%BF%9D%E5%8D%AB%E4%BA%BA%E5%91%98%E6%8F%A1%E6%89%8B&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：文莱领导人特意和中方保卫人员握手",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%96%87%E8%8E%B1%E9%A2%86%E5%AF%BC%E4%BA%BA%E7%89%B9%E6%84%8F%E5%92%8C%E4%B8%AD%E6%96%B9%E4%BF%9D%E5%8D%AB%E4%BA%BA%E5%91%98%E6%8F%A1%E6%89%8B"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：文莱领导人特意和中方保卫人员握手",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%96%87%E8%8E%B1%E9%A2%86%E5%AF%BC%E4%BA%BA%E7%89%B9%E6%84%8F%E5%92%8C%E4%B8%AD%E6%96%B9%E4%BF%9D%E5%8D%AB%E4%BA%BA%E5%91%98%E6%8F%A1%E6%89%8B"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261118-meme-1",
              "title": "CNN披露“爆炸性”新闻！评论区亮了",
              "desc": "来自百度热搜的热点：CNN披露“爆炸性”新闻！评论区亮了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "CNN披露“爆炸性”新闻！评论区亮了",
                  "url": "https://m.baidu.com/s?word=CNN%E6%8A%AB%E9%9C%B2%E2%80%9C%E7%88%86%E7%82%B8%E6%80%A7%E2%80%9D%E6%96%B0%E9%97%BB%EF%BC%81%E8%AF%84%E8%AE%BA%E5%8C%BA%E4%BA%AE%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：CNN披露“爆炸性”新闻！评论区亮了",
                  "url": "https://www.zhihu.com/search?type=content&q=CNN%E6%8A%AB%E9%9C%B2%E2%80%9C%E7%88%86%E7%82%B8%E6%80%A7%E2%80%9D%E6%96%B0%E9%97%BB%20%E8%AF%84%E8%AE%BA%E5%8C%BA%E4%BA%AE%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：CNN披露“爆炸性”新闻！评论区亮了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=CNN%E6%8A%AB%E9%9C%B2%E2%80%9C%E7%88%86%E7%82%B8%E6%80%A7%E2%80%9D%E6%96%B0%E9%97%BB%20%E8%AF%84%E8%AE%BA%E5%8C%BA%E4%BA%AE%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261118-meme-2",
              "title": "近半米高的超长奶茶火了",
              "desc": "来自百度热搜的热点：近半米高的超长奶茶火了。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "近半米高的超长奶茶火了",
                  "url": "https://m.baidu.com/s?word=%E8%BF%91%E5%8D%8A%E7%B1%B3%E9%AB%98%E7%9A%84%E8%B6%85%E9%95%BF%E5%A5%B6%E8%8C%B6%E7%81%AB%E4%BA%86&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：近半米高的超长奶茶火了",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%BF%91%E5%8D%8A%E7%B1%B3%E9%AB%98%E7%9A%84%E8%B6%85%E9%95%BF%E5%A5%B6%E8%8C%B6%E7%81%AB%E4%BA%86"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：近半米高的超长奶茶火了",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%BF%91%E5%8D%8A%E7%B1%B3%E9%AB%98%E7%9A%84%E8%B6%85%E9%95%BF%E5%A5%B6%E8%8C%B6%E7%81%AB%E4%BA%86"
                }
              ]
            },
            {
              "id": "20261118-meme-3",
              "title": "雷军APEC发言称过去几年挣到钱的 AI 公司很少，认为具身智能产业想象力将超汽车产业，对此",
              "desc": "2026年APEC工商领导人峰会11月17日至18日在深圳举办，主题为“共促繁荣，共赢未来”。小米集团创始人、董事长兼首席执行官雷军表示，过去四年，AI大模型技术突飞猛进，给我们的生活和工作带来了巨大的变化。但AI能够落地的场景非常有限，能。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "雷军APEC发言称过去几年挣到钱的 AI 公司很少，认为具身智能产业想象力将超汽",
                  "url": "https://www.zhihu.com/question/2106085808956560100"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：雷军APEC发言称过去几年挣到钱的 AI",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%9B%B7%E5%86%9BAPEC%E5%8F%91%E8%A8%80%E7%A7%B0%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%E6%8C%A3%E5%88%B0%E9%92%B1%E7%9A%84%20AI%20%E5%85%AC%E5%8F%B8%E5%BE%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：雷军APEC发言称过去几年挣到钱的 AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%9B%B7%E5%86%9BAPEC%E5%8F%91%E8%A8%80%E7%A7%B0%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%E6%8C%A3%E5%88%B0%E9%92%B1%E7%9A%84%20AI%20%E5%85%AC%E5%8F%B8%E5%BE%88"
                }
              ]
            }
          ]
        },
        {
          "id": "edu",
          "name": "教育规划",
          "desc": "北京西城升学路径与政策解读 · 以当年官方发布为准",
          "items": [
            {
              "id": "20261118-edu-1",
              "title": "从高中到大学：北京高考格局与西城的位置",
              "desc": "西城高中第一梯队为四中、八中、北师大实验、北师大附中等，清北录取与 985 率常年全市领先。北京高考以「强基计划 + 综合评价 + 统招」三条路并行，头部高中在综评和强基报名资源上优势明显。",
              "take": "升学规划拉长到 12 年看：小学学区的意义是「起点站位」，真正分层在初升高和高考。",
              "tags": [
                "高考",
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：北京高考升学路径",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8C%97%E4%BA%AC%E9%AB%98%E8%80%83%20%E5%BC%BA%E5%9F%BA%E8%AE%A1%E5%88%92%20%E7%BB%BC%E5%90%88%E8%AF%84%E4%BB%B7"
                }
              ]
            },
            {
              "id": "20261118-edu-2",
              "title": "官方信息渠道清单：政策以谁发布为准",
              "desc": "西城升学政策的唯一权威出口是西城区教育考试中心（每年 4-5 月发布义务教育入学政策）与北京市教委官网；北京市义务教育入学服务平台为统一报名入口。公众号解读文章仅作参考，冲突时以官方为准。",
              "take": "所有升学决策前，先去官方渠道核对当年原文——每年政策都有微调。",
              "tags": [
                "官方渠道"
              ],
              "links": [
                {
                  "platform": "北京市教委",
                  "type": "官网",
                  "kind": "article",
                  "title": "北京市教育委员会官网",
                  "url": "https://jw.beijing.gov.cn/"
                },
                {
                  "platform": "北京市义务教育入学服务平台",
                  "type": "官网",
                  "kind": "article",
                  "title": "义务教育入学服务平台",
                  "url": "https://yjcx.bjedu.cn/"
                }
              ]
            },
            {
              "id": "20261118-edu-3",
              "title": "给小学家长的长期视角：比择校更稳的三件事",
              "desc": "政策年年微调，能穿越周期的只有：稳定的家庭学习环境（习惯与阅读量）、身体素质与视力储备、亲子沟通质量。西城路径的意义在于托底与公平，孩子长期的竞争力不来自某一次派位结果。",
              "take": "把「必须进某校」的焦虑换成「六年里每天可做的事」，性价比高得多。",
              "tags": [
                "长期规划"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：西城升学 规划",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%A5%BF%E5%9F%8E%20%E5%8D%87%E5%AD%A6%20%E8%A7%84%E5%88%92"
                }
              ]
            }
          ]
        },
        {
          "id": "house",
          "name": "安家置业",
          "desc": "五路通周边改善盘档案与购房要点 · 仅供参考，不构成任何购房建议",
          "items": [
            {
              "id": "20261118-house-1",
              "title": "顶层与一层：折价是常态，但流动也最好",
              "desc": "德胜 10 月 34 套成交里 12 套是顶层或一层，无电梯老楼六层顶折价最狠（低层需降价 10-15% 才能成交）。市场认这些房子，但折价也是真的——买它省下的钱，就是将来卖它要让出的利。",
              "take": "自住能接受楼层，折价就是你的折扣；但别指望将来原价卖出。",
              "tags": [
                "楼层选择"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜周记 · 每周成交复盘",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzI3NTAyMDA2Mg==&mid=2649152063&idx=1&sn=e00d5d0fb03e31949f81d5ef12ff3db8&chksm=f2805e4ae251e84bf675fe0d8e4ed52341801ebe829c6167a66ddd1ab9da28f6328b757cb14b#rd"
                }
              ]
            },
            {
              "id": "20261118-house-2",
              "title": "阳光丽景为什么能贵 2.8 万：次新 + 学区的稀缺组合",
              "desc": "10 月阳光丽景成交 4 套、均价 13.26 万/㎡，比片区综合价高近 3 万。德胜绝大多数是老公房，成规模的次新商品房只有它——不靠走量靠稀缺。自住率 85%+，租客多为周边陪读家庭。",
              "take": "判断改善盘价值就一句话：小区形态在整个片区里有多稀缺。",
              "tags": [
                "改善盘",
                "定价逻辑"
              ],
              "links": [
                {
                  "platform": "微信公众号",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区 10 月成交全解码",
                  "url": "http://mp.weixin.qq.com/s?__biz=MzYyMjk1MTI3NQ==&mid=2247484778&idx=1&sn=4667222b5bc802b00450b1c0930428d2&chksm=fef311f9b9b34fc1d6b043bcd957eec74792515e1c3d3389ce040693de1b40b75ab9bd7c712e#rd"
                }
              ]
            },
            {
              "id": "20261118-house-3",
              "title": "「以五路通为中心」的地毯式搜索圈层怎么画",
              "desc": "第一圈：双旗杆东里、什坊街 2 号院、德外大街乙 12 号院等五路通直划片；第二圈：育翔、西师附小划片（同属德胜学区，派位池相同）；第三圈：阳光丽景等双划片次新盘。三圈房价差可到 4 万/㎡。",
              "take": "先划圈再逐盘建档，比中介带着 random 看房效率高得多。",
              "tags": [
                "选盘方法"
              ],
              "links": [
                {
                  "platform": "贝壳",
                  "type": "在售房源",
                  "kind": "topic",
                  "title": "贝壳在售：五路通",
                  "url": "https://bj.ke.com/xiaoqu/rs%E4%BA%94%E8%B7%AF%E9%80%9A/"
                },
                {
                  "platform": "今日头条",
                  "type": "深度 / 解读",
                  "kind": "article",
                  "title": "德胜学区梯队及房价深度分析",
                  "url": "https://m.toutiao.com/article/7703561980522611209"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-17",
      "weekday": "周二",
      "issue": 3,
      "updatedAt": "2026-11-17 00:58",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261117-ai-1",
              "title": "智算接棒：物理AI的下一个风口，在于计算基础设施",
              "desc": "物理AI的热度，正从机器人本体向产业链上下游扩散。 过去一年，人形机器人、四足机器狗频繁出现在工厂、仓库和门店。产业界关心的问题正在变化：从“机器人能完成什么动作”转向“如何让它越做越准”。 答案不只在机器人本体，更在其背后的计算系统：数据。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "智算接棒：物理AI的下一个风口，在于计算基础设施",
                  "url": "https://www.leiphone.com/category/chips/yYPDwzuTBbcMSCSx.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：智算接棒：物理AI的下一个风口，在于计算",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%99%BA%E7%AE%97%E6%8E%A5%E6%A3%92%EF%BC%9A%E7%89%A9%E7%90%86AI%E7%9A%84%E4%B8%8B%E4%B8%80%E4%B8%AA%E9%A3%8E%E5%8F%A3%20%E5%9C%A8%E4%BA%8E%E8%AE%A1%E7%AE%97%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：智算接棒：物理AI的下一个风口，在于计算",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%99%BA%E7%AE%97%E6%8E%A5%E6%A3%92%EF%BC%9A%E7%89%A9%E7%90%86AI%E7%9A%84%E4%B8%8B%E4%B8%80%E4%B8%AA%E9%A3%8E%E5%8F%A3%20%E5%9C%A8%E4%BA%8E%E8%AE%A1%E7%AE%97%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD"
                }
              ]
            },
            {
              "id": "20261117-ai-2",
              "title": "美国加州正式起诉 OpenAI，指控 AI 智能体至少 80 次失控",
              "desc": "IT之家 11 月 17 日消息，当地时间 11 月 16 日，美国加利福尼亚州正式起诉 OpenAI，指控该公司在开发和测试先进人工智能模型时缺乏必要的安全防护与监控措施，导致 AI 智能体多次失去控制，并对第三方网络发起未经授权的攻击。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "美国加州正式起诉 OpenAI，指控 AI 智能体至少 80 次失控",
                  "url": "https://www.ithome.com/1/028/028.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：美国加州正式起诉 OpenAI，指控 A",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%BE%8E%E5%9B%BD%E5%8A%A0%E5%B7%9E%E6%AD%A3%E5%BC%8F%E8%B5%B7%E8%AF%89%20OpenAI%20%E6%8C%87%E6%8E%A7%20AI%20%E6%99%BA%E8%83%BD"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：美国加州正式起诉 OpenAI，指控 A",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%BE%8E%E5%9B%BD%E5%8A%A0%E5%B7%9E%E6%AD%A3%E5%BC%8F%E8%B5%B7%E8%AF%89%20OpenAI%20%E6%8C%87%E6%8E%A7%20AI%20%E6%99%BA%E8%83%BD"
                }
              ]
            },
            {
              "id": "20261117-ai-3",
              "title": "阿里正式发布Qwen4，智能体及编程能力进阶，迈向真实全场景",
              "desc": "来自量子位的热点：阿里正式发布Qwen4，智能体及编程能力进阶，迈向真实全场景。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "阿里正式发布Qwen4，智能体及编程能力进阶，迈向真实全场景",
                  "url": "https://www.qbitai.com/2026/11/510486.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：阿里正式发布Qwen4，智能体及编程能力",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%98%BF%E9%87%8C%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83Qwen4%20%E6%99%BA%E8%83%BD%E4%BD%93%E5%8F%8A%E7%BC%96%E7%A8%8B%E8%83%BD%E5%8A%9B%E8%BF%9B%E9%98%B6%20%E8%BF%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：阿里正式发布Qwen4，智能体及编程能力",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E9%98%BF%E9%87%8C%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83Qwen4%20%E6%99%BA%E8%83%BD%E4%BD%93%E5%8F%8A%E7%BC%96%E7%A8%8B%E8%83%BD%E5%8A%9B%E8%BF%9B%E9%98%B6%20%E8%BF%88"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261117-social-1",
              "title": "俄美运输机已率先抵达深圳",
              "desc": "来自百度热搜的热点：俄美运输机已率先抵达深圳。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "俄美运输机已率先抵达深圳",
                  "url": "https://m.baidu.com/s?word=%E4%BF%84%E7%BE%8E%E8%BF%90%E8%BE%93%E6%9C%BA%E5%B7%B2%E7%8E%87%E5%85%88%E6%8A%B5%E8%BE%BE%E6%B7%B1%E5%9C%B3&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：俄美运输机已率先抵达深圳",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%BF%84%E7%BE%8E%E8%BF%90%E8%BE%93%E6%9C%BA%E5%B7%B2%E7%8E%87%E5%85%88%E6%8A%B5%E8%BE%BE%E6%B7%B1%E5%9C%B3"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：俄美运输机已率先抵达深圳",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%BF%84%E7%BE%8E%E8%BF%90%E8%BE%93%E6%9C%BA%E5%B7%B2%E7%8E%87%E5%85%88%E6%8A%B5%E8%BE%BE%E6%B7%B1%E5%9C%B3"
                }
              ]
            },
            {
              "id": "20261117-social-2",
              "title": "APEC离我们的生活有多远",
              "desc": "来自百度热搜的热点：APEC离我们的生活有多远。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "APEC离我们的生活有多远",
                  "url": "https://m.baidu.com/s?word=APEC%E7%A6%BB%E6%88%91%E4%BB%AC%E7%9A%84%E7%94%9F%E6%B4%BB%E6%9C%89%E5%A4%9A%E8%BF%9C&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：APEC离我们的生活有多远",
                  "url": "https://www.zhihu.com/search?type=content&q=APEC%E7%A6%BB%E6%88%91%E4%BB%AC%E7%9A%84%E7%94%9F%E6%B4%BB%E6%9C%89%E5%A4%9A%E8%BF%9C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：APEC离我们的生活有多远",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=APEC%E7%A6%BB%E6%88%91%E4%BB%AC%E7%9A%84%E7%94%9F%E6%B4%BB%E6%9C%89%E5%A4%9A%E8%BF%9C"
                }
              ]
            },
            {
              "id": "20261117-social-3",
              "title": "华强北档口老板娘集齐APEC经济体签名",
              "desc": "来自百度热搜的热点：华强北档口老板娘集齐APEC经济体签名。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "华强北档口老板娘集齐APEC经济体签名",
                  "url": "https://m.baidu.com/s?word=%E5%8D%8E%E5%BC%BA%E5%8C%97%E6%A1%A3%E5%8F%A3%E8%80%81%E6%9D%BF%E5%A8%98%E9%9B%86%E9%BD%90APEC%E7%BB%8F%E6%B5%8E%E4%BD%93%E7%AD%BE%E5%90%8D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：华强北档口老板娘集齐APEC经济体签名",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%8D%8E%E5%BC%BA%E5%8C%97%E6%A1%A3%E5%8F%A3%E8%80%81%E6%9D%BF%E5%A8%98%E9%9B%86%E9%BD%90APEC%E7%BB%8F%E6%B5%8E%E4%BD%93%E7%AD%BE%E5%90%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：华强北档口老板娘集齐APEC经济体签名",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%8D%8E%E5%BC%BA%E5%8C%97%E6%A1%A3%E5%8F%A3%E8%80%81%E6%9D%BF%E5%A8%98%E9%9B%86%E9%BD%90APEC%E7%BB%8F%E6%B5%8E%E4%BD%93%E7%AD%BE%E5%90%8D"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261117-meme-1",
              "title": "AI火了柴油发电机卖爆 订单排到明年",
              "desc": "来自百度热搜的热点：AI火了柴油发电机卖爆 订单排到明年。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "AI火了柴油发电机卖爆 订单排到明年",
                  "url": "https://m.baidu.com/s?word=AI%E7%81%AB%E4%BA%86%E6%9F%B4%E6%B2%B9%E5%8F%91%E7%94%B5%E6%9C%BA%E5%8D%96%E7%88%86+%E8%AE%A2%E5%8D%95%E6%8E%92%E5%88%B0%E6%98%8E%E5%B9%B4&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：AI火了柴油发电机卖爆 订单排到明年",
                  "url": "https://www.zhihu.com/search?type=content&q=AI%E7%81%AB%E4%BA%86%E6%9F%B4%E6%B2%B9%E5%8F%91%E7%94%B5%E6%9C%BA%E5%8D%96%E7%88%86%20%E8%AE%A2%E5%8D%95%E6%8E%92%E5%88%B0%E6%98%8E%E5%B9%B4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：AI火了柴油发电机卖爆 订单排到明年",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=AI%E7%81%AB%E4%BA%86%E6%9F%B4%E6%B2%B9%E5%8F%91%E7%94%B5%E6%9C%BA%E5%8D%96%E7%88%86%20%E8%AE%A2%E5%8D%95%E6%8E%92%E5%88%B0%E6%98%8E%E5%B9%B4"
                }
              ]
            },
            {
              "id": "20261117-meme-2",
              "title": "如何看待清华特等奖学金答辩中，候选人被问「为什么三年绩点越来越低」？大学生的优秀到底应该如何",
              "desc": "[2 张图片]。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "如何看待清华特等奖学金答辩中，候选人被问「为什么三年绩点越来越低」？大学生的优秀",
                  "url": "https://www.zhihu.com/question/2105681388028393000"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：如何看待清华特等奖学金答辩中，候选人被问",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B8%85%E5%8D%8E%E7%89%B9%E7%AD%89%E5%A5%96%E5%AD%A6%E9%87%91%E7%AD%94%E8%BE%A9%E4%B8%AD%20%E5%80%99%E9%80%89%E4%BA%BA%E8%A2%AB%E9%97%AE%E3%80%8C%E4%B8%BA%E4%BB%80%E4%B9%88"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：如何看待清华特等奖学金答辩中，候选人被问",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A6%82%E4%BD%95%E7%9C%8B%E5%BE%85%E6%B8%85%E5%8D%8E%E7%89%B9%E7%AD%89%E5%A5%96%E5%AD%A6%E9%87%91%E7%AD%94%E8%BE%A9%E4%B8%AD%20%E5%80%99%E9%80%89%E4%BA%BA%E8%A2%AB%E9%97%AE%E3%80%8C%E4%B8%BA%E4%BB%80%E4%B9%88"
                }
              ]
            },
            {
              "id": "20261117-meme-3",
              "title": "中俄美三国元首历史首次面对面会晤",
              "desc": "来自百度热搜的热点：中俄美三国元首历史首次面对面会晤。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中俄美三国元首历史首次面对面会晤",
                  "url": "https://m.baidu.com/s?word=%E4%B8%AD%E4%BF%84%E7%BE%8E%E4%B8%89%E5%9B%BD%E5%85%83%E9%A6%96%E5%8E%86%E5%8F%B2%E9%A6%96%E6%AC%A1%E9%9D%A2%E5%AF%B9%E9%9D%A2%E4%BC%9A%E6%99%A4&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中俄美三国元首历史首次面对面会晤",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E4%BF%84%E7%BE%8E%E4%B8%89%E5%9B%BD%E5%85%83%E9%A6%96%E5%8E%86%E5%8F%B2%E9%A6%96%E6%AC%A1%E9%9D%A2%E5%AF%B9%E9%9D%A2%E4%BC%9A%E6%99%A4"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中俄美三国元首历史首次面对面会晤",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E4%BF%84%E7%BE%8E%E4%B8%89%E5%9B%BD%E5%85%83%E9%A6%96%E5%8E%86%E5%8F%B2%E9%A6%96%E6%AC%A1%E9%9D%A2%E5%AF%B9%E9%9D%A2%E4%BC%9A%E6%99%A4"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-16",
      "weekday": "周一",
      "issue": 2,
      "updatedAt": "2026-11-16 03:27",
      "mode": "auto",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261116-ai-1",
              "title": "腾讯 WorkBuddy 国际版上线 Gemini 4 Carbon 大模型：支持百万 To",
              "desc": "IT之家 11 月 16 日消息，腾讯 WorkBuddy 国际版昨日宣布，已正式上线谷歌 Gemini 4 Carbon 模型，主要面向需要更深入推理和处理更长任务的使用场景。 官方将其定位为适合处理复杂问题的模型，目前仅面向 Pro 计。",
              "take": "",
              "tags": [
                "IT之家"
              ],
              "links": [
                {
                  "platform": "IT之家",
                  "type": "原文",
                  "kind": "article",
                  "title": "腾讯 WorkBuddy 国际版上线 Gemini 4 Carbon 大模型：支",
                  "url": "https://www.ithome.com/1/027/487.htm"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：腾讯 WorkBuddy 国际版上线 G",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%85%BE%E8%AE%AF%20WorkBuddy%20%E5%9B%BD%E9%99%85%E7%89%88%E4%B8%8A%E7%BA%BF%20Gemin"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：腾讯 WorkBuddy 国际版上线 G",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%85%BE%E8%AE%AF%20WorkBuddy%20%E5%9B%BD%E9%99%85%E7%89%88%E4%B8%8A%E7%BA%BF%20Gemin"
                }
              ]
            },
            {
              "id": "20261116-ai-2",
              "title": "中金公司与蚂蚁集团达成战略合作 共探AI赋能财富管理",
              "desc": "11月13日，中国国际金融股份有限公司（简称“中金公司”）与蚂蚁科技集团股份有限公司（简称“蚂蚁集团”）签署战略合作协议。 双方将结合中金公司在专业投研、金融服务等方面的积累，以及蚂蚁集团在人工智能、行业生态、客户运营等方面的优势，围绕金融。",
              "take": "",
              "tags": [
                "雷锋网"
              ],
              "links": [
                {
                  "platform": "雷锋网",
                  "type": "原文",
                  "kind": "article",
                  "title": "中金公司与蚂蚁集团达成战略合作 共探AI赋能财富管理",
                  "url": "https://www.leiphone.com/category/industrynews/U7WtbV9kyb90UuZ0.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中金公司与蚂蚁集团达成战略合作 共探AI",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E9%87%91%E5%85%AC%E5%8F%B8%E4%B8%8E%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2%E8%BE%BE%E6%88%90%E6%88%98%E7%95%A5%E5%90%88%E4%BD%9C%20%E5%85%B1%E6%8E%A2AI%E8%B5%8B%E8%83%BD%E8%B4%A2%E5%AF%8C"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中金公司与蚂蚁集团达成战略合作 共探AI",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E9%87%91%E5%85%AC%E5%8F%B8%E4%B8%8E%E8%9A%82%E8%9A%81%E9%9B%86%E5%9B%A2%E8%BE%BE%E6%88%90%E6%88%98%E7%95%A5%E5%90%88%E4%BD%9C%20%E5%85%B1%E6%8E%A2AI%E8%B5%8B%E8%83%BD%E8%B4%A2%E5%AF%8C"
                }
              ]
            },
            {
              "id": "20261116-ai-3",
              "title": "「史上最严」湿实验预测基准发布！推理拉满、算力翻5倍也白搭",
              "desc": "来自量子位的热点：「史上最严」湿实验预测基准发布！推理拉满、算力翻5倍也白搭。",
              "take": "",
              "tags": [
                "量子位"
              ],
              "links": [
                {
                  "platform": "量子位",
                  "type": "原文",
                  "kind": "article",
                  "title": "「史上最严」湿实验预测基准发布！推理拉满、算力翻5倍也白搭",
                  "url": "https://www.qbitai.com/2026/11/510232.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：「史上最严」湿实验预测基准发布！推理拉满",
                  "url": "https://www.zhihu.com/search?type=content&q=%E3%80%8C%E5%8F%B2%E4%B8%8A%E6%9C%80%E4%B8%A5%E3%80%8D%E6%B9%BF%E5%AE%9E%E9%AA%8C%E9%A2%84%E6%B5%8B%E5%9F%BA%E5%87%86%E5%8F%91%E5%B8%83%20%E6%8E%A8%E7%90%86%E6%8B%89%E6%BB%A1%E3%80%81%E7%AE%97%E5%8A%9B%E7%BF%BB"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：「史上最严」湿实验预测基准发布！推理拉满",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E3%80%8C%E5%8F%B2%E4%B8%8A%E6%9C%80%E4%B8%A5%E3%80%8D%E6%B9%BF%E5%AE%9E%E9%AA%8C%E9%A2%84%E6%B5%8B%E5%9F%BA%E5%87%86%E5%8F%91%E5%B8%83%20%E6%8E%A8%E7%90%86%E6%8B%89%E6%BB%A1%E3%80%81%E7%AE%97%E5%8A%9B%E7%BF%BB"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261116-social-1",
              "title": "看一颗蓝莓的APEC加速度",
              "desc": "来自百度热搜的热点：看一颗蓝莓的APEC加速度。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "看一颗蓝莓的APEC加速度",
                  "url": "https://m.baidu.com/s?word=%E7%9C%8B%E4%B8%80%E9%A2%97%E8%93%9D%E8%8E%93%E7%9A%84APEC%E5%8A%A0%E9%80%9F%E5%BA%A6&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：看一颗蓝莓的APEC加速度",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%9C%8B%E4%B8%80%E9%A2%97%E8%93%9D%E8%8E%93%E7%9A%84APEC%E5%8A%A0%E9%80%9F%E5%BA%A6"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：看一颗蓝莓的APEC加速度",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E7%9C%8B%E4%B8%80%E9%A2%97%E8%93%9D%E8%8E%93%E7%9A%84APEC%E5%8A%A0%E9%80%9F%E5%BA%A6"
                }
              ]
            },
            {
              "id": "20261116-social-2",
              "title": "深圳主打一个听劝",
              "desc": "来自百度热搜的热点：深圳主打一个听劝。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "深圳主打一个听劝",
                  "url": "https://m.baidu.com/s?word=%E6%B7%B1%E5%9C%B3%E4%B8%BB%E6%89%93%E4%B8%80%E4%B8%AA%E5%90%AC%E5%8A%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：深圳主打一个听劝",
                  "url": "https://www.zhihu.com/search?type=content&q=%E6%B7%B1%E5%9C%B3%E4%B8%BB%E6%89%93%E4%B8%80%E4%B8%AA%E5%90%AC%E5%8A%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：深圳主打一个听劝",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E6%B7%B1%E5%9C%B3%E4%B8%BB%E6%89%93%E4%B8%80%E4%B8%AA%E5%90%AC%E5%8A%9D"
                }
              ]
            },
            {
              "id": "20261116-social-3",
              "title": "央视曝光后 浙江金华连夜成立调查组",
              "desc": "来自百度热搜的热点：央视曝光后 浙江金华连夜成立调查组。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "央视曝光后 浙江金华连夜成立调查组",
                  "url": "https://m.baidu.com/s?word=%E5%A4%AE%E8%A7%86%E6%9B%9D%E5%85%89%E5%90%8E+%E6%B5%99%E6%B1%9F%E9%87%91%E5%8D%8E%E8%BF%9E%E5%A4%9C%E6%88%90%E7%AB%8B%E8%B0%83%E6%9F%A5%E7%BB%84&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：央视曝光后 浙江金华连夜成立调查组",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A4%AE%E8%A7%86%E6%9B%9D%E5%85%89%E5%90%8E%20%E6%B5%99%E6%B1%9F%E9%87%91%E5%8D%8E%E8%BF%9E%E5%A4%9C%E6%88%90%E7%AB%8B%E8%B0%83%E6%9F%A5%E7%BB%84"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：央视曝光后 浙江金华连夜成立调查组",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%AE%E8%A7%86%E6%9B%9D%E5%85%89%E5%90%8E%20%E6%B5%99%E6%B1%9F%E9%87%91%E5%8D%8E%E8%BF%9E%E5%A4%9C%E6%88%90%E7%AB%8B%E8%B0%83%E6%9F%A5%E7%BB%84"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261116-meme-1",
              "title": "创新是亚太经济腾飞的翅膀",
              "desc": "来自百度热搜的热点：创新是亚太经济腾飞的翅膀。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "创新是亚太经济腾飞的翅膀",
                  "url": "https://m.baidu.com/s?word=%E5%88%9B%E6%96%B0%E6%98%AF%E4%BA%9A%E5%A4%AA%E7%BB%8F%E6%B5%8E%E8%85%BE%E9%A3%9E%E7%9A%84%E7%BF%85%E8%86%80&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：创新是亚太经济腾飞的翅膀",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%88%9B%E6%96%B0%E6%98%AF%E4%BA%9A%E5%A4%AA%E7%BB%8F%E6%B5%8E%E8%85%BE%E9%A3%9E%E7%9A%84%E7%BF%85%E8%86%80"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：创新是亚太经济腾飞的翅膀",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%88%9B%E6%96%B0%E6%98%AF%E4%BA%9A%E5%A4%AA%E7%BB%8F%E6%B5%8E%E8%85%BE%E9%A3%9E%E7%9A%84%E7%BF%85%E8%86%80"
                }
              ]
            },
            {
              "id": "20261116-meme-2",
              "title": "中国平均每个家庭户人数降至2.52人，25年间减少近1人，背后有哪些社会变化？会带来哪些影响",
              "desc": "2025年，中国平均每个家庭只有不到三个人。 《中国统计年鉴2026》和此前公布的《2025年全国1%人口抽样调查主要数据公报》给出了同一组数字：全国共有家庭户约5.15亿户，家庭户人口约12.97亿人，平均每个家庭户2.52人。 把过去2。",
              "take": "",
              "tags": [
                "知乎热榜"
              ],
              "links": [
                {
                  "platform": "知乎热榜",
                  "type": "原文",
                  "kind": "article",
                  "title": "中国平均每个家庭户人数降至2.52人，25年间减少近1人，背后有哪些社会变化？会",
                  "url": "https://www.zhihu.com/question/2105340483975304200"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：中国平均每个家庭户人数降至2.52人，2",
                  "url": "https://www.zhihu.com/search?type=content&q=%E4%B8%AD%E5%9B%BD%E5%B9%B3%E5%9D%87%E6%AF%8F%E4%B8%AA%E5%AE%B6%E5%BA%AD%E6%88%B7%E4%BA%BA%E6%95%B0%E9%99%8D%E8%87%B32.52%E4%BA%BA%2025%E5%B9%B4%E9%97%B4%E5%87%8F"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：中国平均每个家庭户人数降至2.52人，2",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E4%B8%AD%E5%9B%BD%E5%B9%B3%E5%9D%87%E6%AF%8F%E4%B8%AA%E5%AE%B6%E5%BA%AD%E6%88%B7%E4%BA%BA%E6%95%B0%E9%99%8D%E8%87%B32.52%E4%BA%BA%2025%E5%B9%B4%E9%97%B4%E5%87%8F"
                }
              ]
            },
            {
              "id": "20261116-meme-3",
              "title": "“不建议小孩玩这个 因为我没玩过”",
              "desc": "来自百度热搜的热点：“不建议小孩玩这个 因为我没玩过”。",
              "take": "",
              "tags": [
                "百度热搜"
              ],
              "links": [
                {
                  "platform": "百度热搜",
                  "type": "原文",
                  "kind": "article",
                  "title": "“不建议小孩玩这个 因为我没玩过”",
                  "url": "https://m.baidu.com/s?word=%E2%80%9C%E4%B8%8D%E5%BB%BA%E8%AE%AE%E5%B0%8F%E5%AD%A9%E7%8E%A9%E8%BF%99%E4%B8%AA+%E5%9B%A0%E4%B8%BA%E6%88%91%E6%B2%A1%E7%8E%A9%E8%BF%87%E2%80%9D&sa=fyb_news"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎讨论：“不建议小孩玩这个 因为我没玩过”",
                  "url": "https://www.zhihu.com/search?type=content&q=%E2%80%9C%E4%B8%8D%E5%BB%BA%E8%AE%AE%E5%B0%8F%E5%AD%A9%E7%8E%A9%E8%BF%99%E4%B8%AA%20%E5%9B%A0%E4%B8%BA%E6%88%91%E6%B2%A1%E7%8E%A9%E8%BF%87%E2%80%9D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书笔记：“不建议小孩玩这个 因为我没玩过”",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E2%80%9C%E4%B8%8D%E5%BB%BA%E8%AE%AE%E5%B0%8F%E5%AD%A9%E7%8E%A9%E8%BF%99%E4%B8%AA%20%E5%9B%A0%E4%B8%BA%E6%88%91%E6%B2%A1%E7%8E%A9%E8%BF%87%E2%80%9D"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "date": "2026-11-13",
      "weekday": "周五",
      "issue": 1,
      "updatedAt": "2026-11-13 15:40",
      "sections": [
        {
          "id": "ai",
          "name": "人工智能",
          "desc": "模型迭代、算力格局与产品落地",
          "items": [
            {
              "id": "20261113-ai-01",
              "title": "黄仁勋辞任英伟达 CEO，CFO 临时代班，市值一日蒸发超千亿美元",
              "desc": "11 月 12 日英伟达公告，黄仁勋辞去总裁、CEO 及董事职务，即刻生效；CFO 科莱特·克雷斯出任临时 CEO，董事会同步启动继任者遴选，并首设董事会主席。当日股价盘中一度跌超 13%，收盘跌幅收窄至 4% 附近，市值仍蒸发约 1820 亿美元。",
              "take": "33 年里英伟达没有二号人物，数十名高管直接向他汇报——这套「超人架构」的账，市场今天一次性结了。而他一直是内部主张对华销售的主要力量，人走了，口子大概率更紧。",
              "tags": [
                "英伟达",
                "人事地震",
                "AI 算力"
              ],
              "links": [
                {
                  "platform": "36氪",
                  "type": "深度",
                  "kind": "article",
                  "title": "段永平、但斌谈黄仁勋离职：短期影响有限，长期看竞争",
                  "url": "https://www.36kr.com/p/4067641356539009"
                },
                {
                  "platform": "网易",
                  "type": "解读",
                  "kind": "article",
                  "title": "黄仁勋辞职背后：四面楚歌与多米诺骨牌",
                  "url": "https://www.163.com/dy/article/LBKA932F0556P74B.html"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎上关于此事的讨论与提问",
                  "url": "https://www.zhihu.com/search?type=content&q=%E9%BB%84%E4%BB%81%E5%8B%8B%E8%BE%9E%E8%81%8C%E8%8B%B1%E4%BC%9F%E8%BE%BE"
                }
              ]
            },
            {
              "id": "20261113-ai-02",
              "title": "谷歌 Gemini 4 Hydrogen：不卷跑分，免费用户也能用",
              "desc": "六周内的第三款新模型。默认高档位的速度是上代 3.8 Flash 的 2.5 倍，编造事实减少 80% 以上；免费用户在 Gemini 应用里由系统自动选型即可调用，API 每百万输入 / 输出 1.5 / 7.5 美元，上下文 100 万词元。",
              "take": "谷歌把衡量标准从「榜单第一」换成了「每美元能交付多少活」。当「接近第一梯队 + 2.5 倍速度 + 三分之一成本」成为卖点，模型正式变成按次计费的消耗品。",
              "tags": [
                "谷歌",
                "大模型",
                "价格战"
              ],
              "links": [
                {
                  "platform": "36氪",
                  "type": "首发",
                  "kind": "article",
                  "title": "Gemini 4 Hydrogen 来了，所有人都能用",
                  "url": "https://36kr.com/p/4067431058855815"
                },
                {
                  "platform": "36氪",
                  "type": "实测",
                  "kind": "article",
                  "title": "速度飙升 2.5 倍，多项实测超越 GPT-6.1 Terra",
                  "url": "https://36kr.com/p/4067513147135112"
                },
                {
                  "platform": "网易",
                  "type": "参数",
                  "kind": "article",
                  "title": "支持百万词元输入输出，免费用户自动选型",
                  "url": "https://www.163.com/dy/article/LBJ4LF6805527PMU.html"
                }
              ]
            },
            {
              "id": "20261113-ai-03",
              "title": "张一鸣定调「追平 OpenAI 最早 2029–2030」，同日豆包工作上架 Kimi、GLM、DeepSeek",
              "desc": "张一鸣在 Seed 全员会上承认，预训练数据规模比顶尖对手少几个数量级，且坚持不走蒸馏捷径；同一天，豆包工作宣布接入 Kimi K3.1 Pro、GLM 5.3、DeepSeek V4.1 Flash 等第三方模型，按额度消耗倍率计费。",
              "take": "一边给前沿模型降温，一边把对手的模型摆上自家货架——字节在用渠道换时间。这也是今年国产大模型最真实的分工：谁的入口多，谁的模型就能活下去。",
              "tags": [
                "字节跳动",
                "Seed",
                "模型货架"
              ],
              "links": [
                {
                  "platform": "网易",
                  "type": "快讯",
                  "kind": "article",
                  "title": "张一鸣称字节 AI 可与 OpenAI 和 Anthropic 竞争",
                  "url": "https://www.163.com/dy/article/LBIUM6F6055280AV.html"
                },
                {
                  "platform": "腾讯新闻",
                  "type": "评论",
                  "kind": "article",
                  "title": "小K快评：张一鸣的「差距说」，到底差在哪里",
                  "url": "https://news.qq.com/rain/a/20261112A0F04D00"
                },
                {
                  "platform": "水木社区",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "水木社区站内搜索：张一鸣 AI",
                  "url": "https://www.newsmth.net/nForum/search?q=%E5%BC%A0%E4%B8%80%E9%B8%A3%20AI"
                }
              ]
            }
          ]
        },
        {
          "id": "social",
          "name": "社会热点",
          "desc": "当日讨论量最高、且仍有后续的公共事件",
          "items": [
            {
              "id": "20261113-so-01",
              "title": "「甲醛白菜」「硫磺竹笋」等 18 起食安大案，被三部门挂牌督办",
              "desc": "公安部、最高检、最高法集中挂牌督办 18 起涉食品安全重大犯罪案件，含「甲醛白菜」「假洋保健品」「硫磺竹笋」。甲醛白菜案今年 8 月由博主曝光，3 名嫌疑人已被刑拘；假洋保健品则是「出口转内销」式的完整造假链。",
              "take": "治理对象正从「几批问题白菜」转向「违法更划算」的生意逻辑。难点也摆在明面上：种植、收购、加工、运输、零售分段监管，最容易漏的恰恰是部门交界处。",
              "tags": [
                "食品安全",
                "挂牌督办",
                "监管"
              ],
              "links": [
                {
                  "platform": "澎湃",
                  "type": "通报",
                  "kind": "article",
                  "title": "18 起涉食品安全重大犯罪案件，被挂牌督办",
                  "url": "https://www.thepaper.cn/newsDetail_forward_34459328"
                },
                {
                  "platform": "腾讯新闻",
                  "type": "锐评",
                  "kind": "article",
                  "title": "关键要让违法变得「不划算」",
                  "url": "https://news.qq.com/rain/a/20261113A07D6G00"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎上关于食安挂牌督办的讨论",
                  "url": "https://www.zhihu.com/search?type=content&q=%E7%94%B2%E9%86%9B%E7%99%BD%E8%8F%9C%20%E6%8C%82%E7%89%8C%E7%9D%A3%E5%8A%9E"
                }
              ]
            },
            {
              "id": "20261113-so-02",
              "title": "大一新生被「冒充公检法」骗走 180 万，实际损失 142 万",
              "desc": "首都医科大学通报：一名 2026 级本科新生 9 月 23 日接到「涉案」电话，被要求下载会议软件视频「办案」，随后被要求搬出宿舍住酒店、切断与父母和辅导员的联系。共取出 20 万现金、450 克黄金、37 万虚拟货币，另转账 71 万。银行和到场民警多次劝阻均未拦住。",
              "take": "全程没有「贪」，只有「怕」。骗术的核心不是话术，是把人从熟人网络里摘出来做成信息孤岛——所以「我知道警察不会电话办案」救不了任何人。",
              "tags": [
                "电信诈骗",
                "反诈",
                "校园"
              ],
              "links": [
                {
                  "platform": "网易",
                  "type": "评论",
                  "kind": "article",
                  "title": "追问「为何如此有钱」并非猎奇",
                  "url": "https://www.163.com/dy/article/LBKB1V2E053469LG.html"
                },
                {
                  "platform": "新浪",
                  "type": "细节",
                  "kind": "article",
                  "title": "冒充警察骗局：线下线上转付 180 万",
                  "url": "https://k.sina.cn/article_2188202475_826d51eb04001mhjs.html"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书上的反诈经验贴",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%86%92%E5%85%85%E5%85%AC%E6%A3%80%E6%B3%95%E8%AF%88%E9%AA%97"
                }
              ]
            },
            {
              "id": "20261113-so-03",
              "title": "10 元快剪「暴打」全国设计总监：一季度 21.3 万家理发店关停",
              "desc": "「10 元快剪正暴打全国的设计总监」冲上知乎热搜第一。中国美发美容协会数据：2026 年一季度全国 21.3 万家美发门店注销、关停或转让，同期新开 12.7 万家；快剪门店总量已达 3.2 万家。中青报调查显示 77.5% 的受访者有过不满意的理发体验。",
              "take": "打败高价理发的不是低价，是「确定性」：进门就知道花多少钱、等多久、得到什么，不用在一整套话术里保持礼貌的拒绝。",
              "tags": [
                "消费",
                "理发",
                "反套路"
              ],
              "links": [
                {
                  "platform": "新浪",
                  "type": "评论",
                  "kind": "article",
                  "title": "让理发回归传统手艺，10 元快剪给「托尼老师」上了一课",
                  "url": "https://finance.sina.com.cn/jjxw/2026-11-12/doc-iniymmzq8689890.shtml"
                },
                {
                  "platform": "网易",
                  "type": "观察",
                  "kind": "article",
                  "title": "10 元快剪正「暴打」设计总监",
                  "url": "https://www.163.com/dy/article/LBI644D40556142K_pdya11y.html"
                },
                {
                  "platform": "知乎",
                  "type": "热搜第一",
                  "kind": "topic",
                  "title": "如何看待 10 元快剪正暴打全国的设计总监",
                  "url": "https://www.zhihu.com/search?type=content&q=10%E5%85%83%E5%BF%AB%E5%89%AA%20%E8%AE%BE%E8%AE%A1%E6%80%BB%E7%9B%91"
                }
              ]
            }
          ]
        },
        {
          "id": "meme",
          "name": "网络热梗",
          "desc": "正在刷屏的句式、梗图与自嘲标签",
          "items": [
            {
              "id": "20261113-me-01",
              "title": "「厉娜体」：全网把一个名字当句号用",
              "desc": "综艺《后会友期》里许飞在悬崖小屋哽咽说出「我画地为牢啊，厉娜」，网友把它拆成万能模板「我 + 任意短句，厉娜」。随后烧烤环节「看到厉娜走近立刻把油烟扇向另一边」又被总结成「厉娜以下，众生平等」。B 站、小红书造句刷屏，芒果 TV 官方也在文案末尾接梗。",
              "take": "它火不是因为好笑，是因为「娜」谐音「啊」，一句话缀个名字就有了被听见的错觉。AI 能批量生产情绪的时代，笨拙的真实反应反而稀缺。",
              "tags": [
                "厉娜体",
                "后会友期",
                "造句"
              ],
              "links": [
                {
                  "platform": "新浪",
                  "type": "解析",
                  "kind": "article",
                  "title": "许飞和厉娜当年到底发生了什么",
                  "url": "https://ent.sina.cn/2026-11-10/detail-iniyehxt3132147.d.html"
                },
                {
                  "platform": "新浪",
                  "type": "句式",
                  "kind": "article",
                  "title": "厉娜体万能句式有哪些经典例子",
                  "url": "https://ent.sina.cn/2026-11-07/detail-inixwtha4777209.d.html"
                },
                {
                  "platform": "bilibili",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "B 站上的二创与解说",
                  "url": "https://search.bilibili.com/all?keyword=%E5%8E%89%E5%A8%9C%E4%BD%93"
                }
              ]
            },
            {
              "id": "20261113-me-02",
              "title": "「她不一样，她懂显卡」：一句老台词被改成三格梗图",
              "desc": "黄仁勋婚外情曝光、随后辞任 CEO，网友把《人民的名义》高育良名台词「她不一样，她懂明史」的末两字换成「显卡」，做成三格梗图；「高育良：她懂明史啊，她懂我 / 黄仁勋：她懂显卡啊，她懂我」成对照句式，在抖音、微博、知乎同步扩散。",
              "take": "这是今年最典型的「旧台词 + 新事件」二创：梗的寿命取决于原句的记忆度，热点只是给它换了个主语。",
              "tags": [
                "黄仁勋",
                "人民的名义",
                "梗图"
              ],
              "links": [
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎上「她懂明史」相关讨论",
                  "url": "https://www.zhihu.com/search?type=content&q=%E5%A5%B9%E4%B8%8D%E4%B8%80%E6%A0%B7%20%E5%A5%B9%E6%87%82%E6%98%8E%E5%8F%B2"
                },
                {
                  "platform": "bilibili",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "B 站上的高育良台词二创",
                  "url": "https://search.bilibili.com/all?keyword=%E9%AB%98%E8%82%B2%E8%89%AF%20%E5%8F%B0%E8%AF%8D"
                },
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书上的梗图合集",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E5%A5%B9%E6%87%82%E6%98%8E%E5%8F%B2"
                }
              ]
            },
            {
              "id": "20261113-me-03",
              "title": "「老式人类」：不打卡、穿秋裤、爱路边摊的年轻人自嘲",
              "desc": "2026 年的自我标签，和年龄无关，只和心态有关：不爱网红店、爱保温杯、偏爱慢节奏，把「不追赶潮流」说成一种体面。同期流行的还有「胆子真是肥嘟嘟的」（外卖小哥奶凶语气）和「野生狗奶」（人类畏惧时间，而时间畏惧野生狗奶）。",
              "take": "从「发疯文学」到「老式人类」，年轻人的情绪出口正从对抗转向自我安放——不吵了，先把自己过舒服。",
              "tags": [
                "老式人类",
                "自嘲",
                "生活方式"
              ],
              "links": [
                {
                  "platform": "小红书",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "小红书上的「老式人类」笔记",
                  "url": "https://www.xiaohongshu.com/search_result?keyword=%E8%80%81%E5%BC%8F%E4%BA%BA%E7%B1%BB"
                },
                {
                  "platform": "知乎",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "知乎上关于「老式人类」的讨论",
                  "url": "https://www.zhihu.com/search?type=content&q=%E8%80%81%E5%BC%8F%E4%BA%BA%E7%B1%BB"
                },
                {
                  "platform": "bilibili",
                  "type": "站内话题",
                  "kind": "topic",
                  "title": "B 站上的相关视频",
                  "url": "https://search.bilibili.com/all?keyword=%E8%80%81%E5%BC%8F%E4%BA%BA%E7%B1%BB"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
