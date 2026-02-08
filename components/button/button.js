// components/button/button.js
Component({
  properties: {
    text: {
      type: String,
      value: '按钮'
    },
    disabled: {
      type: Boolean,
      value: false
    },
    color: {
      type: String,
      value: '#FF6B6B'
    }
  },

  data: {
    isLoading: false
  },

  methods: {
    handleTap() {
      if (this.data.disabled || this.data.isLoading) {
        console.log('[Button] 点击被忽略（禁用状态）', {
          traceId: 'button-tap-ignored'
        })
        return
      }

      console.log('[Button] 按钮点击', {
        traceId: 'button-tap',
        text: this.data.text
      })

      this.triggerEvent('tap')
    }
  }
})
