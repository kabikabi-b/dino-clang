// pages/index/index.js
const { getRandomEvent, getAllEvents } = require('../../utils/random')

Page({
  data: {
    // 恐龙当前动作
    dinosaurAction: 'stare',
    // 按钮是否禁用
    buttonDisabled: false,
    // 当前事件文案
    currentCopy: '点一下恐龙，哐啷一下',
    // 所有事件（用于调试）
    allEvents: getAllEvents()
  },

  onLoad() {
    console.log('[Index] 页面加载', { traceId: 'index-load' })
    
    // 启动发呆动画循环
    this._startStareLoop()
  },

  onShow() {
    console.log('[Index] 页面显示', { traceId: 'index-show' })
  },

  onShareAppMessage() {
    const { currentCopy } = this.data
    return {
      title: `恐龙哐啷 - ${currentCopy}`,
      path: '/pages/index/index',
      imageUrl: '/assets/images/share-card.png'
    }
  },

  // 开始发呆动画循环
  _startStareLoop() {
    console.log('[Index] 启动发呆循环', { traceId: 'index-stare-loop' })
  },

  // 处理恐龙点击
  _handleDinosaurTap() {
    if (this.data.buttonDisabled) {
      console.log('[Index] 点击被忽略（动画进行中）', {
        traceId: 'index-tap-ignored'
      })
      return
    }

    this._triggerRandomEvent()
  },

  // 触发随机事件
  _triggerRandomEvent(allowRepeat = false) {
    // 禁用按钮防止重复触发
    this.setData({ buttonDisabled: true })

    // 获取随机事件
    const event = getRandomEvent({ allowRepeat })

    console.log('[Index] 触发随机事件', {
      traceId: `index-event-${Date.now()}`,
      eventId: event.id,
      eventName: event.name,
      animation: event.animation,
      copy: event.copy
    })

    // 更新恐龙动作和文案
    this.setData({
      dinosaurAction: event.animation,
      currentCopy: event.copy
    })

    // 播放音效（如果有）
    this._playSound(event.sound)

    // 恢复初始状态
    const durationMap = {
      'stare': 2000,
      'explode': 1000,
      'fall': 1500,
      'behave': 1000,
      'hide': 1000
    }
    const duration = durationMap[event.animation] || 1500

    setTimeout(() => {
      console.log('[Index] 恢复发呆状态', { traceId: 'index-restore-stare' })
      this.setData({
        dinosaurAction: 'stare',
        buttonDisabled: false
      })
    }, duration)
  },

  // 播放音效
  _playSound(soundFile) {
    if (!soundFile) {
      console.log('[Index] 无音效文件', { traceId: 'index-no-sound' })
      return
    }

    console.log('[Index] 播放音效', {
      traceId: 'index-play-sound',
      sound: soundFile
    })

    // 微信小程序音频播放
    const audio = wx.createInnerAudioContext()
    audio.src = `/assets/sounds/${soundFile}`
    audio.play()
    
    audio.onEnded(() => {
      console.log('[Index] 音效播放完毕', { traceId: 'index-sound-ended' })
      audio.destroy()
    })
    
    audio.onError((err) => {
      console.log('[Index] 音效播放失败', {
        traceId: 'index-sound-error',
        error: err
      })
      audio.destroy()
    })
  },

  // 处理再来一次按钮点击
  _handleRetryTap() {
    console.log('[Index] 再来一次按钮点击', { traceId: 'index-retry-tap' })
    this._triggerRandomEvent()
  },

  // 恐龙动画结束回调
  _onDinosaurAnimationEnd(e) {
    console.log('[Index] 恐龙动画结束', {
      traceId: 'index-animation-end',
      action: e.detail.action
    })
  }
})
