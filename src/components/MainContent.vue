<template>
  <section class="main-content-area">
    <div class="content-wrapper">
      <div class="left-column">
        <div class="intro-section">
          <p class="intro-text">
            一个面向BX现有客户的在线服务平台，可随时随地与BX项目团队沟通并下达指令、访问企业记录等。通过该平台，您可在线与我们的项目团队协作，高效完成各项工作。
          </p>
        </div>
        
        <div class="service-section">
          <h2 class="section-title">我的服务</h2>
          <div class="divider"></div>
          <div class="service-cards">
            <div class="service-card" v-for="service in myServices" :key="service.name">
              <div class="card-icon">
                <i :class="service.icon"></i>
              </div>
              <span class="card-text">{{ service.name }}</span>
            </div>
          </div>
        </div>
        
        <div class="service-section">
          <h2 class="section-title">其他服务</h2>
          <div class="divider"></div>
          <div class="service-cards">
            <div class="service-card" v-for="service in otherServices" :key="service.name">
              <div class="card-icon">
                <i :class="service.icon"></i>
              </div>
              <span class="card-text">{{ service.name }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="right-column">
        <div class="info-card">
          <div class="info-header">
            <i class="el-icon-reading info-icon"></i>
            <h3 class="info-title">学习</h3>
          </div>
          <p class="info-text">
            本平台提供涵盖各类在线课程的税务、法律及其他商业知识模块。此学习模块帮助个人与企业紧跟关键法规变化，在快速变化的商业环境中保持领先。通过执业税务师、律师和会计师制作的 CPD 认证视频与研讨会，选择主题在线观看并获取额外资源。
          </p>
        </div>
        
        <div class="info-card">
          <div class="info-header">
            <i class="el-icon-folder-opened info-icon"></i>
            <h3 class="info-title">商业信息</h3>
          </div>
          <p class="info-text">
            东盟已成为全球前五大经济体之一，世界各地公司正寻求拓展其在东盟的业务运营。在开始于东盟开展业务前做好准备。下载我们的东盟报告以获取更多信息。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'MainContent',
  data() {
    return {
      myServices: [
        { name: '企业服务', icon: 'el-icon-service' },
        { name: '香港利得税', icon: 'el-icon-s-finance' }
      ],
      otherServices: [
        { name: '薪酬服务', icon: 'el-icon-s-data' },
        { name: '人力资源服务', icon: 'el-icon-s-custom' },
        { name: '会计服务', icon: 'el-icon-s-marketing' },
        { name: '资产管理服务', icon: 'el-icon-document' }
      ]
    }
  }
}
</script>

<style scoped>
.main-content-area {
  flex: 1;
  background-color: #F5F5F5;
  padding: 40px 24px;
}

.content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 32px;
}

.left-column {
  flex: 7;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.right-column {
  flex: 3;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.intro-section {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.intro-text {
  font-size: 15px;
  line-height: 1.8;
  color: #333;
}

.service-section {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.divider {
  height: 2px;
  background: #E65100;
  margin-bottom: 20px;
  width: 60px;
}

.service-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.service-card {
  flex: 1 1 calc(50% - 8px);
  min-width: 200px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #F5F5F5;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.service-card:hover {
  background: #E65100;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(230, 81, 0, 0.3);
}

.service-card:hover .card-icon,
.service-card:hover .card-text {
  color: #fff;
}

.card-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 8px;
  color: #E65100;
}

.card-icon i {
  font-size: 24px;
}

.card-text {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.info-card {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.info-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.info-icon {
  font-size: 28px;
  color: #E65100;
}

.info-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.info-text {
  font-size: 14px;
  line-height: 1.8;
  color: #666;
}

@media (max-width: 1024px) {
  .content-wrapper {
    flex-direction: column;
  }
  
  .left-column,
  .right-column {
    flex: none;
  }
}

@media (max-width: 600px) {
  .service-card {
    flex: 1 1 100%;
  }
}
</style>
