const { createApp } = Vue;
const { 
  Bell, 
  Globe, 
  Headset, 
  Money, 
  Timer, 
  UserFilled, 
  Monitor, 
  Document, 
  Collection, 
  FolderOpened,
  Lightbulb,
  ChatDotRound,
  Setting,
  User,
  TrendCharts
} = ElementPlusIconsVue;

const app = createApp({
  template: `
    <div class="portal-container">
      <header-nav />
      <hero-banner />
      <main-content />
      <portal-footer />
    </div>
  `
});

app.component('header-nav', {
  components: {
    Bell,
    Globe
  },
  template: `
    <header class="header-nav">
      <div class="header-container">
        <div class="brand-logo">BX数字业务门户网站</div>
        <nav class="nav-menu">
          <a href="#" class="nav-link active">首页</a>
          <a href="#" class="nav-link">我的服务</a>
        </nav>
        <div class="nav-actions">
          <el-badge :value="13" class="action-item">
            <el-button circle class="icon-btn">
              <el-icon><Bell /></el-icon>
            </el-button>
          </el-badge>
          <el-button circle class="icon-btn action-item">
            <el-icon><Globe /></el-icon>
          </el-button>
          <div class="avatar action-item">
            <span class="avatar-text">白</span>
          </div>
        </div>
      </div>
    </header>
  `
});

app.component('hero-banner', {
  components: {
    Lightbulb,
    Monitor,
    ChatDotRound,
    Setting,
    User
  },
  template: `
    <section class="hero-banner">
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">欢迎使用数字业务门户</h1>
          <p class="hero-subtitle">您个性化的税务、法律与公司事务一体化解决方案</p>
        </div>
        <div class="hero-pattern">
          <div class="icon-grid">
            <div v-for="(icon, index) in icons" :key="index" 
                 class="icon-cell" :class="{ 'dark': icon.dark }">
              <el-icon class="pattern-icon">
                <component :is="icon.component" />
              </el-icon>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  data() {
    return {
      icons: [
        { component: 'Lightbulb', dark: false },
        { component: 'Monitor', dark: true },
        { component: 'ChatDotRound', dark: false },
        { component: 'Setting', dark: true },
        { component: 'User', dark: false },
        { component: 'Lightbulb', dark: true },
        { component: 'Monitor', dark: false },
        { component: 'ChatDotRound', dark: true },
        { component: 'Setting', dark: false },
        { component: 'User', dark: true },
        { component: 'Lightbulb', dark: false },
        { component: 'Monitor', dark: true },
        { component: 'ChatDotRound', dark: false },
        { component: 'Setting', dark: true },
        { component: 'User', dark: false },
        { component: 'Lightbulb', dark: true },
        { component: 'Monitor', dark: false },
        { component: 'ChatDotRound', dark: true }
      ]
    };
  }
});

app.component('main-content', {
  components: {
    Headset,
    Money,
    Timer,
    UserFilled,
    TrendCharts,
    Document,
    Collection,
    FolderOpened
  },
  template: `
    <main class="main-content">
      <div class="content-container">
        <div class="left-column">
          <section class="platform-intro">
            <p class="intro-text">
              一个面向BX现有客户的在线服务平台，可随时随地与BX项目团队沟通并下达指令、访问企业记录等。通过该平台，您可在线与我们的项目团队协作，高效完成各项工作。
            </p>
          </section>
          
          <section class="my-services">
            <h2 class="section-title">我的服务</h2>
            <div class="divider"></div>
            <div class="service-cards">
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><Headset /></el-icon>
                  </div>
                  <span class="card-text">企业服务</span>
                </div>
              </el-card>
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><Money /></el-icon>
                  </div>
                  <span class="card-text">香港利得税</span>
                </div>
              </el-card>
            </div>
          </section>
          
          <section class="other-services">
            <h2 class="section-title">其他服务</h2>
            <div class="divider"></div>
            <div class="service-cards">
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><Timer /></el-icon>
                  </div>
                  <span class="card-text">薪酬服务</span>
                </div>
              </el-card>
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><UserFilled /></el-icon>
                  </div>
                  <span class="card-text">人力资源服务</span>
                </div>
              </el-card>
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><TrendCharts /></el-icon>
                  </div>
                  <span class="card-text">会计服务</span>
                </div>
              </el-card>
              <el-card class="service-card" shadow="hover">
                <div class="card-content">
                  <div class="card-icon">
                    <el-icon size="32"><Document /></el-icon>
                  </div>
                  <span class="card-text">资产管理服务</span>
                </div>
              </el-card>
            </div>
          </section>
        </div>
        
        <div class="right-column">
          <section class="learning-section">
            <div class="section-header">
              <el-icon size="28" class="section-icon"><Collection /></el-icon>
              <h2 class="section-title">学习</h2>
            </div>
            <p class="section-desc">
              本平台提供涵盖各类在线课程的税务、法律及其他商业知识模块。此学习模块帮助个人与企业紧跟关键法规变化，在快速变化的商业环境中保持领先。通过执业税务师、律师和会计师制作的 CPD 认证视频与研讨会，选择主题在线观看并获取额外资源。
            </p>
          </section>
          
          <section class="business-info-section">
            <div class="section-header">
              <el-icon size="28" class="section-icon"><FolderOpened /></el-icon>
              <h2 class="section-title">商业信息</h2>
            </div>
            <p class="section-desc">
              东盟已成为全球前五大经济体之一，世界各地公司正寻求拓展其在东盟的业务运营。在开始于东盟开展业务前做好准备。下载我们的东盟报告以获取更多信息。
            </p>
          </section>
        </div>
      </div>
    </main>
  `
});

app.component('portal-footer', {
  template: `
    <footer class="portal-footer">
      <div class="footer-container">
        <div class="footer-left">
          <p class="footer-disclaimer">*本门户系与BX合伙人律师事务所合作开发。</p>
          <p class="footer-copyright">© 2026 BX版权所有。详情请见 http://www.BX.com/structure。</p>
        </div>
        <div class="footer-right">
          <a href="#" class="footer-link">联系我们</a>
          <a href="#" class="footer-link">免责声明</a>
          <a href="#" class="footer-link">使用条款</a>
          <a href="#" class="footer-link">隐私声明</a>
          <a href="#" class="footer-link">开源软件</a>
          <a href="#" class="footer-link">Cookie 政策</a>
        </div>
      </div>
    </footer>
  `
});

app.use(ElementPlus);
app.mount('#app');
