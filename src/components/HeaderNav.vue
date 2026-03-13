<template>
  <header class="header-nav">
    <div class="header-container">
      <div class="brand">
        <span class="brand-text">BX数字业务门户网站</span>
      </div>
      
      <nav class="nav-links">
        <a href="#" class="nav-link active">首页</a>
        <a href="#" class="nav-link">我的服务</a>
      </nav>
      
      <div class="header-actions">
        <el-badge :value="13" class="action-badge">
          <el-button circle size="small" class="action-btn">
            <i class="el-icon-bell"></i>
          </el-button>
        </el-badge>
        
        <el-button circle size="small" class="action-btn">
          <i class="el-icon-s-globe"></i>
        </el-button>
        
        <el-avatar :size="36" class="user-avatar">白</el-avatar>
      </div>
      
      <el-button class="mobile-menu-btn" @click="toggleMobileMenu">
        <i class="el-icon-menu"></i>
      </el-button>
    </div>
    
    <div class="mobile-nav" :class="{ 'mobile-nav-open': mobileMenuOpen }">
      <a href="#" class="mobile-nav-link active">首页</a>
      <a href="#" class="mobile-nav-link">我的服务</a>
      <div class="mobile-actions">
        <el-badge :value="13">
          <el-button circle size="small"><i class="el-icon-bell"></i></el-button>
        </el-badge>
        <el-button circle size="small"><i class="el-icon-s-globe"></i></el-button>
        <el-avatar :size="36" class="user-avatar">白</el-avatar>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeaderNav',
  data() {
    return {
      mobileMenuOpen: false
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    }
  }
}
</script>

<style scoped>
.header-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand-text {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-link {
  font-size: 16px;
  color: #333;
  transition: color 0.3s;
}

.nav-link:hover,
.nav-link.active {
  color: #E65100;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.action-btn {
  border: none;
  background: transparent;
}

.action-btn:hover {
  background: #f5f5f5;
}

.user-avatar {
  background-color: #E65100;
  color: #fff;
  cursor: pointer;
}

.mobile-menu-btn {
  display: none;
  border: none;
}

.mobile-nav {
  display: none;
  padding: 16px 24px;
  background: #fff;
  border-top: 1px solid #eee;
}

.mobile-nav-open {
  display: block;
}

.mobile-nav-link {
  display: block;
  padding: 12px 0;
  font-size: 16px;
  color: #333;
  border-bottom: 1px solid #eee;
}

.mobile-nav-link.active {
  color: #E65100;
}

.mobile-actions {
  display: flex;
  gap: 12px;
  padding-top: 16px;
}

@media (max-width: 768px) {
  .nav-links,
  .header-actions {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
}
</style>
