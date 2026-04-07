import { Customer, Interaction, Script, Task } from './types';

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: '王总',
    company: '宏达电子工业',
    title: '首席执行官',
    email: 'wang.ceo@hightech.com.tw',
    location: '台北市信义区忠孝东路五段',
    value: 'High',
    sentiment: 'Positive',
    tags: ['战略级客户', '科技制造', 'AI 优先', '高决策权'],
    ltv: '¥2.4M+',
    disc: { d: 75, i: 25, s: 38, c: 62 },
    lifestyle: ['长跑爱好者', '精品酒收藏', '哲学与历史书籍'],
    healthSummary: '精力充沛，近期体检显示身体状况极佳，保持规律健身习惯。',
    responseSpeed: '即时 (5-10分钟内)',
    preferredChannel: '加密邮件 (Proton)',
    activeTime: '07:00 - 09:30',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB68-KbB1RnTtAWY5xyTtFFlI7g8-jUMet65YZpgI-NdWKYYPiNxBmNxKBlZdO5RiclTB0jhDQvOri-VbZn9TCkVydI8QBrcErxIXAFWCANpGgyuVjmdHh8OLHJAAilw3S6njYBk7VbPr6WINkxzTQ1sc5liS0aEejOFWNlSXfkqtGPgpsqsIe0SC3yVUqPEmvw2_dBmCTNUNwntct20KTpSM2PZY5437zVakHA0eWeoGqFJAQM-BSv8Z6h7PeLVV4lYcPDLpQ77evx'
  },
  {
    id: '2',
    name: '陈思远',
    company: '战略合伙人',
    title: '首席运营官',
    email: 'chen.coo@strategy.com',
    location: '上海市浦东新区',
    value: 'High',
    sentiment: 'Positive',
    tags: ['决策者', '长期合作', '高潜力'],
    ltv: '¥1.8M+',
    disc: { d: 65, i: 45, s: 50, c: 40 },
    lifestyle: ['高尔夫', '艺术收藏'],
    healthSummary: '健康状况良好。',
    responseSpeed: '快速',
    preferredChannel: '微信',
    activeTime: '09:00 - 18:00',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTG0l1kU9CdDn2FVXUPKnI788NOWpj1-FZo7T-yjkKCaAkhzhvPYE4BghrbZQzayZ5sMTJhZFo9K-dNVw0jLqzFDmQYbxija-zVmFOcDlZ1gMXUbAw2MH75qVNhoQ7fJn3RCEAngJqj63Rx_qxdPbL5JMjvdXg6h-QmzmAOq_slFEkp3mqZ0Cges7gGK6dWX--pwhKg_RviBscTeOAg7Y0gHfCH4AZsAbpZP_HHP7-bh66zLP6P9RJpjKwQapWEMDND9YwxJ5qFoJU'
  }
];

export const MOCK_INTERACTIONS: Interaction[] = [
  {
    id: '101',
    customerId: '1',
    customerName: '王总',
    company: '宏达电子',
    type: 'Voice Call',
    date: '2024年5月24日',
    time: '14:30',
    summary: '探讨了Q3季度的预算分配计划，重点关注数字化车间的二期扩容项目。王总表现出对AI质检模块的强烈兴趣。',
    tags: ['语音通话', '高优先级'],
    priority: 'High'
  },
  {
    id: '102',
    customerId: '3',
    customerName: '张经理',
    company: '未来科技集团',
    type: 'Meeting',
    date: '2024年5月24日',
    time: '09:15',
    summary: '季度复盘会议。确认了上月交付的云服务性能指标完全达标。讨论了下月开始的年度服务续约流程。',
    tags: ['线下会议']
  },
  {
    id: '103',
    customerId: '4',
    customerName: '李总',
    company: '恒生资本',
    type: 'Email',
    date: '2024年5月23日',
    time: '17:45',
    summary: '发送了修订后的合作意向书。包含了关于数据安全保障的补充条款，正在等待法务团队审核回复。',
    tags: ['商务邮件']
  }
];

export const MOCK_SCRIPTS: Script[] = [
  {
    id: 's1',
    category: 'Opening',
    title: '初次致电',
    description: '建立第一印象，激发客户兴趣。',
    content: '“您好，[客户姓名]，我是 [公司名] 的 [您的名字]。我们最近通过数据分析注意到 [行业痛点]，并帮助了类似规模的企业降低了 30% 的运营成本。我想花两分钟时间听听您目前在这一块的挑战。”'
  },
  {
    id: 's2',
    category: 'Objection',
    title: '处理价格疑虑',
    description: '专业化解疑虑，将阻力转化为动力。',
    content: '“我完全理解您对预算的关注。其实很多客户最初也是这么想的。不过如果我们从 [投资回报率] 的角度来看，这套系统平均在 6 个月内就能回本。您是更看重初期的投入，还是长期的降本增效呢？”'
  },
  {
    id: 's3',
    category: 'Closing',
    title: '确认意向',
    description: '临门一脚，促成最终转化。',
    content: '“既然我们已经确认了这套方案能解决您提到的 [具体问题]，而且实施周期也非常契合您的季度计划。如果我们今天能定下来，我们可以立即为您锁定首批专家支持名额，您看怎么样？”'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: '客户会议',
    description: '审查北部地区的第三季度扩展提案。',
    time: '14:00',
    type: 'Meeting',
    status: 'Pending',
    client: 'Marcus Chen',
    clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-gaVQDKdBS7JUoL0G2lVhowCQhzG8Edy6cnhMlS6C7rF1LxWwvIlF6L3vxPYZr1KtVeF00klneK2EqL966MubB-1QlMmpWVHa_Bcx4exh6sizdSw7K8_325EhG1Yw7FwJFmQUHQVOpFZErKSIOUtQm2uaOBgsw8_UtMjiGfCAcFzBZqcuw48MDhqqRYt1bASRu_XvtaMKFwU_nGbNlDAMubABYJNo-U5HAbtSI5QS0qKJZ2UEhSjggHR1IjpSBDeQLjvB-9PbU2Pk'
  },
  {
    id: 't2',
    title: '跟进 A 项目',
    description: '向采购主管发送所需的文档。',
    time: '稍后',
    type: 'Follow-up',
    status: 'Pending'
  }
];
