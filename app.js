/* 腾农花卉 · 手机端前端原型（零依赖，纯 HTML/CSS/JS） */
(() => {
  'use strict'

  const KEY = 'tengnong-flower-v1'
  const DEMO_KEY = 'tengnong-demo-v1'
  // 正式版构建会注入 window.__PROD__ = true，此时演示模式被彻底关掉
  const IS_PROD = typeof window !== 'undefined' && window.__PROD__ === true
  // 带 ?demo=1 打开即为演示模式：独立存储，不碰真实数据，每次进入自动回到演示初始状态
  const isDemo = !IS_PROD && typeof location !== 'undefined' && (new URLSearchParams(location.search).has('demo') || window.__DEMO__ === true)
  const STORE_KEY = isDemo ? DEMO_KEY : KEY

  const seed = {
    areas: [
      { id: 'a1', name: '一分地片区', note: '东边大棚一带' },
      { id: 'a2', name: '二号片区', note: '河堤南侧' },
      { id: 'a3', name: '老基地片区', note: '老棚区' },
      { id: 'a4', name: '南河湾片区', note: '河南岸新棚区' },
    ],
    customers: [
      { id: 'c1', name: '王建国', gender: '男', birthday: '1978-04-12', address: '城郊乡李庄村 18 号', areaId: 'a1', landArea: 3.2 },
      { id: 'c2', name: '刘桂兰', gender: '女', birthday: '1965-09-23', address: '城郊乡李庄村 26 号', areaId: 'a1', landArea: 2.5 },
      { id: 'c3', name: '张国平', gender: '男', birthday: '1982-11-05', address: '城关镇南街 41 号', areaId: 'a2', landArea: 4 },
      { id: 'c4', name: '陈秀英', gender: '女', birthday: '1971-02-18', address: '城郊乡王楼村 7 号', areaId: 'a2', landArea: 1.8 },
      { id: 'c5', name: '李长富', gender: '男', birthday: '1959-06-30', address: '老基地家属院 3 排 2 号', areaId: 'a3', landArea: 5.6 },
      { id: 'c6', name: '赵德明', gender: '男', birthday: '1975-08-16', address: '城郊乡李庄村 33 号', areaId: 'a1', landArea: 2.8 },
      { id: 'c7', name: '孙玉梅', gender: '女', birthday: '1980-03-09', address: '城关镇北关街 12 号', areaId: 'a2', landArea: 3.4 },
      { id: 'c8', name: '周文斌', gender: '男', birthday: '1968-12-21', address: '老基地家属院 5 排 1 号', areaId: 'a3', landArea: 4.2 },
      { id: 'c9', name: '吴晓燕', gender: '女', birthday: '1986-07-14', address: '南河湾村 9 号', areaId: 'a4', landArea: 6 },
      { id: 'c10', name: '郑大山', gender: '男', birthday: '1972-05-03', address: '南河湾村 21 号', areaId: 'a4', landArea: 5.2 },
      { id: 'c11', name: '马丽', gender: '女', birthday: '1990-01-27', address: '城关镇南街 58 号', areaId: 'a2', landArea: 2.2 },
      { id: 'c12', name: '黄志强', gender: '男', birthday: '1963-10-08', address: '老基地家属院 1 排 4 号', areaId: 'a3', landArea: 3.6 },
    ],
    contracts: [
      { id: 't1', kind: 'company', name: '城郊农业开发公司', landArea: 12, startDate: '2024-01-01', endDate: '2026-12-31', rent: 9600, escalation: '每年递增 5%', note: '' },
      { id: 't2', kind: 'company', name: '绿丰源种植合作社', landArea: 8.5, startDate: '2025-01-01', endDate: '2027-12-31', rent: 6800, escalation: '每年递增 3%', note: '到期优先续租' },
      { id: 't3', kind: 'private', name: '张国平', landArea: 4, startDate: '2025-03-01', endDate: '2028-02-28', rent: 3200, escalation: '三年不变', note: '' },
      { id: 't4', kind: 'private', name: '王建国', landArea: 3.2, startDate: '2025-01-01', endDate: '2027-12-31', rent: 2560, escalation: '每年递增 3%', note: '' },
      { id: 't5', kind: 'rent-out', areaId: 'a1', name: '王建国', landArea: 3.2, startDate: '2025-01-01', endDate: '2027-12-31', rent: 2560, escalation: '每年递增 3%', note: '' },
      { id: 't6', kind: 'rent-out', areaId: 'a1', name: '刘桂兰', landArea: 2.5, startDate: '2025-06-01', endDate: '2028-05-31', rent: 2000, escalation: '两年不变', note: '' },
      { id: 't7', kind: 'rent-out', areaId: 'a2', name: '张国平', landArea: 4, startDate: '2025-03-01', endDate: '2028-02-28', rent: 3200, escalation: '三年不变', note: '' },
      { id: 't8', kind: 'rent-out', areaId: 'a4', name: '吴晓燕', landArea: 6, startDate: '2026-01-01', endDate: '2028-12-31', rent: 5400, escalation: '每年递增 4%', note: '' },
      { id: 't9', kind: 'adjust', name: '陈秀英', landArea: 1.8, startDate: '2025-09-01', endDate: '2026-08-31', rent: 1440, escalation: '按亩均价调整', note: '' },
      { id: 't10', kind: 'adjust', name: '周文斌', landArea: 4.2, startDate: '2026-03-01', endDate: '2027-02-28', rent: 3360, escalation: '地块互换后调整', note: '' },
    ],
    // 水电费按「抄表读数」记账：本期用量 = 上月度数 − 本月度数；总计 = 用量 × 单价 + 额外费用（含水机费用、损耗）
    water: [
      { id: 'w1', areaId: 'a1', customerId: 'c1', month: '2026-09', prev: 155, reading: 120, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w2', areaId: 'a1', customerId: 'c1', month: '2026-10', prev: 194, reading: 155, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w3', areaId: 'a1', customerId: 'c1', month: '2026-11', prev: 236, reading: 194, price: 2.2, extra: 5, paid: false, note: '含管网维护费' },
      { id: 'w4', areaId: 'a1', customerId: 'c2', month: '2026-10', prev: 117, reading: 88, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w5', areaId: 'a1', customerId: 'c2', month: '2026-11', prev: 143, reading: 117, price: 2.2, extra: 0, paid: false, note: '' },
      { id: 'w6', areaId: 'a1', customerId: 'c6', month: '2026-11', prev: 93, reading: 60, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w7', areaId: 'a2', customerId: 'c3', month: '2026-10', prev: 261, reading: 210, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w8', areaId: 'a2', customerId: 'c3', month: '2026-11', prev: 316, reading: 261, price: 2.2, extra: 0, paid: false, note: '' },
      { id: 'w9', areaId: 'a2', customerId: 'c4', month: '2026-11', prev: 66, reading: 45, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w10', areaId: 'a2', customerId: 'c7', month: '2026-11', prev: 170, reading: 130, price: 2.2, extra: 0, paid: false, note: '' },
      { id: 'w11', areaId: 'a3', customerId: 'c5', month: '2026-10', prev: 368, reading: 300, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w12', areaId: 'a3', customerId: 'c8', month: '2026-11', prev: 309, reading: 250, price: 2.2, extra: 0, paid: true, note: '' },
      { id: 'w13', areaId: 'a4', customerId: 'c9', month: '2026-11', prev: 505, reading: 410, price: 2.2, extra: 10, paid: false, note: '' },
      { id: 'w14', areaId: 'a4', customerId: 'c10', month: '2026-11', prev: 465, reading: 380, price: 2.2, extra: 0, paid: true, note: '' },
    ],
    electric: [
      { id: 'e1', areaId: 'a1', customerId: 'c1', month: '2026-09', prev: 919, reading: 820, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e2', areaId: 'a1', customerId: 'c1', month: '2026-10', prev: 1035, reading: 919, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e3', areaId: 'a1', customerId: 'c1', month: '2026-11', prev: 1327, reading: 1035, price: 0.85, extra: 12, paid: false, note: '' },
      { id: 'e4', areaId: 'a1', customerId: 'c2', month: '2026-10', prev: 802, reading: 640, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e5', areaId: 'a1', customerId: 'c2', month: '2026-11', prev: 981, reading: 802, price: 0.85, extra: 0, paid: false, note: '' },
      { id: 'e6', areaId: 'a1', customerId: 'c6', month: '2026-11', prev: 707, reading: 500, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e7', areaId: 'a2', customerId: 'c3', month: '2026-10', prev: 1559, reading: 1200, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e8', areaId: 'a2', customerId: 'c3', month: '2026-11', prev: 1935, reading: 1559, price: 0.85, extra: 0, paid: false, note: '' },
      { id: 'e9', areaId: 'a2', customerId: 'c4', month: '2026-11', prev: 566, reading: 420, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e10', areaId: 'a2', customerId: 'c7', month: '2026-11', prev: 1295, reading: 980, price: 0.85, extra: 0, paid: false, note: '' },
      { id: 'e11', areaId: 'a3', customerId: 'c5', month: '2026-11', prev: 966, reading: 760, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e12', areaId: 'a3', customerId: 'c8', month: '2026-11', prev: 1387, reading: 1100, price: 0.85, extra: 0, paid: true, note: '' },
      { id: 'e13', areaId: 'a4', customerId: 'c9', month: '2026-11', prev: 2282, reading: 1800, price: 0.85, extra: 20, paid: false, note: '' },
      { id: 'e14', areaId: 'a4', customerId: 'c10', month: '2026-11', prev: 1933, reading: 1500, price: 0.85, extra: 0, paid: true, note: '' },
    ],
    // 片区总表 / 水机公摊示例（电费：一分地片区 2026-11）
    areaFees: [
      { id: 'af1', areaId: 'a1', module: 'electric', month: '2026-11', mainPrev: 4200, mainReading: 5150, price: 0.85, households: 3,
        machines: [{ id: 'm1', name: '大水机 1', reading: 180, price: 0.85 }, { id: 'm2', name: '大水机 2', reading: 120, price: 0.85 }], note: '' },
    ],
    // 给电力公司的预存、从用户收上来的钱（演示）
    utilityLedger: [
      { id: 'ul1', areaId: 'a1', module: 'electric', kind: 'prepay', amount: 2000, date: '2026-11-01', note: '预存电费' },
      { id: 'ul2', areaId: 'a1', module: 'electric', kind: 'collect', amount: 1500, date: '2026-11-20', note: '收用户电费' },
    ],
    debts: [
      { id: 'd1', areaId: 'a1', name: '王建国', debtDate: '2026-09-10', amount: 3000, dueDate: '2026-12-31', paid: 1200, note: '大棚扩建借款', payments: [{ id: 'py1', date: '2026-10-15', amount: 500 }, { id: 'py2', date: '2026-11-20', amount: 700 }] },
      { id: 'd2', areaId: 'a2', name: '张国平', debtDate: '2026-10-05', amount: 1800, dueDate: '2027-01-15', paid: 0, note: '', payments: [] },
      { id: 'd3', areaId: 'a3', name: '李长富', debtDate: '2026-06-01', amount: 5000, dueDate: '2026-10-01', paid: 3500, note: '已还大部分', payments: [{ id: 'py3', date: '2026-08-01', amount: 2000 }, { id: 'py4', date: '2026-09-25', amount: 1500 }] },
      { id: 'd4', areaId: 'a4', name: '吴晓燕', debtDate: '2026-11-12', amount: 2400, dueDate: '2027-02-28', paid: 600, note: '', payments: [{ id: 'py5', date: '2026-12-01', amount: 600 }] },
      { id: 'd5', areaId: 'a1', name: '赵德明', debtDate: '2026-08-20', amount: 1200, dueDate: '2026-11-30', paid: 1200, note: '已结清', payments: [{ id: 'py6', date: '2026-11-28', amount: 1200 }] },
      { id: 'd6', areaId: 'a2', name: '马丽', debtDate: '2026-12-01', amount: 900, dueDate: '2027-03-10', paid: 0, note: '', payments: [] },
      { id: 'd7', areaId: 'a4', name: '郑大山', debtDate: '2026-09-28', amount: 3600, dueDate: '2026-12-20', paid: 1800, note: '', payments: [{ id: 'py7', date: '2026-11-05', amount: 1800 }] },
    ],
    rents: [
      { id: 'r1', areaId: 'a1', name: '王建国', area: 3.2, unitPrice: 800, rent: 2560, escalation: '每年递增 5%', signDate: '2025-01-01', endDate: '2027-12-31', paid: 2000, payAmount: 560, note: '' },
      { id: 'r2', areaId: 'a1', name: '刘桂兰', area: 2.5, unitPrice: 800, rent: 2000, escalation: '三年不变', signDate: '2025-06-01', endDate: '2028-05-31', paid: 2000, payAmount: 0, note: '' },
      { id: 'r3', areaId: 'a2', name: '张国平', area: 4, unitPrice: 800, rent: 3200, escalation: '每年递增 3%', signDate: '2025-03-01', endDate: '2028-02-28', paid: 1600, payAmount: 1600, note: '' },
      { id: 'r4', areaId: 'a3', name: '李长富', area: 5.6, unitPrice: 800, rent: 4480, escalation: '两年不变', signDate: '2024-10-01', endDate: '2026-09-30', paid: 4480, payAmount: 0, note: '' },
      { id: 'r5', areaId: 'a1', name: '赵德明', area: 2.8, unitPrice: 800, rent: 2240, escalation: '每年递增 5%', signDate: '2026-01-01', endDate: '2028-12-31', paid: 0, payAmount: 2240, note: '' },
      { id: 'r6', areaId: 'a2', name: '陈秀英', area: 1.8, unitPrice: 800, rent: 1440, escalation: '三年不变', signDate: '2025-09-01', endDate: '2028-08-31', paid: 1440, payAmount: 0, note: '' },
      { id: 'r7', areaId: 'a2', name: '孙玉梅', area: 3.4, unitPrice: 800, rent: 2720, escalation: '每年递增 4%', signDate: '2025-05-01', endDate: '2026-12-18', paid: 1360, payAmount: 1360, note: '合同即将到期，记得续签' },
      { id: 'r8', areaId: 'a3', name: '周文斌', area: 4.2, unitPrice: 800, rent: 3360, escalation: '每年递增 3%', signDate: '2026-03-01', endDate: '2028-02-29', paid: 3360, payAmount: 0, note: '' },
      { id: 'r9', areaId: 'a4', name: '吴晓燕', area: 6, unitPrice: 900, rent: 5400, escalation: '每年递增 4%', signDate: '2026-01-01', endDate: '2028-12-31', paid: 2700, payAmount: 2700, note: '' },
      { id: 'r10', areaId: 'a4', name: '郑大山', area: 5.2, unitPrice: 800, rent: 4160, escalation: '三年不变', signDate: '2024-06-01', endDate: '2026-05-31', paid: 4160, payAmount: 0, note: '' },
    ],
    // 预存水/电费：客户先存钱，抄表时自动扣，余额看得见
    prepays: [
      { id: 'p1', areaId: 'a1', customerId: 'c1', module: 'water', amount: 300, baseReading: 126, date: '2026-06-08', price: 0.6 },
      { id: 'p2', areaId: 'a2', customerId: 'c3', module: 'water', amount: 300, baseReading: 2484, date: '2026-06-08', price: 0.6 },
      { id: 'p3', areaId: 'a3', customerId: 'c5', module: 'electric', amount: 500, baseReading: 760, date: '2026-06-08', price: 0.85 },
      { id: 'p4', areaId: 'a1', customerId: 'c2', module: 'electric', amount: 200, baseReading: 640, date: '2026-06-08', price: 0.85 },
    ],
    // 物业费：按年收取，可分期付，每笔付款单独记日期
    property: [
      { id: 'pr1', areaId: 'a1', name: '王建国', year: '2026', amount: 600, paid: 600, note: '', payments: [{ id: 'pw1', date: '2026-03-10', amount: 600 }] },
      { id: 'pr2', areaId: 'a1', name: '刘桂兰', year: '2026', amount: 600, paid: 300, note: '', payments: [{ id: 'pw2', date: '2026-05-20', amount: 300 }] },
      { id: 'pr3', areaId: 'a1', name: '赵德明', year: '2026', amount: 600, paid: 0, note: '', payments: [] },
      { id: 'pr4', areaId: 'a2', name: '张国平', year: '2026', amount: 800, paid: 800, note: '', payments: [{ id: 'pw3', date: '2026-02-18', amount: 800 }] },
      { id: 'pr5', areaId: 'a2', name: '陈秀英', year: '2026', amount: 400, paid: 200, note: '', payments: [{ id: 'pw4', date: '2026-06-01', amount: 200 }] },
      { id: 'pr6', areaId: 'a3', name: '李长富', year: '2026', amount: 900, paid: 900, note: '一次付清', payments: [{ id: 'pw5', date: '2026-01-15', amount: 900 }] },
      { id: 'pr7', areaId: 'a4', name: '吴晓燕', year: '2026', amount: 1000, paid: 500, note: '', payments: [{ id: 'pw6', date: '2026-07-08', amount: 500 }] },
    ],
  }

  // 正式版首次打开是空白的，由使用者自己建片区、录客户；示例数据只在演示版里出现
  // prepays: 预存水/电费。每笔记录「预存金额 + 当时的底数读数」，之后抄表按单价自动扣减
  // areaFees：片区总表 / 水机公摊计算（每月一条，水费电费各一条）
  // utilityLedger：给电力公司 / 水利局的预存、以及从客户手里收上来的钱
  const blank = () => ({ areas: [], customers: [], contracts: [], water: [], electric: [], debts: [], rents: [], prepays: [], property: [], areaFees: [], utilityLedger: [] })
  let data
  try {
    const raw = localStorage.getItem(STORE_KEY)
    const parsed = raw && JSON.parse(raw)
    if (isDemo) data = JSON.parse(JSON.stringify(seed))
    else if (parsed && Array.isArray(parsed.areas)) {
      // 早期试用的机器上存的是示例数据，原样不动会让人以为是自己录的，这里自动清成空白
      const isUntouchedSeed = JSON.stringify(parsed) === JSON.stringify(seed)
      data = isUntouchedSeed ? blank() : parsed
      if (!Array.isArray(data.prepays)) data.prepays = []
      if (!Array.isArray(data.property)) data.property = []
      if (!Array.isArray(data.areaFees)) data.areaFees = []
      if (!Array.isArray(data.utilityLedger)) data.utilityLedger = []
    } else data = blank()
  } catch {
    data = isDemo ? JSON.parse(JSON.stringify(seed)) : blank()
  }
  // 演示模式每次进入都从干净的演示数据开始
  if (isDemo) { data = JSON.parse(JSON.stringify(seed)); try { localStorage.setItem(DEMO_KEY, JSON.stringify(data)) } catch {} }

  const MOD_KEY = 'tengnong-last-edit'
  let saveFailed = false
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data))
      localStorage.setItem(MOD_KEY, new Date().toISOString())
      saveFailed = false
      return true
    } catch {
      // 存储不可用 / 空间满：绝不能让人以为已经存好了
      saveFailed = true
      try { toast('保存失败！请检查浏览器是否禁止存储，数据只在当前页面有效，请立刻「一键保存数据」') } catch {}
      return false
    }
  }
  const BACKUP_KEY = 'tengnong-last-backup'
  const lastBackup = () => { try { return localStorage.getItem(BACKUP_KEY) || '' } catch { return '' } }
  const markBackup = () => {
    const t = new Date().toISOString()
    try {
      localStorage.setItem(BACKUP_KEY, t)
      localStorage.setItem(MOD_KEY, t) // 备份完成，清掉"有改动没保存"标记
    } catch {}
  }
  // 备份提醒：改过数据但没重新备份时，明确提示，避免显示旧日期误导
  const backupText = () => {
    if (saveFailed) return '⚠ 当前改动没能存到手机，请立刻一键保存数据'
    const b = lastBackup()
    if (!b) return '还没保存过，建议现在保存一次'
    const m = (() => { try { return localStorage.getItem(MOD_KEY) || '' } catch { return '' } })()
    if (m && m > b) return '⚠ 改过数据还没重新保存，建议再保存一次'
    return `上次保存：${b.slice(0, 10)}`
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const fmt = (n) => Number.isFinite(+n) ? (+n).toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : '0'
  const N = (v) => Number(v) || 0
  // 水电费：用量 = 上月度数 − 本月度数；总计 = 用量 × 单价 + 额外费用（含水机费用、损耗）
  // 兼容旧备份：老数据只有 amount 字段，没有读数时直接沿用金额
  const hasReading = (r) => r && (r.reading !== undefined || r.prev !== undefined)
  // 用量取两读数之差的绝对值：不管先填上月还是本月，都不会算成 0
  const useAmount = (r) => Math.abs(N(r.prev) - N(r.reading))
  const utilityTotal = (r) => hasReading(r)
    ? Math.round((useAmount(r) * N(r.price) + N(r.extra)) * 100) / 100
    : N(r.amount)

  /* ---- 还款 / 付款流水 ----
     每一笔还款单独记一条 { id, date, amount }，能看出分几次还、哪天还的多少。
     老数据只有一个 paid 数字，没有任何流水，按「一笔已还」处理，不会丢金额。 */
  const paysOf = (rec) => (Array.isArray(rec.payments) ? rec.payments : [])
  const sumPays = (rec) => paysOf(rec).reduce((s, p) => s + N(p.amount), 0)
  const paidOf = (rec) => { const s = sumPays(rec); return s > 0 ? s : N(rec.paid) }
  const addPay = (rec, amount, date) => {
    if (!Array.isArray(rec.payments)) rec.payments = []
    rec.payments.push({ id: uid(), date: date || todayStr(), amount: N(amount) })
    rec.payments.sort((a, b) => String(a.date).localeCompare(String(b.date)))
    rec.paid = Math.round(sumPays(rec) * 100) / 100
  }
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

  // 某类费用还没收上来的总额（首页统计用）
  const unpaidSum = (recs, totalFn, paidFn) => recs.reduce((s, r) => s + Math.max(0, totalFn(r) - paidFn(r)), 0)
  const utilityUnpaid = (key) => unpaidSum(data[key].filter((r) => !r.paid), utilityTotal, () => 0)

  // ---- 预存余额 ----
  // 每笔预存 = 存的金额 + 存钱时的底数读数。
  // 之后该户每次抄表，按「第一次抄表读数 − 底数」× 单价 扣钱。
  // 余额 = 预存总额 − 已用金额。
  const prepaysOf = (customerId, module) =>
    (data.prepays || []).filter((p) => p.customerId === customerId && p.module === module)
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))

  const readingsOf = (customerId, module) =>
    (module === 'water' ? data.water : data.electric)
      .filter((r) => r.customerId === customerId)
      .map((r, i) => ({ r, i }))
      .sort((a, b) => String(a.r.month).localeCompare(String(b.r.month)) || a.i - b.i)
      .map((x) => x.r)

  // 预存账户汇总：已存、已用、余额、当前底数
  function prepayState(customerId, module) {
    const ps = prepaysOf(customerId, module)
    if (!ps.length) return null
    const rows = readingsOf(customerId, module)
    let totalIn = 0, totalUsed = 0
    // 按时间顺序逐笔预存处理：每笔从自己的底数开始，用到下一次预存为止
    for (let i = 0; i < ps.length; i++) {
      const cur = ps[i]
      const nextDate = ps[i + 1] ? ps[i + 1].date : null
      totalIn += N(cur.amount)
      const base = N(cur.baseReading)
      const monthStart = (date) => String(date || '').slice(0, 7) + '-01'
      const inWindow = rows.filter((r) => {
        const t = String(r.month) + '-01'
        return t >= monthStart(cur.date) && (!nextDate || t < monthStart(nextDate))
      })
      // 同月多条取最后录入的一条作为月末读数（排序稳定，结果确定）
      const last = inWindow[inWindow.length - 1]
      if (last) {
        const used = Math.abs(N(last.reading) - base)
        totalUsed += used * N(cur.price || last.price || 0)
      }
    }
    const balance = Math.round((totalIn - totalUsed) * 100) / 100
    const lastRow = rows[rows.length - 1]
    return {
      totalIn: Math.round(totalIn * 100) / 100,
      totalUsed: Math.round(totalUsed * 100) / 100,
      balance,
      lastId: ps[ps.length - 1].id,
      baseReading: N(ps[ps.length - 1].baseReading),
      currentReading: lastRow ? N(lastRow.reading) : null,
      low: balance <= 0,
    }
  }
  /* ---- 片区公摊计算（电费 / 水费页面通用） ----
     总表口径：总表当月用电 = 本月读数 − 上月读数；
     片区各户分表合计 = 该片区当月所有分表用量之和；
     每户损耗公摊 = (总表用电 − 各分表合计) × 单价 ÷ 户数。
     水机口径：各台水机当月读数 × 单价，加总后 ÷ 户数 = 每户水机费。
     每户「额外费用」= 损耗公摊 + 水机费，抄表表单会自动带出。 */
  const areaFeeOf = (areaId, module, month) =>
    (data.areaFees || []).find((f) => f.areaId === areaId && f.module === module && f.month === month)

  function areaFeeCalc(f) {
    const mainUse = Math.max(0, N(f.mainUse !== undefined ? f.mainUse : (N(f.mainReading) - N(f.mainPrev))))
    const price = N(f.price)
    // 各户分表费用合计：本片区本月已录的每户「用量 × 单价」（不含额外费用）
    const subs = (f.module === 'water' ? data.water : data.electric)
      .filter((r) => r.areaId === f.areaId && r.month === f.month && hasReading(r))
    const subUse = subs.reduce((s, r) => s + useAmount(r), 0)
    const subCost = f.subCost !== undefined ? N(f.subCost) : subs.reduce((s, r) => s + useAmount(r) * N(r.price), 0)
    const machines = Array.isArray(f.machines) ? f.machines : []
    const machineUse = machines.reduce((s, m) => s + Math.abs(N(m.reading)), 0)
    const machineCost = machines.reduce((s, m) => s + Math.abs(N(m.reading)) * N(m.price), 0)
    const mainCost = mainUse * price
    const lossCost = mainCost - subCost // 总表费用 − 各户分表费用合计 = 损耗金额
    const households = N(f.households)
    const lossFee = households > 0 ? lossCost / households : 0
    const machineFee = households > 0 ? machineCost / households : 0
    const r2 = (n) => Math.round(n * 100) / 100
    return {
      mainUse: r2(mainUse), mainCost: r2(mainCost),
      subUse: r2(subUse), subCost: r2(subCost),
      machineUse: r2(machineUse), machineCost: r2(machineCost),
      lossCost: r2(lossCost), lossFee: r2(lossFee), machineFee: r2(machineFee),
      extra: r2(lossFee + machineFee), // 抄表表单「额外费用」自动填这个数
    }
  }

  /* ---- 水电预交款流水（给公司/水利局预存 vs 向用户收回） ----
     差额 = 收上来的钱 − 预存出去的钱；正数=回本还赚，负数=垫了钱还没收回。 */
  const ledgerOf = (areaId, module) => (data.utilityLedger || []).filter((p) => p.areaId === areaId && p.module === module)
  const ledgerSum = (areaId, module, kind) => Math.round(ledgerOf(areaId, module)
    .filter((p) => p.kind === kind).reduce((s, p) => s + N(p.amount), 0) * 100) / 100
  const ledgerState = (areaId, module) => {
    const prepay = ledgerSum(areaId, module, 'prepay')
    const collect = ledgerSum(areaId, module, 'collect')
    return { prepay, collect, diff: Math.round((collect - prepay) * 100) / 100 }
  }

  // 到期提醒：返回 { label, level }。level = overdue / expired / soon / normal / done
  // mode 'due'(欠账) 过期显示「已逾期」红色；mode 'expiry'(地租合同到期) 过期显示「已到期」橙色，只作提示
  const dueInfo = (dateStr, done, mode = 'due') => {
    if (done) return { label: '已结清', level: 'done' }
    if (!dateStr) return { label: '未定日期', level: 'normal' }
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const d = new Date(dateStr); d.setHours(0, 0, 0, 0)
    if (isNaN(d.getTime())) return { label: '日期有误', level: 'normal' }
    const days = Math.round((d - today) / 86400000)
    if (days < 0) return mode === 'expiry'
      ? { label: `已到期 ${-days} 天`, level: 'expired' }
      : { label: `已逾期 ${-days} 天`, level: 'overdue' }
    if (days <= 7) return { label: days === 0 ? '今天到期' : `${days} 天后到期`, level: 'soon' }
    return { label: d.toLocaleDateString('zh-CN'), level: 'normal' }
  }
  const areaName = (id) => data.areas.find((a) => a.id === id)?.name || '—'
  const customerName = (id) => data.customers.find((c) => c.id === id)?.name || '—'
  const age = (b) => {
    if (!b) return 0
    const d = new Date(b), n = new Date()
    if (isNaN(d.getTime())) return 0
    let a = n.getFullYear() - d.getFullYear()
    if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) a--
    return Math.max(0, a)
  }
  const monthNow = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` }
  const v = (id) => (document.getElementById(id)?.value ?? '').trim()

  /* ---------- 图标 ---------- */
  const P = {
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    contract: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    water: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    debt: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    rent: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    swap: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  }
  const ic = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`

  /* ---------- 导航状态 ---------- */
  let stack = [{ type: 'home' }]
  let sheet = null
  let confirmBox = null
  let toastMsg = ''
  let query = ''
  let toastTimer = null
  let NAV = []
  let ACT = []
  const I = (view) => `data-i="${NAV.push(view) - 1}"`
  const A = (fn) => `data-a="${ACT.push(fn) - 1}"`
  const cur = () => stack[stack.length - 1]
  // 返回只退回上一页，不直接跳首页
  const nav = (view) => { stack.push(view); query = ''; render() }
  const back = () => { if (stack.length > 1) stack.pop(); render() }
  const goHome = () => { stack = [{ type: 'home' }]; query = ''; render() }
  const toast = (m) => {
    // 只更新提示条，不重绘整页 —— 否则表单里刚填的内容会被清空
    toastMsg = m
    const slot = document.getElementById('toastSlot')
    if (slot) slot.innerHTML = `<div class="toast">${esc(m)}</div>`
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastMsg = ''
      const t = document.querySelector('.toast'); if (t) t.remove()
    }, 1800)
  }

  /* ---------- 通用片段 ---------- */
  const empty = (text = '暂无数据，点右上角「添加」', addFn) => `
    <div class="empty-state">
      <div class="empty-illustration" aria-hidden="true">
        <svg viewBox="0 0 120 100" width="112" height="94">
          <ellipse cx="60" cy="88" rx="42" ry="5" fill="#dce6da"/>
          <path d="M60 80 C60 55 44 40 30 34 C34 58 44 72 60 80Z" fill="#cfe4d2"/>
          <path d="M60 80 C60 50 78 34 94 28 C90 56 78 72 60 80Z" fill="#b8d9bc"/>
          <path d="M60 82 L60 44" stroke="#2f7d4f" stroke-width="3" stroke-linecap="round"/>
          <circle cx="60" cy="36" r="7" fill="#c9962a" opacity=".9"/>
        </svg>
      </div>
      <p>${esc(text)}</p>
      ${addFn ? `<button class="text-btn" ${A(addFn)}>${ic('plus', 16)} 现在添加</button>` : ''}
    </div>`

  const searchBar = (placeholder) => `
    <div class="search-bar">${ic('search', 18)}
      <input id="searchInput" value="${esc(query)}" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"/>
      ${query ? `<button class="clear-btn" ${A(() => { query = ''; rerenderFocus() })}>${ic('x', 14)}</button>` : ''}
    </div>`

  const listItem = ({ title, subtitle, meta, tone = '', badge, iconName, go, act }) => `
    <button class="list-item" ${go ? I(go) : act ? A(act) : ''}>
      <span class="list-icon">${ic(iconName || 'pin', 20)}</span>
      <span class="list-main">
        <span class="list-title">${esc(title)}</span>
        ${subtitle ? `<span class="list-subtitle">${esc(subtitle)}</span>` : ''}
      </span>
      <span class="list-right">
        ${badge ? `<span class="badge">${esc(badge)}</span>` : ''}
        ${meta ? `<span class="list-meta ${tone ? 'tone-' + tone : ''}">${esc(meta)}</span>` : ''}
      </span>
      <span class="list-chevron">${ic('right', 18)}</span>
    </button>`

  const field = (label, value, hl) => `<div class="field"><span class="field-label">${esc(label)}</span><span class="field-value ${hl ? 'hl' : ''}">${esc(value ?? '—')}</span></div>`
  // 添加按钮已从「右下角悬浮」挪到页面顶栏，不再压住列表和金额
  // 面积合计卡片：合同管理里「公司租入 / 私人租入 / 租出」各自的总亩数，一眼看明白
  const areaTotalCard = (kind, list) => {
    const sum = list.reduce((s, c) => s + N(c.landArea), 0)
    const label = kind === 'company' ? '公司租入' : kind === 'private' ? '私人租入' : kind === 'rent-out' ? '租出' : '调地'
    const verb = kind === 'rent-out' ? '租出面积合计' : '租入面积合计'
    return `<div class="area-total ${kind}">
      <div class="at-main"><span class="at-label">${label} · ${verb}</span>
      <span class="at-num">${fmt(Math.round(sum * 100) / 100)} <em>亩</em></span>
      <span class="at-sub">共 ${list.length} 份合同</span></div>
      <div class="at-side" aria-hidden="true">${ic('contract', 30)}</div>
    </div>`
  }
  // 合同总览的出租情况：一眼看出公司、私人各租进多少，租出多少
  const contractSummary = () => {
    const sum = (k) => data.contracts.filter((c) => c.kind === k).reduce((s, c) => s + N(c.landArea), 0)
    const co = sum('company'), pv = sum('private'), out = sum('rent-out')
    return `<div class="lease-sum" aria-label="租地面积汇总">
      <div class="ls-item"><span>公司租入</span><b>${fmt(Math.round(co * 100) / 100)} <em>亩</em></b></div>
      <div class="ls-item"><span>私人租入</span><b>${fmt(Math.round(pv * 100) / 100)} <em>亩</em></b></div>
      <div class="ls-item out"><span>租出</span><b>${fmt(Math.round(out * 100) / 100)} <em>亩</em></b></div>
    </div>`
  }
  const input = (id, label, value, opts = {}) => `
    <label class="input-field"><span class="input-label">${esc(label)}${opts.required ? '<em>*</em>' : ''}</span>
      ${opts.options
        ? `<select id="${id}">${opts.options.map((o) => `<option value="${esc(o)}" ${String(value) === String(o) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
        : `<input id="${id}" type="${opts.type || 'text'}" value="${esc(value ?? '')}" placeholder="${esc(opts.placeholder || '')}"/>`}
    </label>`
  const saveBar = (saveFn, cancelFn, delFn, saveLabel = '保存') => `<div class="save-bar">
      ${delFn ? `<button class="danger-btn" ${A(delFn)}>删除</button>` : ''}
      <button class="ghost-btn" ${A(cancelFn)}>取消</button>
      <button class="primary-btn" ${A(saveFn)}>${esc(saveLabel)}</button>
    </div>`

  /* ---------- 各页面 ---------- */

  function viewHome() {
    const debtLeft = data.debts.reduce((s, d) => s + Math.max(0, N(d.amount) - paidOf(d)), 0)
    const rentLeft = data.rents.reduce((s, r) => s + Math.max(0, N(r.rent) - paidOf(r)), 0)
    const waterLeft = utilityUnpaid('water')
    const elecLeft = utilityUnpaid('electric')
    const propLeft = (data.property || []).reduce((s, p) => s + Math.max(0, N(p.amount) - paidOf(p)), 0)
    const mods = [
      { name: '合同管理', desc: '租入 / 租出 / 调地', icon: 'contract', tone: 'green', go: { type: 'contractHub' } },
      { name: '客户信息', desc: '按片区建档', icon: 'users', tone: 'blue', go: { type: 'areaList', module: 'customer' } },
      { name: '水费管理', desc: '每月用水记录', icon: 'water', tone: 'rose', go: { type: 'areaList', module: 'water' } },
      { name: '电费管理', desc: '每月用电记录', icon: 'bolt', tone: 'amber', go: { type: 'areaList', module: 'electric' } },
      { name: '欠账管理', desc: '欠款与还款', icon: 'debt', tone: 'orange', go: { type: 'areaList', module: 'debt' } },
      { name: '地租管理', desc: '应收应付明细', icon: 'rent', tone: 'slate', go: { type: 'areaList', module: 'rent' } },
      { name: '物业费管理', desc: '按片区收取', icon: 'home', tone: 'green', go: { type: 'areaList', module: 'property' } },
    ]
    return {
      title: isDemo ? '腾农花卉 · 演示' : '腾农花卉', tabActive: 'home',
      body: `
        ${isDemo ? `<div class="demo-banner">${ic('info', 16)} 演示模式 · 可放心点按 · 随时重来
          <button ${A(() => { data = JSON.parse(JSON.stringify(seed)); save(); goHome(); toast('已回到演示初始状态') })}>↻ 重来</button></div>` : ''}
        <div class="brand-hero">
          <div class="brand-name">腾农花卉</div>
          <div class="brand-sub">租地 · 客户 · 水电 · 账务 一站式管理</div>
          <svg class="brand-leaf" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path d="M50 92 C50 55 34 34 14 24 C20 58 32 78 50 92Z" fill="rgba(255,255,255,.28)"/>
            <path d="M50 92 C50 48 70 26 92 16 C86 58 70 80 50 92Z" fill="rgba(255,255,255,.42)"/>
            <path d="M50 94 L50 30" stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>
        ${!isDemo && data.areas.length === 0 && data.customers.length === 0 ? `
        <div class="start-card">
          <h3>开始使用</h3>
          <p>第一次用，按三步走就能上手：</p>
          <ol class="start-steps">
            <li><b>1</b> 先建一个片区（你的地块名）</li>
            <li><b>2</b> 在片区里录客户</li>
            <li><b>3</b> 以后记水电、欠账、地租</li>
          </ol>
          <button class="primary-btn" ${A(() => openAreaForm())}>${ic('plus', 18)} 建第一个片区</button>
        </div>` : ''}
        <div class="overview">
          <div class="overview-card"><div class="num">${data.customers.length}</div><div class="lbl">客户总数</div></div>
          <div class="overview-card"><div class="num warn">${fmt(debtLeft)}</div><div class="lbl">待收欠账(元)</div></div>
          <div class="overview-card"><div class="num danger">${fmt(rentLeft)}</div><div class="lbl">未付地租(元)</div></div>
          <div class="overview-card"><div class="num warn">${fmt(waterLeft)}</div><div class="lbl">水费欠款(元)</div></div>
          <div class="overview-card"><div class="num warn">${fmt(elecLeft)}</div><div class="lbl">电费欠款(元)</div></div>
          <div class="overview-card"><div class="num danger">${fmt(propLeft)}</div><div class="lbl">物业费未收(元)</div></div>
        </div>
        ${(() => {
          const props = data.property || []
          if (!props.length) return ''
          const should = props.reduce((s, p) => s + N(p.amount), 0)
          const got = props.reduce((s, p) => s + Math.min(paidOf(p), N(p.amount)), 0)
          const rate = should > 0 ? Math.round((got / should) * 100) : 0
          const done = props.filter((p) => N(p.amount) - paidOf(p) <= 0).length
          return `<div class="prop-board">
            <div class="pb-head"><span>物业费收取情况</span><span class="pb-rate">${rate}%</span></div>
            <div class="pb-bar"><i style="width:${Math.min(100, rate)}%"></i></div>
            <div class="pb-row">
              <span><b>¥${fmt(got)}</b><em>已收</em></span>
              <span><b>¥${fmt(propLeft)}</b><em>未收</em></span>
              <span><b>${done}/${props.length}</b><em>已收清户数</em></span>
            </div>
          </div>`
        })()}
        <div class="section-title"><span>功能模块</span><span>共 ${mods.length} 项</span></div>
        <div class="module-grid">
          ${mods.map((m) => `<button class="module-card ${m.tone}" ${I(m.go)}>
              <span class="m-icon">${ic(m.icon, 24)}</span>
              <span class="m-name">${m.name}</span>
              <span class="m-desc">${m.desc}</span>
            </button>`).join('')}
        </div>
        ${isDemo ? '' : `
        <div class="section-title"><span>数据保管</span></div>
        <div class="backup-card">
          <div class="backup-head">
            <span class="backup-icon">${ic('check', 22)}</span>
            <div class="backup-head-txt">
              <strong>换手机、换电脑，数据不丢</strong>
              <span>${backupText()}</span>
            </div>
          </div>
          <div class="backup-actions">
            <button class="backup-btn primary" ${A(exportData)}>${ic('check', 18)} 一键保存数据</button>
            <button class="backup-btn" ${A(importData)}>${ic('swap', 18)} 一键恢复数据</button>
          </div>
          <p class="backup-hint">换设备前点「保存」，复制备份码或导出 .txt 文本存好；换新设备后点「恢复」，粘贴备份码或导入文件，数据就全回来了。</p>
        </div>`}
        <div class="list" style="margin-top:var(--sp-4)">
          ${listItem({ title: '片区管理', subtitle: '添加 / 删除 / 修改片区名称', iconName: 'pin', go: { type: 'areaManage' } })}
          ${listItem({ title: '更多设置与说明', iconName: 'info', go: { type: 'about' } })}
        </div>`,
    }
  }

  function viewContractHub() {
    const count = (k) => data.contracts.filter((c) => c.kind === k).length
    return {
      title: '合同管理', subtitle: '租入 · 租出 · 调地',
      body: `<div class="page-desc">所有合同共用同一套字段：姓名、租地面积、租地时间、到期时间、地租、递增方式。</div>
        ${contractSummary()}
        <div class="list">
          ${listItem({ title: '租入合同', subtitle: '公司租入 / 私人租入', iconName: 'contract', meta: `${count('company') + count('private')} 份`, go: { type: 'contractList', kind: 'company' } })}
          ${listItem({ title: '租出合同', subtitle: '按片区查看', iconName: 'pin', meta: `${count('rent-out')} 份`, go: { type: 'areaList', module: 'rent-out' } })}
          ${listItem({ title: '调地合同', subtitle: '土地调整记录', iconName: 'swap', meta: `${count('adjust')} 份`, go: { type: 'contractList', kind: 'adjust' } })}
        </div>`,
    }
  }

  const KIND_LABEL = { company: '公司租入', private: '私人租入', 'rent-out': '租出合同', adjust: '调地合同' }

  function viewContractList(view) {
    const kind = view.kind
    const isRentIn = kind === 'company' || kind === 'private'
    const list = data.contracts.filter((c) => c.kind === kind && (!view.areaId || c.areaId === view.areaId))
    const addFn = () => openContractForm(kind, view.areaId)
    const sumOf = (k) => Math.round(data.contracts.filter((c) => c.kind === k).reduce((s, c) => s + N(c.landArea), 0) * 100) / 100
    return {
      title: KIND_LABEL[kind] || '合同列表', subtitle: view.areaId ? areaName(view.areaId) : undefined,
      body: `
        ${isRentIn ? `<div class="tabs">
          <button class="tab ${kind === 'company' ? 'active' : ''}" ${I({ type: 'contractList', kind: 'company' })}>公司租入</button>
          <button class="tab ${kind === 'private' ? 'active' : ''}" ${I({ type: 'contractList', kind: 'private' })}>私人租入</button>
        </div>` : ''}
        ${areaTotalCard(kind, list)}
        ${searchBar('搜索姓名或电话')}
        <div class="list">
          ${list.filter((c) => !query || c.name.includes(query) || (c.phone || '').includes(query) || (c.note || '').includes(query)).map((c) => listItem({
            title: c.name, subtitle: `${c.phone ? c.phone + ' · ' : ''}${fmt(c.landArea)} 亩 · ${c.startDate || '未填签订日期'} 至 ${c.endDate || '未填到期日期'}`,
            meta: `¥${fmt(c.rent)}/年`, go: { type: 'contractDetail', id: c.id },
          })).join('') || empty('暂无合同', addFn)}
        </div>`,
      action: { label: '添加', fn: addFn }, search: true,
    }
  }

  function viewContractDetail(view) {
    const c = data.contracts.find((x) => x.id === view.id)
    if (!c) return { title: '合同', body: empty('合同不存在') }
    return {
      title: c.name, subtitle: KIND_LABEL[c.kind],
      action: { label: '编辑', fn: () => openContractForm(c.kind, c.areaId, c.id) },
      body: `
        <div class="detail-head"><span class="detail-avatar">${esc(c.name.slice(0, 1))}</span>
          <div><h2>${esc(c.name)}</h2><p>${KIND_LABEL[c.kind]}${c.areaId ? ' · ' + esc(areaName(c.areaId)) : ''}</p></div></div>
        <div class="field-list">
          ${field('姓名', c.name)}${field('联系电话', c.phone || '—')}
          ${field('租地面积', `${fmt(c.landArea)} 亩`)}
          ${field('租地时间', c.startDate)}${field('到期时间', c.endDate)}
          ${field('地租', `¥ ${fmt(c.rent)} / 年`, true)}${field('如何递增', c.escalation)}
          ${c.note ? field('备注', c.note) : ''}
        </div>`,
    }
  }

  const AREA_MODULE = {
    customer: { title: '客户信息', target: (a) => ({ type: 'customerList', areaId: a.id }), count: (id) => data.customers.filter((c) => c.areaId === id).length },
    water: { title: '水费管理', target: (a) => ({ type: 'utilityCustomers', module: 'water', areaId: a.id }), count: (id) => data.water.filter((r) => r.areaId === id).length },
    electric: { title: '电费管理', target: (a) => ({ type: 'utilityCustomers', module: 'electric', areaId: a.id }), count: (id) => data.electric.filter((r) => r.areaId === id).length },
    debt: { title: '欠账管理', target: (a) => ({ type: 'debtList', areaId: a.id }), count: (id) => data.debts.filter((r) => r.areaId === id).length },
    rent: { title: '地租管理', target: (a) => ({ type: 'rentList', areaId: a.id }), count: (id) => data.rents.filter((r) => r.areaId === id).length },
    property: { title: '物业费管理', target: (a) => ({ type: 'propertyList', areaId: a.id }), count: (id) => (data.property || []).filter((r) => r.areaId === id).length },
    'rent-out': { title: '租出合同', target: (a) => ({ type: 'contractList', kind: 'rent-out', areaId: a.id }), count: (id) => data.contracts.filter((c) => c.kind === 'rent-out' && c.areaId === id).length },
  }

  function viewAreaList(view) {
    const mod = AREA_MODULE[view.module]
    const addFn = () => openAreaForm()
    const isOut = view.module === 'rent-out'
    const outAll = isOut ? data.contracts.filter((c) => c.kind === 'rent-out') : []
    const outSum = (areaId) => Math.round(outAll.filter((c) => c.areaId === areaId).reduce((s, c) => s + N(c.landArea), 0) * 100) / 100
    return {
      title: mod.title, subtitle: isOut ? '选择片区看明细' : '选择片区',
      tabActive: view.module === 'customer' ? 'customer' : view.module === 'debt' ? 'debt' : view.module === 'rent' ? 'rent' : undefined,
      body: `
        <div class="page-desc">片区可后期自行添加、删除或修改名称，各模块共用。</div>
        ${isOut ? areaTotalCard('rent-out', outAll) : ''}
        <div class="list">
          ${data.areas.map((a) => listItem({
            title: a.name, subtitle: a.note || '暂无备注', meta: isOut ? `${mod.count(a.id)} 份 · ${fmt(outSum(a.id))} 亩` : `${mod.count(a.id)} 条`,
            iconName: 'pin', go: mod.target(a),
          })).join('') || empty('还没有片区，点右上角「添加」', addFn)}
        </div>`,
      actions: [{ label: '管理', fn: () => { sheet = { type: 'areaManage' }; render() } }, { label: '添加', fn: addFn }],
    }
  }

  function viewCustomerList(view) {
    const list = data.customers.filter((c) => c.areaId === view.areaId)
    const addFn = () => openCustomerForm(view.areaId)
    return {
      title: '客户信息', subtitle: areaName(view.areaId), tabActive: 'customer',
      body: `
        ${searchBar('搜索姓名 / 住址 / 身份证号')}
        <div class="list">
          ${list.filter((c) => !query || c.name.includes(query) || c.address.includes(query) || (c.idno || '').toUpperCase().includes(query.toUpperCase())).map((c) => listItem({
            title: c.name, subtitle: `${c.gender} · ${age(c.birthday)} 岁 · ${fmt(c.landArea)} 亩`,
            iconName: 'users', go: { type: 'customerDetail', id: c.id },
          })).join('') || empty('该片区暂无客户', addFn)}
        </div>`,
      action: { label: '添加', fn: addFn }, search: true,
    }
  }

  function viewCustomerDetail(view) {
    const c = data.customers.find((x) => x.id === view.id)
    if (!c) return { title: '客户', body: empty('客户不存在') }
    return {
      title: c.name, subtitle: '客户档案',
      action: { label: '编辑', fn: () => openCustomerForm(c.areaId, c.id) },
      body: `
        <div class="detail-head"><span class="detail-avatar">${esc(c.name.slice(0, 1))}</span>
          <div><h2>${esc(c.name)}</h2><p>${esc(c.gender)} · ${age(c.birthday)} 岁 · ${esc(areaName(c.areaId))}</p></div></div>
        <div class="field-list">
          ${field('姓名', c.name)}${field('性别', c.gender)}${field('出生年月日', c.birthday || '—')}
          ${field('身份证号', c.idno || '—')}
          ${field('年龄', `${age(c.birthday)} 岁`, true)}${field('家庭住址', c.address)}
          ${field('所在片区', areaName(c.areaId))}${field('租种面积', `${fmt(c.landArea)} 亩`, true)}
        </div>`,
    }
  }

  // 找到客户在某水电表下最近一个月抄表记录（按月份倒序取第一条）
  const latestReading = (key, customerId) =>
    data[key].filter((r) => r.customerId === customerId).sort((a, b) => b.month.localeCompare(a.month))[0]

  function viewUtilityCustomers(view) {
    const isWater = view.module === 'water'
    const key = isWater ? 'water' : 'electric'
    const unit = isWater ? '水' : '电'
    const list = data.customers.filter((c) => c.areaId === view.areaId)
    const addFn = () => {
      if (!list.length) return toast('请先到「客户信息」添加客户')
      sheet = { type: 'utilityPick', module: view.module, areaId: view.areaId }; render()
    }
    const lastMonth = [...new Set(data[key].filter((r) => r.areaId === view.areaId).map((r) => r.month))].sort().pop() || '—'
    const feeMonth = view.feeMonth || lastMonth || monthNow()
    // 片区总表 / 水机公摊计算卡：一个月一条，水费电费共用同一套算法
    const feeBoard = () => {
      const f = areaFeeOf(view.areaId, view.module, feeMonth)
      const head = `<div class="calc-board">
        <div class="cb-head"><span>${isWater ? '总表 / 水机水费计算' : '总表 / 水机电费计算'}</span>
          <span class="cb-switch"><button class="cb-nav" ${A(() => { view.feeMonth = addMonths(feeMonth, -1); render() })}>‹</button>
          <b>${esc(feeMonth)}</b><button class="cb-nav" ${A(() => { view.feeMonth = addMonths(feeMonth, 1); render() })}>›</button></span></div>`
      if (!f) return head + `<div class="cb-empty">本月还没填总表 / 水机数据。<button class="mini-btn" ${A(() => openAreaFeeForm(view.areaId, view.module, feeMonth))}>填本月数据</button></div></div>`
      const c = areaFeeCalc(f)
      const machines = Array.isArray(f.machines) ? f.machines : []
      return head + `<div class="cb-rows">
        <div class="cb-row"><span>总表用量 × 单价</span><b>${fmt(c.mainUse)} 度 × ¥${fmt(f.price)} = ¥${fmt(c.mainCost)}</b></div>
        <div class="cb-row"><span>片区各户分表合计</span><b>${fmt(c.subUse)} 度 · ¥${fmt(c.subCost)}</b></div>
        <div class="cb-row loss"><span>损耗 = 总表 − 各户分表</span><b>¥${fmt(c.lossCost)} ÷ ${fmt(f.households)} 户 = 每户 ¥${fmt(c.lossFee)}</b></div>
        <div class="cb-row"><span>水机 ${machines.length} 台（${machines.map((m) => esc(m.name || '水机')).join('、') || '无'}）</span><b>¥${fmt(c.machineCost)} ÷ ${fmt(f.households)} 户 = 每户 ¥${fmt(c.machineFee)}</b></div>
        <div class="cb-row extra"><span>每户「额外费用」合计</span><b>¥${fmt(c.extra)}</b></div>
      </div><div class="cb-foot">抄表时这笔额外费用会自动填进「额外费用」栏，不用再手算；下欠费用仍见「欠账管理」。</div>
      <div class="cb-actions"><button class="mini-btn" ${A(() => openAreaFeeForm(view.areaId, view.module, feeMonth, f.id))}>修改本月数据</button></div></div>`
    }
    // 水电预交款盈亏卡：给电力公司/水利局预存了多少、从客户收回多少、差多少
    const ledgerBoard = () => {
      const st = ledgerState(view.areaId, view.module)
      return `<div class="ledger-board">
        <div class="lb-head"><span>${isWater ? '水费预交款盈亏' : '电费预交款盈亏'}</span></div>
        <div class="lb-nums">
          <span><b>¥${fmt(st.prepay)}</b><em>已预存给${isWater ? '水利局' : '电力公司'}</em></span>
          <span><b>¥${fmt(st.collect)}</b><em>已从客户收回</em></span>
          <span class="${st.diff < 0 ? 'neg' : 'pos'}"><b>${st.diff < 0 ? '−' : ''}¥${fmt(Math.abs(st.diff))}</b><em>${st.diff < 0 ? '还垫着（亏）' : '已回本（赚）'}</em></span>
        </div>
        <div class="lb-actions">
          <button class="mini-btn" ${A(() => { sheet = { type: 'ledgerForm', module: view.module, areaId: view.areaId, kind: 'prepay' }; render() })}>记预存</button>
          <button class="mini-btn" ${A(() => { sheet = { type: 'ledgerForm', module: view.module, areaId: view.areaId, kind: 'collect' }; render() })}>记收款</button>
          <button class="mini-btn" ${A(() => { sheet = { type: 'ledgerList', module: view.module, areaId: view.areaId }; render() })}>看流水</button>
        </div></div>`
    }
    return {
      title: isWater ? '水费管理' : '电费管理', subtitle: `${areaName(view.areaId)} · 最新 ${lastMonth}`,
      body: `
        <div class="page-desc">整片区的${unit}费一目了然。绿色=已交，红色=未交。点客户看每月记录。</div>
        ${feeBoard()}
        ${ledgerBoard()}
        ${searchBar('搜索客户姓名')}
        ${list.length ? `<div class="utility-head"><span>客户</span><span>抄表 上月→本月</span><span>单价</span><span>额外</span><span>总计</span></div>
        <div class="utility-list">
          ${list.filter((c) => !query || c.name.includes(query)).map((c) => {
            const r = latestReading(key, c.id)
            const total = r ? utilityTotal(r) : 0
            const cellClass = r && !r.paid ? 'unpaid' : 'paid'
            const ps = prepayState(c.id, view.module)
            const balTag = ps ? `<em class="u-bal ${ps.low ? 'low' : ''}">余¥${fmt(ps.balance)}</em>` : ''
            const fee = areaFeeOf(view.areaId, view.module, r?.month || feeMonth)
            const feec = fee ? areaFeeCalc(fee) : null
            const extraTag = feec ? `<em class="u-extra-tag">公摊¥${fmt(feec.extra)}</em>` : ''
            return `<button class="utility-row ${cellClass}" ${I({ type: 'utilityMonths', module: view.module, areaId: view.areaId, customerId: c.id })}>
              <span class="u-name">${esc(c.name)}${balTag}</span>
              <span class="u-read">${r && hasReading(r) ? `${fmt(r.prev)}→${fmt(r.reading)} <em>用${fmt(useAmount(r))}</em>` : '—'}</span>
              <span class="u-price">${r && hasReading(r) ? '¥' + fmt(r.price) : '—'}</span>
              <span class="u-extra">${r && hasReading(r) ? '¥' + fmt(r.extra) : '—'}${extraTag}</span>
              <span class="u-total">¥${fmt(total)}</span>
              <span class="u-status">${r ? (r.paid ? '已交' : '未交') : '未记'}</span>
            </button>`
          }).join('')}
        </div>` : empty('该片区暂无客户，请先到「客户信息」添加客户')}`,
      action: { label: '添加', fn: addFn },
    }
  }

  function viewUtilityMonths(view) {
    const isWater = view.module === 'water'
    const key = isWater ? 'water' : 'electric'
    const unit = isWater ? '水费' : '电费'
    const list = data[key].filter((r) => r.customerId === view.customerId).sort((a, b) => b.month.localeCompare(a.month))
    const total = list.reduce((s, r) => s + utilityTotal(r), 0)
    const unpaid = list.filter((r) => !r.paid).reduce((s, r) => s + utilityTotal(r), 0)
    const addFn = () => openUtilityForm(view.module, view.areaId, view.customerId)
    return {
      title: `${customerName(view.customerId)} · ${unit}`, subtitle: areaName(view.areaId),
      body: `
        <div class="detail-head"><span class="detail-avatar">${ic(isWater ? 'water' : 'bolt', 24)}</span>
          <div><h2>累计 ¥ ${fmt(total)}</h2><p>共 ${list.length} 个月记录${unpaid > 0 ? ` · <span style="color:var(--danger)">未交 ¥${fmt(unpaid)}</span>` : ''}</p></div></div>
        ${(() => {
          const ps = prepayState(view.customerId, view.module)
          if (!ps) return `<div class="prepay-card empty"><div class="pp-main"><span class="pp-label">预存${unit}</span><span class="pp-value">未设置</span></div>
            <button class="pp-btn" ${A(() => { sheet = { type: 'prepayForm', module: view.module, areaId: view.areaId, customerId: view.customerId }; render() })}>添加预存</button></div>`
          return `<div class="prepay-card ${ps.low ? 'low' : ''}">
            <div class="pp-main">
              <span class="pp-label">预存余额</span>
              <span class="pp-value">¥${fmt(ps.balance)}</span>
              <span class="pp-sub">已存 ¥${fmt(ps.totalIn)} · 已用 ¥${fmt(ps.totalUsed)}${ps.currentReading !== null ? ` · 底数 ${fmt(ps.baseReading)} → 现 ${fmt(ps.currentReading)}` : ''}</span>
            </div>
            <button class="pp-btn" ${A(() => { sheet = { type: 'prepayForm', module: view.module, areaId: view.areaId, customerId: view.customerId, id: ps.lastId }; render() })}>充值</button>
          </div>
          ${ps.low ? `<div class="calc-tip warn">${ic('info', 16)} 预存已用完，记得跟客户结算。</div>` : ''}`
        })()}
        <div class="section-title"><span>每月记录</span><span>点记录可编辑 / 标记交费</span></div>
        <div class="list">
          ${list.map((r) => {
            const due = r.paid ? { label: '已交', level: 'done' } : dueInfo(addMonths(r.month, 1) + '-01')
            return `<div class="utility-month-card ${r.paid ? 'paid' : 'unpaid'}">
              <button class="um-top" ${A(() => openUtilityForm(view.module, view.areaId, view.customerId, r.month, r.id))}>
                <span class="um-month">${esc(r.month)}</span>
                <span class="um-total">¥ ${fmt(utilityTotal(r))}</span>
                <span class="um-badge ${due.level}">${esc(due.label)}</span>
              </button>
              <div class="um-detail">
                <span>上月 ${fmt(r.prev)} → 本月 ${fmt(r.reading)}，用量 ${fmt(useAmount(r))}</span>
                <span>用量 ${fmt(useAmount(r))} × ¥${fmt(r.price)}</span>
                ${N(r.extra) ? `<span>额外 ¥${fmt(r.extra)}</span>` : ''}
                ${r.note ? `<span>备注：${esc(r.note)}</span>` : ''}
              </div>
            </div>`
          }).join('') || empty(`暂无${unit}记录，点右上角「添加」记一笔`, addFn)}
        </div>`,
      action: { label: '添加', fn: addFn },
    }
  }

  // 由 "2026-11" 得到下个月 "2026-12"，用于算缴费截止
  const addMonths = (monthStr, n) => {
    if (!/^\d{4}-\d{2}$/.test(monthStr || '')) return monthStr || ''
    const [y, m] = monthStr.split('-').map(Number)
    const d = new Date(y, m - 1 + n, 1)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  }

  function viewDebtList(view) {
    const list = data.debts.filter((d) => d.areaId === view.areaId)
    const addFn = () => openDebtForm(view.areaId)
    return {
      title: '欠账管理', subtitle: areaName(view.areaId), tabActive: 'debt',
      body: `
        ${searchBar('搜索姓名')}
        <div class="list">
          ${list.filter((d) => !query || d.name.includes(query)).map((d) => {
            const left = Math.max(0, N(d.amount) - paidOf(d))
            const due = dueInfo(d.dueDate, left <= 0)
            const cnt = paysOf(d).length
            return `<button class="list-item row-2col" ${I({ type: 'debtDetail', id: d.id })}>
              <span class="list-icon">${ic('debt', 20)}</span>
              <span class="list-main">
                <span class="list-title">${esc(d.name)}</span>
                <span class="list-subtitle">${due.level === 'overdue' || due.level === 'soon' ? `<b class="due-tag ${due.level}">${esc(due.label)}</b> ` : ''}约定 ${esc(d.dueDate || '未定')} · 已还 ¥${fmt(paidOf(d))}${cnt > 1 ? ` · 分 ${cnt} 次` : ''}</span>
              </span>
              <span class="row-side">
                <span class="list-meta ${left > 0 ? 'tone-red' : 'tone-green'}">${left > 0 ? `下欠 ¥${fmt(left)}` : '已结清'}</span>
                ${left > 0 ? `<span class="quick-pay" ${A(() => { sheet = { type: 'debtPay', id: d.id, amount: left }; render() })}>记还款</span>` : ''}
              </span>
            </button>`
          }).join('') || empty('该片区暂无欠账', addFn)}
        </div>`,
      action: { label: '添加', fn: addFn }, search: true,
    }
  }

  // 还款流水列表：每一笔单独一行，带日期和金额，能看出分几次、什么时候还的
  function payTrail(rec, label = '还款记录') {
    const rows = paysOf(rec)
    if (!rows.length) return ''
    return `<div class="pay-trail">
      <div class="pt-head"><span>${label}</span><span>共 ${rows.length} 笔 · 合计 ¥${fmt(sumPays(rec))}</span></div>
      ${rows.map((p) => `<div class="pt-row"><span class="pt-date">${esc(p.date || '—')}</span><span class="pt-amt">¥${fmt(p.amount)}</span></div>`).join('')}
    </div>`
  }

  function viewDebtDetail(view) {
    const d = data.debts.find((x) => x.id === view.id)
    if (!d) return { title: '欠账', body: empty('记录不存在') }
    const paid = paidOf(d)
    const left = Math.max(0, N(d.amount) - paid)
    const due = dueInfo(d.dueDate, left <= 0)
    const recordPay = () => { sheet = { type: 'debtPay', id: d.id, amount: Math.max(0, N(d.amount) - paid) }; render() }
    return {
      title: d.name, subtitle: '欠账明细',
      action: { label: '编辑', fn: () => openDebtForm(d.areaId, d.id) },
      body: `
        <div class="detail-head"><span class="detail-avatar">${ic('debt', 24)}</span>
          <div><h2>${left > 0 ? `下欠 ¥ ${fmt(left)}` : '已结清'} <span class="due-badge ${due.level}">${esc(due.label)}</span></h2><p>${esc(areaName(d.areaId))} · ${esc(d.name)}</p></div></div>
        <div class="field-list">
          ${field('姓名', d.name)}${field('欠账日期', d.debtDate || '—')}
          ${field('欠账金额', `¥ ${fmt(d.amount)}`, true)}
          ${field('约定还款时间', d.dueDate || '—')}${field('已还金额', `¥ ${fmt(paid)}`)}
          ${field('下欠金额', `¥ ${fmt(left)}`, true)}${d.note ? field('备注', d.note) : ''}
        </div>
        ${payTrail(d)}
        <div class="calc-tip">${ic('info', 16)} 下欠金额 = 欠账金额 − 已还金额；每次还款单独记日期，可看出第几次、哪天还的多少。</div>
        ${left > 0 ? `<button class="primary-btn" style="width:100%;margin-top:16px" ${A(recordPay)}>记录还款</button>` : ''}`,
    }
  }

  /* ---------- 物业费 ---------- */
  function viewPropertyList(view) {
    const all = data.property || []
    const list = all.filter((p) => p.areaId === view.areaId)
    const addFn = () => openPropertyForm(view.areaId)
    const should = list.reduce((s, p) => s + N(p.amount), 0)
    const got = list.reduce((s, p) => s + Math.min(paidOf(p), N(p.amount)), 0)
    return {
      title: '物业费管理', subtitle: areaName(view.areaId),
      body: `
        <div class="prop-sum">
          <span><b>¥${fmt(should)}</b><em>应收</em></span>
          <span><b>¥${fmt(got)}</b><em>已收</em></span>
          <span><b>¥${fmt(should - got)}</b><em>未收</em></span>
        </div>
        ${searchBar('搜索姓名')}
        <div class="list">
          ${list.filter((p) => !query || p.name.includes(query)).map((p) => {
            const paid = paidOf(p)
            const left = Math.max(0, N(p.amount) - paid)
            const cnt = paysOf(p).length
            return `<button class="list-item row-2col" ${I({ type: 'propertyDetail', id: p.id })}>
              <span class="list-icon">${ic('home', 20)}</span>
              <span class="list-main">
                <span class="list-title">${esc(p.name)}</span>
                <span class="list-subtitle">${esc(p.year || '—')} 年 · 已收 ¥${fmt(paid)} · 应收 ¥${fmt(p.amount)}${cnt > 1 ? ` · 分 ${cnt} 次` : ''}</span>
              </span>
              <span class="row-side">
                <span class="list-meta ${left > 0 ? 'tone-red' : 'tone-green'}">${left > 0 ? `未收 ¥${fmt(left)}` : '已收清'}</span>
                ${left > 0 ? `<span class="quick-pay" ${A(() => { sheet = { type: 'propertyPay', id: p.id, amount: left }; render() })}>记收款</span>` : ''}
              </span>
            </button>`
          }).join('') || empty('该片区暂无物业费记录', addFn)}
        </div>`,
      action: { label: '添加', fn: addFn }, search: true,
    }
  }

  function viewPropertyDetail(view) {
    const p = (data.property || []).find((x) => x.id === view.id)
    if (!p) return { title: '物业费', body: empty('记录不存在') }
    const paid = paidOf(p)
    const left = Math.max(0, N(p.amount) - paid)
    return {
      title: p.name, subtitle: '物业费明细',
      action: { label: '编辑', fn: () => openPropertyForm(p.areaId, p.id) },
      body: `
        <div class="detail-head"><span class="detail-avatar">${ic('home', 24)}</span>
          <div><h2>${left > 0 ? `未收 ¥ ${fmt(left)}` : '已收清'}</h2><p>${esc(areaName(p.areaId))} · ${esc(p.year || '—')} 年</p></div></div>
        <div class="field-list">
          ${field('姓名', p.name)}${field('片区', areaName(p.areaId))}
          ${field('年份', p.year || '—')}${field('应收金额', `¥ ${fmt(p.amount)}`, true)}
          ${field('已收金额', `¥ ${fmt(paid)}`)}${field('未收金额', `¥ ${fmt(left)}`, true)}
          ${p.note ? field('备注', p.note) : ''}
        </div>
        ${payTrail(p, '收款记录')}
        <div class="calc-tip">${ic('info', 16)} 未收 = 应收 − 已收；可多次收款，每次单独记日期。</div>
        ${left > 0 ? `<button class="primary-btn" style="width:100%;margin-top:16px" ${A(() => { sheet = { type: 'propertyPay', id: p.id, amount: left }; render() })}>记录收款</button>` : ''}`,
    }
  }

  function viewRentList(view) {
    const list = data.rents.filter((r) => r.areaId === view.areaId)
    const addFn = () => openRentForm(view.areaId)
    return {
      title: '地租管理', subtitle: areaName(view.areaId),
      body: `
        ${searchBar('搜索姓名')}
        <div class="list">
          ${list.filter((r) => !query || r.name.includes(query)).map((r) => {
            const paid = paidOf(r)
            const unpaid = Math.max(0, N(r.rent) - paid)
            const due = dueInfo(r.endDate, false, 'expiry')
            const rentWarn = due.level === 'expired' || due.level === 'soon' ? `<b class="due-tag ${due.level}">${esc(due.label)}</b>` : '' 
            const cnt = paysOf(r).length
            return `<button class="list-item row-2col" ${I({ type: 'rentDetail', id: r.id })}>
              <span class="list-icon">${ic('rent', 20)}</span>
              <span class="list-main">
                <span class="list-title">${esc(r.name)}${rentWarn ? ' ' + rentWarn : ''}</span>
                <span class="list-subtitle">${fmt(r.area)} 亩 · ¥${fmt(r.unitPrice)}/亩${r.escalation ? ` · ${esc(r.escalation)}` : ''}${cnt > 1 ? ` · 分 ${cnt} 次付` : ''}</span>
              </span>
              <span class="row-side">
                <span class="list-meta ${unpaid > 0 ? 'tone-orange' : 'tone-green'}">${unpaid > 0 ? `未付 ¥${fmt(unpaid)}` : '已付清'}</span>
              </span>
            </button>`
          }).join('') || empty('该片区暂无地租记录', addFn)}
        </div>`,
      action: { label: '添加', fn: addFn }, search: true,
    }
  }

  function viewRentDetail(view) {
    const r = data.rents.find((x) => x.id === view.id)
    if (!r) return { title: '地租', body: empty('记录不存在') }
    const paid = paidOf(r)
    const unpaid = Math.max(0, N(r.rent) - paid)
    const owe = Math.max(0, N(r.rent) - paid - N(r.payAmount))
    const due = dueInfo(r.endDate, false, 'expiry')
    const confirmPay = () => {
      if (N(r.payAmount) <= 0) return toast('请先填写本次付多少')
      addPay(r, r.payAmount); r.payAmount = 0; save(); toast('已确认收款，累计已付 ¥' + fmt(paidOf(r)))
    }
    return {
      title: r.name, subtitle: '地租明细',
      action: { label: '编辑', fn: () => openRentForm(r.areaId, r.id) },
      body: `
        <div class="detail-head"><span class="detail-avatar">${ic('rent', 24)}</span>
          <div><h2>${unpaid > 0 ? `未付 ¥ ${fmt(unpaid)}` : '已付清'} <span class="due-badge ${due.level}">${esc(due.label)}</span></h2><p>${esc(areaName(r.areaId))} · ${fmt(r.area)} 亩</p></div></div>
        <div class="field-list">
          ${field('片区', areaName(r.areaId))}${field('姓名', r.name)}
          ${field('面积', `${fmt(r.area)} 亩`)}${field('单价', `¥ ${fmt(r.unitPrice)} / 亩`)}
          ${field('递增', r.escalation || '—')}${field('地租', `¥ ${fmt(r.rent)}`, true)}
          ${field('签订日期', r.signDate || '—')}${field('到期日期', r.endDate || '—')}
          ${field('已付', `¥ ${fmt(paid)}`)}${field('未付', `¥ ${fmt(unpaid)}`, true)}
          ${field('付多少', `¥ ${fmt(r.payAmount)}`)}${field('欠多少', `¥ ${fmt(owe)}`, true)}
          ${r.note ? field('备注', r.note) : ''}
        </div>
        ${payTrail(r, '付款记录')}
        <div class="calc-tip">${ic('info', 16)} 未付 = 地租 − 已付；欠多少 = 未付 − 本次付款。每次付款单独记日期。</div>
        ${N(r.payAmount) > 0 ? `<button class="primary-btn" style="width:100%;margin-top:16px" ${A(confirmPay)}>${ic('check', 18)} 确认收款 ¥${fmt(r.payAmount)}</button>` : ''}`,
    }
  }

  function viewAreaManage() {
    return {
      title: '片区管理', subtitle: '添加 / 改名 / 删除',
      body: `
        <div class="page-desc">片区由各模块共用，修改后所有模块同步。删除片区不会删除其下的记录。</div>
        <div class="list">
          ${data.areas.map((a) => `
            <div class="area-card">
              <span class="list-icon">${ic('pin', 20)}</span>
              <div class="area-info"><h3>${esc(a.name)}</h3><p>${esc(a.note || '暂无备注')}</p></div>
              <button class="mini-btn" ${A(() => openAreaForm(a.id))}>改名</button>
              <button class="mini-btn danger" ${A(() => askDelete(a.name, () => {
                data.areas = data.areas.filter((x) => x.id !== a.id); save(); render(); toast('已删除片区')
              }))}>删除</button>
            </div>`).join('') || empty('还没有片区', () => openAreaForm())}
        </div>`,
      action: { label: '添加', fn: () => openAreaForm() },
    }
  }

  /* ---------- 备份 / 迁移 ---------- */
  const backupPayload = () => ({
    app: 'tengnong-flower', version: 1, exportedAt: new Date().toISOString(), data,
  })

  const bytesToB64 = (bytes) => {
    let bin = ''
    bytes.forEach((b) => { bin += String.fromCharCode(b) })
    return btoa(bin)
  }
  const b64ToBytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))

  // 生成备份码：先 gzip 压缩再转文字，长度约为原来的 1/5，方便存微信收藏 / 发给自己
  const backupCode = async () => {
    const text = JSON.stringify(backupPayload())
    const raw = new TextEncoder().encode(text)
    // 支持压缩时用 gzip（TN2），老设备不支持则回退到不压缩（TN1）
    if (typeof CompressionStream !== 'undefined') {
      try {
        const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))
        const gz = new Uint8Array(await new Response(stream).arrayBuffer())
        return 'TN2:' + bytesToB64(gz)
      } catch {}
    }
    return 'TN1:' + bytesToB64(raw)
  }

  // 兼容 http 环境的复制方法
  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        return true
      }
    } catch {}
    // 兜底：老方法，http 下也能用
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
      document.body.appendChild(ta)
      ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length)
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch { return false }
  }

  // 备份文件名：腾农花卉-备份-20261215-1145.txt
  const backupFileName = () => {
    const d = new Date(), p = (n) => String(n).padStart(2, '0')
    return `腾农花卉-备份-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.txt`
  }

  // 浏览器下载纯文本：电脑、手机浏览器通用
  const downloadText = (text, filename) => {
    try {
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = filename; a.style.display = 'none'
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 30000)
      return true
    } catch { return false }
  }

  // 导出备份文本：浏览器走下载；安卓 App 里走原生保存（存到手机的「下载」里）
  const exportText = (code) => {
    const filename = backupFileName()
    try {
      if (window.TNAndroid && typeof window.TNAndroid.saveTextFile === 'function') {
        const r = window.TNAndroid.saveTextFile(filename, code)
        if (r === 'PERMISSION') return toast('请允许存储权限，再点一次「导出文本文件」')
        if (r) return toast('已保存到「下载」：' + filename)
        return toast('保存失败，请改用「复制备份码」')
      }
    } catch {}
    if (downloadText(code, filename)) toast('已开始下载：' + filename)
    else toast('导出失败，请改用「复制备份码」')
  }

  // 一键保存：把备份码显示出来让用户复制（压缩是异步的）
  const exportData = async () => {
    toast('正在生成备份码…')
    const code = await backupCode()
    markBackup()
    sheet = { type: 'backup', code }
    render()
  }

  // 解析备份码，成功返回数据对象，失败返回 null；兼容 TN1/TN2/裸 JSON
  const parseBackupCode = async (code) => {
    try {
      const raw = String(code || '').replace(/\s+/g, '')
      if (!raw) return null
      let json = ''
      if (raw.startsWith('TN2:')) {
        if (typeof DecompressionStream === 'undefined') return null
        const stream = new Blob([b64ToBytes(raw.slice(4))]).stream().pipeThrough(new DecompressionStream('gzip'))
        const bytes = new Uint8Array(await new Response(stream).arrayBuffer())
        json = new TextDecoder().decode(bytes)
      } else if (raw.startsWith('TN1:')) {
        json = new TextDecoder().decode(b64ToBytes(raw.slice(4)))
      } else {
        json = raw
      }
      const parsed = JSON.parse(json)
      const d = parsed && parsed.data ? parsed.data : parsed
      if (!d || typeof d !== 'object') return null
      // 六个模块必须齐全，缺任何一个都说明备份码坏了/复制不全，绝不能恢复成残缺数据
      const keys = ['areas', 'customers', 'contracts', 'water', 'electric', 'debts', 'rents']
      if (!keys.every((k) => Array.isArray(d[k]))) return null
      // 物业费是新加的模块：老备份里没有，补空数组即可，不能因为缺它就拒绝恢复
      if (!Array.isArray(d.property)) d.property = []
      if (!Array.isArray(d.prepays)) d.prepays = []
      if (!Array.isArray(d.areaFees)) d.areaFees = []
      if (!Array.isArray(d.utilityLedger)) d.utilityLedger = []
      return d
    } catch { return null }
  }

  // 一键恢复：弹出粘贴框，让用户粘贴备份码
  const importData = () => {
    sheet = { type: 'restore' }
    render()
  }

  // 确认粘贴的备份码有效后，走覆盖确认（解压是异步的）
  const confirmRestore = async () => {
    const code = v('restoreCode')
    if (!code.trim()) return toast('请先粘贴备份码')
    toast('正在检查备份码…')
    const d = await parseBackupCode(code)
    if (!d) return toast('这串文字不对或没复制完整，请检查后重试')
    const counts = `${d.areas.length} 片区 · ${d.customers.length} 客户 · ${d.contracts.length} 合同 · 水${d.water.length}笔 · 电${d.electric.length}笔 · 欠账${d.debts.length}笔 · 地租${d.rents.length}笔 · 物业费${(d.property || []).length}笔 · 预存${(d.prepays || []).length}笔 · 公摊${(d.areaFees || []).length}条 · 水电收支${(d.utilityLedger || []).length}笔`
    confirmBox = {
      title: '用这份备份恢复数据？',
      tip: `备份内容：${counts}。恢复后当前数据将被替换。`,
      icon: 'swap',
      okText: '确认恢复',
      danger: false,
      fn: () => {
        data = {
          areas: d.areas || [], customers: d.customers || [], contracts: d.contracts || [],
          water: d.water || [], electric: d.electric || [], debts: d.debts || [], rents: d.rents || [],
          prepays: d.prepays || [], // 预存余额：不能漏，否则恢复后客户预存的钱全没了
          property: d.property || [], // 物业费：老备份没有这个字段，补空数组即可
          areaFees: d.areaFees || [], // 总表 / 水机公摊计算
          utilityLedger: d.utilityLedger || [], // 水电预存与收款
        }
        save(); markBackup(); stack = [{ type: 'home' }]; sheet = null; render(); toast('数据已恢复')
      },
    }
    sheet = null
    render()
  }

  function viewAbout() {
    const today = new Date().toISOString().slice(0, 10)
    const resetDemo = () => { data = JSON.parse(JSON.stringify(seed)); save(); goHome(); toast('已回到演示初始状态') }
    return {
      title: '关于与数据', subtitle: '备份 · 迁移 · 数据管理',
      body: `
        <div class="detail-head"><span class="detail-avatar">${ic('leaf', 24)}</span>
          <div><h2>腾农花卉</h2><p>本地数据 · 无需联网 · ${isDemo ? '演示模式' : '正式版'}</p></div></div>
        <div class="field-list">
          ${field('版本', '1.0')}${field('数据存储', isDemo ? '演示数据（不碰真实数据）' : '仅保存在本手机，不上传')}
          ${field('客户', `${data.customers.length} 位`)}${field('合同', `${data.contracts.length} 份`)}
          ${field('片区', `${data.areas.length} 个`)}${field('今日', today)}
        </div>
        ${isDemo ? `<div class="section-title"><span>演示操作</span></div>
        <div class="list">
          ${listItem({ title: '回到演示初始状态', subtitle: '录坏了一条，点这里从头重来', iconName: 'info', act: resetDemo })}
        </div>` : `
        <div class="section-title"><span>数据保管</span></div>
        <div class="calc-tip">${ic('info', 16)} 换设备前，回到首页点「一键保存数据」，可以复制备份码，也可以导出 .txt 文本文件；换新设备后点「一键恢复数据」，粘贴备份码或选择这个 .txt 文件即可。</div>
        <div class="list">
          ${listItem({ title: '一键保存数据', subtitle: backupText(), iconName: 'check', act: exportData })}
          ${listItem({ title: '一键恢复数据', subtitle: '把之前存的备份码粘回来，数据全回来', iconName: 'swap', act: importData })}
        </div>
        <div class="section-title"><span>数据操作</span></div>
        <div class="list">
          ${listItem({ title: '清空全部数据', subtitle: '删除所有客户、合同与账务记录', iconName: 'trash', act: () => askDelete('当前所有数据', () => {
            data = blank(); save(); goHome(); toast('已清空数据')
          }) })}
        </div>`}
        <div class="calc-tip" style="margin-top:16px">${ic('info', 16)} 数据存在本机浏览器，不上传任何服务器，也没有会员和年费。</div>`,
    }
  }

  /* ---------- 表单弹层 ---------- */
  const openAreaForm = (id) => {
    const a = data.areas.find((x) => x.id === id)
    sheet = { type: 'areaForm', id, name: a?.name || '', note: a?.note || '' }; render()
  }
  const openCustomerForm = (areaId, id) => {
    const c = data.customers.find((x) => x.id === id)
    sheet = { type: 'customerForm', areaId, id, name: c?.name || '', gender: c?.gender || '男', birthday: c?.birthday || '', idno: c?.idno || '', address: c?.address || '', landArea: c?.landArea ?? '' }; render()
  }
  const openContractForm = (kind, areaId, id) => {
    const c = data.contracts.find((x) => x.id === id)
    sheet = { type: 'contractForm', kind, areaId, id, name: c?.name || '', phone: c?.phone || '', landArea: c?.landArea ?? '', startDate: c?.startDate || '', endDate: c?.endDate || '', rent: c?.rent ?? '', escalation: c?.escalation || '', note: c?.note || '' }; render()
  }
  // 片区总表 / 水机公摊表单：一个月一条，水费电费通用
  const openAreaFeeForm = (areaId, module, month, id) => {
    const f = (data.areaFees || []).find((x) => x.id === id)
    const ms = f && Array.isArray(f.machines) ? f.machines.map((m) => ({ ...m })) : []
    sheet = {
      type: 'areaFeeForm', areaId, module, id, month: f?.month || month || monthNow(),
      mainUse: f?.mainUse, mainPrev: f?.mainPrev ?? '', mainReading: f?.mainReading ?? '',
      price: f?.price ?? (module === 'water' ? 2.2 : 0.85), households: f?.households ?? '',
      machines: ms, note: f?.note || '',
    }
    render()
  }
  const openUtilityForm = (module, areaId, customerId, month, id) => {
    const key = module === 'water' ? 'water' : 'electric'
    const r = data[key].find((x) => x.id === id)
    // 新增时，上月读数自动带出该客户最近一次的读数
    const last = r || latestReading(key, customerId)
    const feeMonths = (data.areaFees || []).filter((f) => f.areaId === areaId && f.module === module).map((f) => f.month).sort()
    const targetMonth = r?.month || month || feeMonths[feeMonths.length - 1] || monthNow()
    const fee = areaFeeOf(areaId, module, targetMonth)
    const autoExtra = fee ? areaFeeCalc(fee).extra : 0
    sheet = { type: 'utilityForm', module, key, areaId, customerId, id,
      month: targetMonth, prev: r?.prev ?? last?.reading ?? 0,
      reading: r?.reading ?? '', price: r?.price ?? last?.price ?? (module === 'water' ? 2.2 : 0.85),
      extra: r?.extra ?? autoExtra, autoExtra, paid: r?.paid ?? false, note: r?.note || '' }; render()
  }
  const openDebtForm = (areaId, id) => {
    const d = data.debts.find((x) => x.id === id)
    sheet = { type: 'debtForm', areaId, id, name: d?.name || '', debtDate: d?.debtDate || '', amount: d?.amount ?? '', dueDate: d?.dueDate || '', paid: d ? paidOf(d) : 0, note: d?.note || '' }; render()
  }
  // 表单里手工改了「已付/已还」总额时，把流水重置成一笔，避免流水与总额对不上
  const syncPaid = (rec, newPaid) => {
    const np = Math.round(N(newPaid) * 100) / 100
    if (!Array.isArray(rec.payments)) rec.payments = []
    const cur = Math.round(sumPays(rec) * 100) / 100
    if (cur > 0 && Math.abs(cur - np) > 0.001) {
      rec.payments = np > 0 ? [{ id: uid(), date: todayStr(), amount: np }] : []
    } else if (!rec.payments.length && np > 0 && !N(rec.paid)) {
      rec.payments = [{ id: uid(), date: todayStr(), amount: np }]
    }
    rec.paid = np
  }
  const openPropertyForm = (areaId, id) => {
    const p = (data.property || []).find((x) => x.id === id)
    sheet = { type: 'propertyForm', areaId, id, name: p?.name || '', year: p?.year || String(new Date().getFullYear()), amount: p?.amount ?? '', paid: p ? paidOf(p) : 0, note: p?.note || '' }; render()
  }
  const openRentForm = (areaId, id) => {
    const r = data.rents.find((x) => x.id === id)
    sheet = { type: 'rentForm', areaId, id, name: r?.name || '', area: r?.area ?? '', unitPrice: r?.unitPrice ?? '', rent: r?.rent ?? '', escalation: r?.escalation || '', signDate: r?.signDate || '', endDate: r?.endDate || '', paid: r ? paidOf(r) : 0, payAmount: r?.payAmount ?? 0, note: r?.note || '' }; render()
  }
  const askDelete = (name, fn) => { confirmBox = { name, fn }; render() }

  function sheetHTML() {
    if (!sheet) return ''
    let title = '', body = ''
    const s = sheet
    const close = () => { sheet = null; render() }

    if (s.type === 'areaForm') {
      title = s.id ? '修改片区' : '添加片区'
      body = `${input('f_name', '片区名称 *', s.name, { required: true, placeholder: '如：一分地片区' })}
        ${input('f_note', '备注', s.note, { placeholder: '如：东边大棚一带' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写片区名称')
          if (s.id) { const a = data.areas.find((x) => x.id === s.id); a.name = name; a.note = v('f_note') }
          else data.areas.unshift({ id: uid(), name, note: v('f_note') })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.areas = data.areas.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'areaManage') {
      title = '管理片区'
      body = `<div class="page-desc">修改片区名称后，各模块同步显示新名称。</div>
        <div class="list">${data.areas.map((a) => `
          <div class="area-card">
            <span class="list-icon">${ic('pin', 20)}</span>
            <div class="area-info"><h3>${esc(a.name)}</h3><p>${esc(a.note || '暂无备注')}</p></div>
            <button class="mini-btn" ${A(() => openAreaForm(a.id))}>改名</button>
            <button class="mini-btn danger" ${A(() => askDelete(a.name, () => {
              data.areas = data.areas.filter((x) => x.id !== a.id); save(); render(); toast('已删除片区')
            }))}>删除</button>
          </div>`).join('') || empty('还没有片区')}</div>
        <div style="margin-top:16px">${saveBar(() => openAreaForm(), close, null, '添加片区')}</div>`
    } else if (s.type === 'customerForm') {
      title = s.id ? '编辑客户' : '添加客户'
      body = `
        ${input('f_name', '姓名 *', s.name, { required: true, placeholder: '客户姓名' })}
        <div class="form-row">${input('f_gender', '性别', s.gender, { options: ['男', '女'] })}${input('f_birthday', '出生年月日', s.birthday, { type: 'date' })}</div>
        <div class="calc-tip">${ic('info', 16)} 年龄根据出生年月日自动计算</div>
        ${input('f_idno', '身份证号', s.idno, { placeholder: '选填，18 位身份证号' })}
        ${input('f_address', '家庭住址', s.address, { placeholder: '详细住址' })}
        ${input('f_area', '所在片区', areaName(s.areaId), { options: data.areas.map((a) => a.name) })}
        ${input('f_land', '租种面积（亩）', s.landArea, { type: 'number', placeholder: '0' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写姓名')
          const area = data.areas.find((a) => a.name === v('f_area'))
          const idno = v('f_idno').replace(/\s+/g, '').toUpperCase()
          if (idno && !/^\d{15}$|^\d{17}[\dX]$/.test(idno)) return toast('身份证号应为 18 位（末位可为 X）')
          const patch = { name, gender: v('f_gender'), birthday: v('f_birthday'), idno, address: v('f_address'), areaId: area?.id || s.areaId, landArea: N(v('f_land')) }
          if (s.id) Object.assign(data.customers.find((x) => x.id === s.id), patch)
          else data.customers.unshift({ id: uid(), ...patch })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.customers = data.customers.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'contractForm') {
      title = s.id ? '编辑合同' : `添加${KIND_LABEL[s.kind] || '合同'}`
      const needArea = s.kind === 'rent-out'
      body = `
        ${needArea ? input('f_area', '所在片区', areaName(s.areaId), { options: data.areas.map((a) => a.name) }) : ''}
        ${input('f_name', '姓名 / 单位 *', s.name, { required: true, placeholder: '姓名或单位名称' })}
        ${input('f_phone', '联系电话', s.phone, { type: 'tel', placeholder: '手机号，方便按电话搜索' })}
        ${input('f_land', '租地面积（亩）', s.landArea, { type: 'number', placeholder: '0' })}
        <div class="form-row">${input('f_start', '租地时间', s.startDate, { type: 'date' })}${input('f_end', '到期时间', s.endDate, { type: 'date' })}</div>
        ${input('f_rent', '地租（元/年）', s.rent, { type: 'number', placeholder: '0' })}
        ${input('f_esc', '如何递增', s.escalation, { placeholder: '如：每年递增 5%' })}
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写姓名')
          const area = data.areas.find((a) => a.name === v('f_area'))
          const patch = { kind: s.kind, name, phone: v('f_phone'), landArea: N(v('f_land')), startDate: v('f_start'), endDate: v('f_end'), rent: N(v('f_rent')), escalation: v('f_esc'), note: v('f_note'), ...(needArea ? { areaId: area?.id || s.areaId } : {}) }
          if (s.id) Object.assign(data.contracts.find((x) => x.id === s.id), patch)
          else data.contracts.unshift({ id: uid(), ...patch })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.contracts = data.contracts.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'areaFeeForm') {
      const isWater = s.module === 'water'
      title = `${isWater ? '水费' : '电费'} · 总表 / 水机公摊 ${s.month}`
      const ms = Array.isArray(s.machines) ? s.machines : []
      const machineRows = ms.map((m, i) => `
        <div class="machine-row" data-mi="${i}">
          <div class="form-row">${input('mf_name_' + i, '水机名称', m.name, { placeholder: '如：大水机 1' })}${input('mf_read_' + i, '本月读数（度）', m.reading, { type: 'number', placeholder: '0' })}</div>
          ${input('mf_price_' + i, '水机电价（元/度）', m.price, { type: 'number', placeholder: '如 0.85' })}
          <button class="mini-btn danger" ${A(() => {
            const cur = [...document.querySelectorAll('.machine-row')].map((row, j) => {
              const mi = row.dataset.mi
              return { id: ms[j]?.id || uid(), name: v('mf_name_' + mi), reading: N(v('mf_read_' + mi)), price: N(v('mf_price_' + mi)) }
            })
            s.machines = cur.filter((_, j) => j !== i); render()
          })}>删除这台水机</button>
        </div>`).join('')
      body = `
        <div class="page-desc">一个月填一条。总表算损耗公摊，水机算每户水机费，两者相加就是每户的「额外费用」。</div>
        ${input('f_month', '月份', s.month, { type: 'month' })}
        <div class="calc-tip">${ic('info', 16)} 总表当月度数：可以只填「本月用电度数」，也可以填上月 / 本月读数自动相减。</div>
        ${input('f_mainuse', '总表当月度数（直接填）', s.mainUse ?? '', { type: 'number', placeholder: '如 950' })}
        <div class="form-row">${input('f_mainprev', '或：上月读数', s.mainPrev, { type: 'number', placeholder: '选填' })}${input('f_mainread', '本月读数', s.mainReading, { type: 'number', placeholder: '选填' })}</div>
        <div class="form-row">${input('f_price', '电价 / 水价（元/度）', s.price, { type: 'number', placeholder: '如 0.85' })}${input('f_house', '片区户数', s.households, { type: 'number', placeholder: '如 3' })}</div>
        <div class="section-title"><span>大水机（可多台）</span><button class="mini-btn" ${A(() => {
          s.machines = [...document.querySelectorAll('.machine-row')].map((row, j) => {
            const mi = row.dataset.mi
            return { id: ms[j]?.id || uid(), name: v('mf_name_' + mi), reading: N(v('mf_read_' + mi)), price: N(v('mf_price_' + mi)) }
          })
          s.machines.push({ id: uid(), name: '', reading: '', price: s.price || '' }); render()
        })}>+ 加水机</button></div>
        ${machineRows || '<div class="form-hint">没有水机就不用填；有就点「+ 加水机」。</div>'}
        <div class="calc-board preview" id="afPreview"></div>
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const machineList = [...document.querySelectorAll('.machine-row')].map((row, j) => {
            const mi = row.dataset.mi
            return { id: ms[j]?.id || uid(), name: v('mf_name_' + mi) || '水机', reading: N(v('mf_read_' + mi)), price: N(v('mf_price_' + mi)) }
          })
          const patch = {
            areaId: s.areaId, module: s.module, month: v('f_month') || s.month,
            mainUse: v('f_mainuse') !== '' ? N(v('f_mainuse')) : undefined,
            mainPrev: N(v('f_mainprev')), mainReading: N(v('f_mainread')),
            price: N(v('f_price')), households: N(v('f_house')), machines: machineList, note: v('f_note'),
          }
          if (!Array.isArray(data.areaFees)) data.areaFees = []
          if (s.id) Object.assign(data.areaFees.find((x) => x.id === s.id), patch)
          else data.areaFees.push({ id: uid(), ...patch })
          save(); close(); toast('公摊数据已保存')
        }, close, s.id && (() => askDelete('本月公摊数据', () => {
          data.areaFees = data.areaFees.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'ledgerForm') {
      const isWater = s.module === 'water'
      title = `${isWater ? '水费' : '电费'} · ${s.kind === 'prepay' ? '记预存' : '记收款'}`
      body = `
        <div class="calc-tip">${ic('info', 16)} ${s.kind === 'prepay' ? `预存给${isWater ? '水利局' : '电力公司'}的钱，算你先垫出去的成本。` : '从客户手里收上来的钱，算收回来的款。'}</div>
        ${input('f_amount', '金额（元）*', '', { type: 'number', placeholder: '如 2000', required: true })}
        ${input('f_date', '日期', todayStr(), { type: 'date' })}
        ${input('f_note', '备注', '', { placeholder: s.kind === 'prepay' ? '如：预存 11 月电费' : '如：收 11 月电费' })}
        ${saveBar(() => {
          const amount = N(v('f_amount')); if (!amount) return toast('请填写金额')
          if (!Array.isArray(data.utilityLedger)) data.utilityLedger = []
          data.utilityLedger.push({ id: uid(), areaId: s.areaId, module: s.module, kind: s.kind, amount, date: v('f_date') || todayStr(), note: v('f_note') })
          save(); close(); toast('已记录')
        }, close)}`
    } else if (s.type === 'ledgerList') {
      const isWater = s.module === 'water'
      title = `${isWater ? '水费' : '电费'} · 收支流水`
      const rows = ledgerOf(s.areaId, s.module).sort((a, b) => String(b.date).localeCompare(String(a.date)))
      body = `<div class="page-desc">预存 = 你垫出去的钱；收款 = 从客户收回的钱。收款减预存就是盈亏。</div>
        <div class="list">${rows.map((p) => `<div class="area-card">
          <div class="area-info"><h3>${p.kind === 'prepay' ? '预存' : '收款'} ¥${fmt(p.amount)}</h3><p>${esc(p.date || '—')} ${p.note ? '· ' + esc(p.note) : ''}</p></div>
          <button class="mini-btn danger" ${A(() => { data.utilityLedger = data.utilityLedger.filter((x) => x.id !== p.id); save(); render(); toast('已删除') })}>删除</button>
        </div>`).join('') || empty('还没有流水')}</div>`
    } else if (s.type === 'utilityPick') {
      title = `选择客户 · ${s.module === 'water' ? '水费' : '电费'}`
      const custs = data.customers.filter((c) => c.areaId === s.areaId)
      body = `<div class="page-desc">选一位客户，接着填写本月${s.module === 'water' ? '用水' : '用电'}抄表数。</div>
        ${custs.length ? `<div class="list">${custs.map((c) => listItem({
          title: c.name, subtitle: `租种 ${fmt(c.landArea)} 亩`,
          iconName: 'users', act: () => openUtilityForm(s.module, s.areaId, c.id),
        })).join('')}</div>` : empty('该片区暂无客户，请先到「客户信息」添加客户')}`
    } else if (s.type === 'utilityForm') {
      const isWater = s.module === 'water'
      title = s.id ? `编辑${isWater ? '水费' : '电费'}` : `添加${isWater ? '水费' : '电费'}记录`
      const custs = data.customers.filter((c) => c.areaId === s.areaId)
      const sample = { prev: N(s.prev), reading: N(s.reading), price: N(s.price), extra: N(s.extra) }
      body = `
        ${input('f_cust', '客户', customerName(s.customerId), { options: custs.map((c) => c.name) })}
        ${input('f_month', '月份', s.month, { type: 'month' })}
        <div class="form-row">${input('f_prev', '上月读数', s.prev, { type: 'number', placeholder: '0' })}${input('f_reading', '本月读数', s.reading, { type: 'number', placeholder: '0' })}</div>
        <div class="form-row">${input('f_price', '单价（元/度）', s.price, { type: 'number', placeholder: '0' })}${input('f_extra', '额外费用（水机+损耗，元）', s.extra, { type: 'number', placeholder: '0' })}</div>
        <div class="calc-tip">${ic('info', 16)} 用量 <b id="uUsePreview">${fmt(useAmount(sample))}</b> 度 × 单价 + 额外费用 = 总计 <b id="uTotalPreview">¥${fmt(utilityTotal(sample))}</b></div>
        ${N(s.autoExtra) > 0 && !s.id ? `<div class="calc-tip">${ic('info', 16)} 已按本片区总表 / 水机公摊自动填入额外费用 <b>¥${fmt(s.autoExtra)}</b>（每户损耗 + 水机费）。改了可手动调整。</div>` : ''}
        <label class="check-field"><input id="f_paid" type="checkbox" ${s.paid ? 'checked' : ''}/><span>本月的${isWater ? '水费' : '电费'}已交</span></label>
        <div class="calc-tip">${ic('info', 16)} 已交显示绿色，未交显示红色，方便催收。</div>
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const cust = custs.find((c) => c.name === v('f_cust'))
          const patch = { areaId: s.areaId, customerId: cust?.id || s.customerId, month: v('f_month'), prev: N(v('f_prev')), reading: N(v('f_reading')), price: N(v('f_price')), extra: N(v('f_extra')), paid: document.getElementById('f_paid')?.checked || false, note: v('f_note') }
          if (s.id) Object.assign(data[s.key].find((x) => x.id === s.id), patch)
          else data[s.key].unshift({ id: uid(), ...patch })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.month, () => {
          data[s.key] = data[s.key].filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'prepayForm') {
      const isWater = s.module === 'water'
      const name = customerName(s.customerId)
      const ps = prepayState(s.customerId, s.module)
      title = `预存${isWater ? '水费' : '电费'} · ${name}`
      body = `
        <div class="page-desc">记下客户预存了多少钱、当时表上是多少度。以后每次抄表，App 会自动按单价扣减，随时能看到还剩多少。</div>
        ${ps ? `<div class="calc-tip">${ic('info', 16)} 当前余额 <b>¥${fmt(ps.balance)}</b>（已存 ¥${fmt(ps.totalIn)}，已用 ¥${fmt(ps.totalUsed)}）</div>` : ''}
        ${input('f_amount', '本次预存金额（元）*', '', { type: 'number', placeholder: '如 300', required: true })}
        ${input('f_base', '存钱时表上读数（底数）', '', { type: 'number', placeholder: '如 126' })}
        ${input('f_date', '预存日期', new Date().toISOString().slice(0, 10), { type: 'date' })}
        ${input('f_pprice', '单价（元/度）', '', { type: 'number', placeholder: '如 0.6' })}
        ${saveBar(() => {
          const amount = N(v('f_amount')); if (!amount) return toast('请填写预存金额')
          if (!Array.isArray(data.prepays)) data.prepays = []
          const patch = { amount, baseReading: N(v('f_base')), date: v('f_date') || new Date().toISOString().slice(0, 10), price: N(v('f_pprice')) }
          const exist = s.id && data.prepays.find((x) => x.id === s.id)
          if (exist) Object.assign(exist, patch)
          else data.prepays.push({ id: uid(), areaId: s.areaId, customerId: s.customerId, module: s.module, ...patch })
          save(); close(); toast(s.id ? '预存已修改' : '预存已记录')
        }, close, s.id && (() => askDelete('这笔预存', () => {
          data.prepays = data.prepays.filter((x) => x.id !== s.id); save(); close(); toast('预存已删除')
        })))}`
    } else if (s.type === 'debtForm') {
      title = s.id ? '编辑欠账' : '添加欠账'
      body = `
        ${input('f_name', '姓名 *', s.name, { required: true, placeholder: '欠款人姓名' })}
        <div class="form-row">${input('f_debtdate', '欠账日期', s.debtDate, { type: 'date' })}${input('f_due', '约定还款时间', s.dueDate, { type: 'date' })}</div>
        ${input('f_amount', '欠账金额（元）', s.amount, { type: 'number', placeholder: '0' })}
        ${input('f_paid', '已还金额（元）', s.paid, { type: 'number', placeholder: '0' })}
        <div class="calc-tip">${ic('info', 16)} 下欠金额 = 欠账金额 − 已还金额，自动计算。到期前 7 天提醒，逾期显示红色。</div>
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写姓名')
          const patch = { areaId: s.areaId, name, debtDate: v('f_debtdate'), amount: N(v('f_amount')), dueDate: v('f_due'), paid: N(v('f_paid')), note: v('f_note') }
          if (s.id) { const rec = data.debts.find((x) => x.id === s.id); Object.assign(rec, patch); syncPaid(rec, patch.paid) }
          else data.debts.unshift({ id: uid(), ...patch, payments: N(patch.paid) > 0 ? [{ id: uid(), date: todayStr(), amount: N(patch.paid) }] : [] })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.debts = data.debts.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'debtPay') {
      const d = data.debts.find((x) => x.id === s.id)
      title = `记录还款${d ? ' · ' + d.name : ''}`
      body = `
        <div class="calc-tip">${ic('info', 16)} ${d ? `当前下欠 ¥${fmt(Math.max(0, N(d.amount) - paidOf(d)))}` : ''}</div>
        ${input('f_pay', '本次还款金额（元）', s.amount, { type: 'number', placeholder: '0' })}
        ${input('f_paydate', '还款日期', todayStr(), { type: 'date' })}
        <div class="calc-tip">${ic('info', 16)} 每次还款单独记一笔日期和金额，明细里能看到是第几次、哪天还的。</div>
        ${saveBar(() => {
          const add = N(v('f_pay'))
          if (!(add > 0)) return toast('请输入还款金额')
          if (!d) return toast('记录不存在')
          addPay(d, add, v('f_paydate')); save(); close(); toast('已记录还款 ¥' + fmt(add) + ' · ' + (v('f_paydate') || todayStr()))
        }, close, null, '确认还款')}`
    } else if (s.type === 'propertyPay') {
      const p = (data.property || []).find((x) => x.id === s.id)
      title = `记录收款${p ? ' · ' + p.name : ''}`
      body = `
        <div class="calc-tip">${ic('info', 16)} ${p ? `当前未收 ¥${fmt(Math.max(0, N(p.amount) - paidOf(p)))}` : ''}</div>
        ${input('f_pay', '本次收款金额（元）', s.amount, { type: 'number', placeholder: '0' })}
        ${input('f_paydate', '收款日期', todayStr(), { type: 'date' })}
        ${saveBar(() => {
          const add = N(v('f_pay'))
          if (!(add > 0)) return toast('请输入收款金额')
          if (!p) return toast('记录不存在')
          addPay(p, add, v('f_paydate')); save(); close(); toast('已记录收款 ¥' + fmt(add))
        }, close, null, '确认收款')}`
    } else if (s.type === 'propertyForm') {
      title = s.id ? '编辑物业费' : '添加物业费'
      body = `
        ${input('f_name', '姓名 *', s.name, { required: true, placeholder: '姓名' })}
        <div class="form-row">${input('f_year', '年份', s.year || String(new Date().getFullYear()), { placeholder: '2026' })}${input('f_amount', '应收金额（元）', s.amount, { type: 'number', placeholder: '0' })}</div>
        ${input('f_paid', '已收金额（元）', s.paid, { type: 'number', placeholder: '0' })}
        <div class="calc-tip">${ic('info', 16)} 未收 = 应收 − 已收。之后每次收款单独记日期，可看出分几次交的。</div>
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写姓名')
          const patch = { areaId: s.areaId, name, year: v('f_year'), amount: N(v('f_amount')), paid: N(v('f_paid')), note: v('f_note') }
          if (s.id) { const rec = (data.property || []).find((x) => x.id === s.id); Object.assign(rec, patch); syncPaid(rec, patch.paid) }
          else { if (!Array.isArray(data.property)) data.property = []; data.property.unshift({ id: uid(), ...patch, payments: N(patch.paid) > 0 ? [{ id: uid(), date: todayStr(), amount: N(patch.paid) }] : [] }) }
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.property = (data.property || []).filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'rentForm') {
      title = s.id ? '编辑地租' : '添加地租'
      body = `
        ${input('f_name', '姓名 *', s.name, { required: true, placeholder: '姓名' })}
        <div class="form-row">${input('f_area', '面积（亩）', s.area, { type: 'number', placeholder: '0' })}${input('f_unit', '单价（元/亩）', s.unitPrice, { type: 'number', placeholder: '0' })}</div>
        ${input('f_rent', '地租（元/年）', s.rent, { type: 'number', placeholder: '0' })}
        ${input('f_esc', '递增方式', s.escalation, { placeholder: '如：每年递增 5%' })}
        <div class="form-row">${input('f_sign', '签订日期', s.signDate, { type: 'date' })}${input('f_end', '到期日期', s.endDate, { type: 'date' })}</div>
        <div class="form-row">${input('f_paid', '已付（元）', s.paid, { type: 'number', placeholder: '0' })}${input('f_pay', '本次付多少（元）', s.payAmount, { type: 'number', placeholder: '0' })}</div>
        <div class="calc-tip">${ic('info', 16)} 未付 = 地租 − 已付；欠多少 = 未付 − 本次付款。到期前 7 天提醒。</div>
        ${input('f_note', '备注', s.note, { placeholder: '选填' })}
        ${saveBar(() => {
          const name = v('f_name'); if (!name) return toast('请填写姓名')
          const patch = { areaId: s.areaId, name, area: N(v('f_area')), unitPrice: N(v('f_unit')), rent: N(v('f_rent')), escalation: v('f_esc'), signDate: v('f_sign'), endDate: v('f_end'), paid: N(v('f_paid')), payAmount: N(v('f_pay')), note: v('f_note') }
          if (s.id) { const rec = data.rents.find((x) => x.id === s.id); Object.assign(rec, patch); syncPaid(rec, patch.paid) }
          else data.rents.unshift({ id: uid(), ...patch, payments: N(patch.paid) > 0 ? [{ id: uid(), date: todayStr(), amount: N(patch.paid) }] : [] })
          save(); close(); toast('已保存')
        }, close, s.id && (() => askDelete(s.name, () => {
          data.rents = data.rents.filter((x) => x.id !== s.id); save(); close(); toast('已删除')
        })))}`
    } else if (s.type === 'backup') {
      title = '保存数据（备份码）'
      body = `
        <div class="calc-tip">${ic('info', 16)} 下面这串文字就是你全部的数据。你可以「复制备份码」，也可以「导出文本文件」存到手机或电脑；换设备后粘贴备份码或导入这个文件即可恢复。</div>
        <div class="backup-actions" style="margin:var(--sp-3) 0">
          <button class="backup-btn primary" ${A(async () => {
            const ok = await copyText(s.code)
            toast(ok ? '已复制，去微信收藏粘贴保存' : '复制失败，请长按下面文字手动复制')
          })}>${ic('copy', 18)} 复制备份码</button>
          <button class="backup-btn" ${A(() => exportText(s.code))}>${ic('download', 18)} 导出文本文件</button>
        </div>
        <textarea id="backupText" class="backup-textarea" readonly>${esc(s.code)}</textarea>
        <div class="calc-tip">如果按钮复制不了，就长按这段文字，选「全选 → 复制」。导出的 .txt 文件里就是这串文字：手机上存在「下载」里，电脑浏览器存到下载文件夹。</div>
        ${saveBar(() => { render(); toast('保存好了，记得把备份码存进微信收藏，或留好导出的 .txt 文件') }, close, null, '我已存好')}`
    } else if (s.type === 'restore') {
      title = '恢复数据'
      body = `
        <div class="calc-tip">${ic('info', 16)} 把之前保存的备份码粘贴到下面，或者选择之前导出的 .txt 文件；手机、电脑都能用。点「下一步」恢复全部数据。</div>
        <button class="backup-btn backup-file-btn" ${A(() => document.getElementById('restoreFile')?.click())}>${ic('file', 18)} 选择备份文本（.txt）</button>
        <input id="restoreFile" type="file" accept=".txt,text/plain" hidden />
        <label class="input-field"><span class="input-label">粘贴备份码，或选文件后核对内容</span>
          <textarea id="restoreCode" class="backup-textarea" placeholder="把上次保存的那串文字粘贴到这里；也可以点上面的按钮选择 .txt 文件"></textarea>
        </label>
        ${saveBar(confirmRestore, close, null, '下一步')}`
    }
    return `<div class="sheet-backdrop" data-bd="1"><div class="sheet" role="dialog" aria-modal="true">
      <div class="sheet-head"><h2>${esc(title)}</h2><button class="icon-btn" ${A(close)} aria-label="关闭">${ic('x', 22)}</button></div>
      <div class="sheet-body">${body}</div>
    </div></div>`
  }

  function renderView() {
    const view = cur()
    NAV = []; ACT = []
    switch (view.type) {
      case 'home': return viewHome()
      case 'contractHub': return viewContractHub()
      case 'contractList': return viewContractList(view)
      case 'contractDetail': return viewContractDetail(view)
      case 'areaList': return viewAreaList(view)
      case 'customerList': return viewCustomerList(view)
      case 'customerDetail': return viewCustomerDetail(view)
      case 'utilityCustomers': return viewUtilityCustomers(view)
      case 'utilityMonths': return viewUtilityMonths(view)
      case 'debtList': return viewDebtList(view)
      case 'debtDetail': return viewDebtDetail(view)
      case 'rentList': return viewRentList(view)
      case 'rentDetail': return viewRentDetail(view)
      case 'propertyList': return viewPropertyList(view)
      case 'propertyDetail': return viewPropertyDetail(view)
      case 'areaManage': return viewAreaManage()
      case 'about': return viewAbout()
      default: return viewHome()
    }
  }

  function render() {
    const p = renderView()
    const showBack = stack.length > 1
    const tabbar = `
      <nav class="tabbar" aria-label="底部导航">
        ${[
          { key: 'home', label: '首页', icon: 'home', go: { type: 'home' } },
          { key: 'customer', label: '客户', icon: 'users', go: { type: 'areaList', module: 'customer' } },
          { key: 'debt', label: '欠账', icon: 'debt', go: { type: 'areaList', module: 'debt' } },
          { key: 'rent', label: '地租', icon: 'rent', go: { type: 'areaList', module: 'rent' } },
        ].map((t) => `<button class="tabbar-item ${p.tabActive === t.key ? 'active' : ''}" ${I(t.go)}>${ic(t.icon, 22)}<span>${t.label}</span></button>`).join('')}
      </nav>`
    document.getElementById('app').innerHTML = `
      <div class="app-shell">
        <header class="app-header"><div class="header-row">
          ${showBack ? `<button class="icon-btn back-btn" data-back="1" aria-label="返回">${ic('left', 24)}<span>返回</span></button>` : ''}
          <div class="header-titles"><h1>${esc(p.title || '')}</h1>${p.subtitle ? `<p>${esc(p.subtitle)}</p>` : ''}</div>
          ${(p.actions || (p.action ? [p.action] : [])).map((a) => `<button class="header-action" ${A(a.fn)}>${esc(a.label)}</button>`).join('')}
        </div></header>
        <main>${p.body}</main>
        ${tabbar}
      </div>
      ${sheetHTML()}
      ${confirmBox ? `<div class="modal-backdrop"><div class="confirm-modal" role="alertdialog" aria-modal="true">
        <span class="confirm-icon">${ic(confirmBox.icon || 'trash', 26)}</span>
        <h3>${esc(confirmBox.title || `确认删除「${confirmBox.name}」？`)}</h3>
        <p>${esc(confirmBox.tip || '删除后无法恢复，请谨慎操作。')}</p>
        <div class="confirm-actions">
          <button class="ghost-btn" data-cancel="1">取消</button>
          <button class="${confirmBox.danger === false ? 'primary-btn' : 'danger-solid-btn'}" data-confirm="1">${esc(confirmBox.okText || '确认删除')}</button>
        </div>
      </div></div>` : ''}
      <div id="toastSlot">${toastMsg ? `<div class="toast">${esc(toastMsg)}</div>` : ''}</div>`
    bindNav()
  }

  function rerenderFocus() {
    const ae = document.activeElement
    const id = ae?.id, pos = ae?.selectionStart
    render()
    if (id) { const el = document.getElementById(id); if (el) { el.focus(); try { el.setSelectionRange(pos, pos) } catch {} } }
  }

  function bindNav() {
    document.querySelectorAll('[data-i]').forEach((el) => el.addEventListener('click', () => nav(NAV[+el.dataset.i])))
    // 行内快捷按钮（记还款/记收款）嵌在可点击的整行里：必须拦住冒泡，
    // 否则点按钮会同时触发整行的跳转，用户看到的是「点了按钮却进了详情页」
    document.querySelectorAll('[data-a]').forEach((el) => el.addEventListener('click', (e) => {
      if (el.parentElement?.closest('[data-i]')) e.stopPropagation()
      ACT[+el.dataset.a]()
    }))
    const b = document.querySelector('[data-back]')
    if (b) b.addEventListener('click', back)
    const cancel = document.querySelector('[data-cancel]')
    if (cancel) cancel.addEventListener('click', () => { confirmBox = null; render() })
    const ok = document.querySelector('[data-confirm]')
    if (ok) ok.addEventListener('click', () => { const fn = confirmBox.fn; confirmBox = null; fn() })
    const bd = document.querySelector('[data-bd]')
    if (bd) bd.addEventListener('mousedown', (e) => { if (e.target === bd) { sheet = null; render() } })
    const search = document.getElementById('searchInput')
    if (search) search.addEventListener('input', (e) => { query = e.target.value; rerenderFocus() })
    // 恢复数据：选择之前导出的 .txt 备份文件，读进文本框
    const restoreFile = document.getElementById('restoreFile')
    if (restoreFile) restoreFile.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0]
      if (!f) return
      if (f.size > 5 * 1024 * 1024) { toast('文件太大了，不像备份文本'); e.target.value = ''; return }
      const reader = new FileReader()
      reader.onload = () => {
        const ta = document.getElementById('restoreCode')
        if (ta) ta.value = String(reader.result || '').replace(/^\uFEFF/, '').trim()
        toast('已读取文件，请核对内容后点「下一步」')
      }
      reader.onerror = () => toast('文件读取失败，请重试')
      reader.readAsText(f, 'utf-8')
      e.target.value = ''
    })
    // 总表 / 水机公摊表单：实时预览每户损耗、水机费与额外费用
    if (document.getElementById('afPreview')) {
      const preview = () => {
        const f = {
          module: sheet?.module, areaId: sheet?.areaId,
          mainUse: v('f_mainuse') !== '' ? N(v('f_mainuse')) : undefined,
          mainPrev: N(v('f_mainprev')), mainReading: N(v('f_mainread')),
          price: N(v('f_price')), households: N(v('f_house')),
          machines: [...document.querySelectorAll('.machine-row')].map((row, j) => ({
            name: v('mf_name_' + j), reading: N(v('mf_read_' + j)), price: N(v('mf_price_' + j)),
          })),
        }
        const c = areaFeeCalc({ ...f, areaId: sheet?.areaId, month: v('f_month') || sheet?.month })
        document.getElementById('afPreview').innerHTML = `<div class="cb-head"><span>实时计算</span></div><div class="cb-rows">
          <div class="cb-row"><span>总表用量</span><b>${fmt(c.mainUse)} 度 · ¥${fmt(c.mainCost)}</b></div>
          <div class="cb-row"><span>各户分表合计</span><b>${fmt(c.subUse)} 度 · ¥${fmt(c.subCost)}</b></div>
          <div class="cb-row loss"><span>损耗 ÷ 户数</span><b>每户 ¥${fmt(c.lossFee)}</b></div>
          <div class="cb-row"><span>水机费 ÷ 户数</span><b>每户 ¥${fmt(c.machineFee)}</b></div>
          <div class="cb-row extra"><span>每户额外费用</span><b>¥${fmt(c.extra)}</b></div>
        </div>`
      }
      ;['f_mainuse', 'f_mainprev', 'f_mainread', 'f_price', 'f_house', 'mf_read_0', 'mf_price_0'].forEach((id) => document.getElementById(id)?.addEventListener('input', preview))
      preview()
    }
    // 水电费表单：实时预览用量与总计
    if (document.getElementById('uTotalPreview')) {
      const preview = () => {
        const sample = { prev: N(v('f_prev')), reading: N(v('f_reading')), price: N(v('f_price')), extra: N(v('f_extra')) }
        const t = document.getElementById('uTotalPreview'); if (t) t.textContent = `¥${fmt(utilityTotal(sample))}`
        const u = document.getElementById('uUsePreview'); if (u) u.textContent = fmt(useAmount(sample))
      }
      ;['f_prev', 'f_reading', 'f_price', 'f_extra'].forEach((id) => document.getElementById(id)?.addEventListener('input', preview))
      document.getElementById('f_month')?.addEventListener('change', () => {
        const nf = areaFeeOf(sheet?.areaId, sheet?.module, v('f_month'))
        const e = document.getElementById('f_extra'); if (e && nf) { e.value = areaFeeCalc(nf).extra; preview() }
      })
    }
  }

  render()

  // 给安卓外壳用的返回键钩子：有弹窗先关弹窗，有多层页面先退一层，
  // 都没有就返回 false，让外壳把 App 关掉（跟普通安卓 App 的返回键一致）
  window.__tnBack = () => {
    if (confirmBox) { confirmBox = null; render(); return true }
    if (sheet) { sheet = null; render(); return true }
    if (stack.length > 1) { back(); return true }
    return false
  }

  // 注册 Service Worker：装好后断网也能打开，桌面图标点开即用
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {})
    })
  }
})()
