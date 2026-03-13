<template>
  <section class="hero-banner">
    <div class="hero-content">
      <div class="hero-text">
        <h1 class="hero-title">欢迎使用数字业务门户</h1>
        <p class="hero-subtitle">您个性化的税务、法律与公司事务一体化解决方案</p>
      </div>
      
      <div class="hero-icons">
        <div class="icon-grid">
          <div 
            v-for="(icon, index) in icons" 
            :key="index"
            class="icon-item"
            :class="{ 'dark-bg': index % 2 === 1 }"
          >
            <i :class="icon"></i>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroBanner',
  data() {
    return {
      icons: [
        'el-icon-lightbulb',
        'el-icon-monitor',
        'el-icon-chat-dot-round',
        'el-icon-setting',
        'el-icon-user',
        'el-icon-data-analysis',
        'el-icon-document',
        'el-icon-connection',
        'el-icon-s-platform',
        'el-icon-s-management',
        'el-icon-s-data',
        'el-icon-s-finance',
        'el-icon-s-claim',
        'el-icon-s-order',
        'el-icon-s-grid',
        'el-icon-s-marketing',
        'el-icon-s-opportunity',
        'el-icon-s-custom'
      ]
    }
  }
}
</script>

<style scoped>
.hero-banner {
  background-color: #E65100;
  padding: 80px 24px 48px;
  margin-top: 64px;
}

.hero-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.hero-text {
  flex: 1;
}

.hero-title {
  font-size: 36px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 16px;
}

.hero-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
}

.hero-icons {
  flex: 0 0 auto;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}

.icon-item {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #E65100;
  border-radius: 4px;
}

.icon-item.dark-bg {
  background-color: #424242;
}

.icon-item i {
  font-size: 24px;
  color: #fff;
}

@media (max-width: 1024px) {
  .icon-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
  }
  
  .hero-title {
    font-size: 28px;
  }
  
  .hero-subtitle {
    font-size: 16px;
  }
  
  .icon-grid {
    grid-template-columns: repeat(6, 1fr);
  }
  
  .icon-item {
    width: 40px;
    height: 40px;
  }
  
  .icon-item i {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .icon-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
