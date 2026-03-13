<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-left">
        <p class="disclaimer">*本门户系与BX合伙人律师事务所合作开发。</p>
        <p class="copyright">
          © 2026 BX版权所有。详情请见 
          <a href="http://www.BX.com/structure" target="_blank">http://www.BX.com/structure</a>。
        </p>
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
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  background-color: #e0e0e0;
  padding: 24px;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 24px;
}

.footer-left {
  flex: 1;
}

.disclaimer {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}

.copyright {
  font-size: 12px;
  color: #666;
}

.copyright a {
  color: #666;
  transition: color 0.3s;
}

.copyright a:hover {
  color: #E65100;
}

.footer-right {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.footer-link {
  font-size: 12px;
  color: #666;
  transition: color 0.3s;
}

.footer-link:hover {
  color: #E65100;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .footer-right {
    justify-content: center;
  }
}
</style>
