// components/dinosaur/dinosaur.js
Component({
  properties: {
    // 当前动画状态: stare/explode/fall/behave/hide
    action: {
      type: String,
      value: 'stare',
      observer: '_onActionChange'
    },
    // 尺寸: small/medium/large
    size: {
      type: String,
      value: 'medium'
    }
  },

  data: {
    isAnimating: false,
    animationClass: ''
  },

  lifetimes: {
    attached() {
      console.log('[Dinosaur] 组件创建', { 
        traceId: 'dinosaur-attached',
        action: this.data.action 
      })
    }
  },

  methods: {
    // 监听动作变化
    _onActionChange(newAction, oldAction) {
      console.log('[Dinosaur] 动作变化', {
        traceId: 'dinosaur-action-change',
        from: oldAction,
        to: newAction
      })
      this._triggerAnimation(newAction)
    },

    // 触发动画
    _triggerAnimation(action) {
      if (this.data.isAnimating) {
        console.log('[Dinosaur] 动画进行中，忽略重复触发', {
          traceId: 'dinosaur-animation-ignored'
        })
        return
      }

      this.setData({
        isAnimating: true,
        animationClass: `dino-${action}`
      })

      // 计算动画持续时间
      const durationMap = {
        'stare': 2000,
        'explode': 1000,
        'fall': 1500,
        'behave': 1000,
        'hide': 1000
      }
      const duration = durationMap[action] || 1000

      console.log('[Dinosaur] 开始动画', {
        traceId: 'dinosaur-animation-start',
        action,
        duration
      })

      // 动画结束后恢复
      setTimeout(() => {
        this.setData({
          isAnimating: false,
          animationClass: ''
        })
        
        // 通知父组件动画结束
        this.triggerEvent('animationend', { action })
        
        console.log('[Dinosaur] 动画结束', {
          traceId: 'dinosaur-animation-end',
          action
        })
      }, duration)
    },

    // 处理点击
    handleTap() {
      if (this.data.isAnimating) {
        console.log('[Dinosaur] 点击被忽略（动画进行中）', {
          traceId: 'dinosaur-tap-ignored'
        })
        return
      }
      
      console.log('[Dinosaur] 点击恐龙', {
        traceId: 'dinosaur-tap',
        currentAction: this.data.action
      })
      
      this.triggerEvent('tap')
    }
  }
})
