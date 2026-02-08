// 随机事件工具
const EVENTS = [
  {
    id: 'stare',
    name: '发呆',
    animation: 'stare',
    copy: '恐龙也不知道自己在干嘛',
    sound: 'stare.mp3'
  },
  {
    id: 'explode',
    name: '键盘炸飞',
    animation: 'explode',
    copy: '键盘: 没想到吧',
    sound: 'explode.mp3'
  },
  {
    id: 'fall',
    name: 'PPT掉落',
    animation: 'fall',
    copy: 'PPT 自己跳楼了',
    sound: 'fall.mp3'
  },
  {
    id: 'behave',
    name: '装乖',
    animation: 'behave',
    copy: '乖得像个PPT',
    sound: 'behave.mp3'
  },
  {
    id: 'hide',
    name: '钻桌底',
    animation: 'hide',
    copy: '恐龙遁了',
    sound: 'hide.mp3'
  }
]

// 获取随机事件（避免连续重复）
let lastEventId = null

function getRandomEvent(options = {}) {
  const { allowRepeat = false } = options
  
  let availableEvents = EVENTS
  if (!allowRepeat && lastEventId) {
    availableEvents = EVENTS.filter(e => e.id !== lastEventId)
  }
  
  const randomIndex = Math.floor(Math.random() * availableEvents.length)
  const event = availableEvents[randomIndex]
  lastEventId = event.id
  
  console.log('[Random] 随机事件触发', { 
    traceId: `event-${Date.now()}`,
    eventId: event.id,
    eventName: event.name
  })
  
  return event
}

// 获取所有事件
function getAllEvents() {
  return EVENTS
}

module.exports = {
  getRandomEvent,
  getAllEvents,
  EVENTS
}
