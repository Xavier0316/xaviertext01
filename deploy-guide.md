# SCL-90心理测试网页部署和分享指南

## 🚀 部署方法

### 方法一：GitHub Pages（推荐）

1. **创建GitHub仓库**
   ```bash
   # 在GitHub上创建新仓库
   # 仓库名：scl90-psychological-test
   ```

2. **上传文件**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SCL-90心理测试系统"
   git branch -M main
   git remote add origin https://github.com/你的用户名/scl90-psychological-test.git
   git push -u origin main
   ```

3. **启用GitHub Pages**
   - 进入仓库设置 → Pages
   - Source选择：Deploy from a branch
   - Branch选择：main
   - 保存后等待几分钟即可访问

4. **访问地址**
   ```
   https://你的用户名.github.io/scl90-psychological-test/
   ```

### 方法二：Netlify（免费托管）

1. **注册Netlify账号**
   - 访问 https://netlify.com
   - 使用GitHub账号登录

2. **部署项目**
   - 点击"New site from Git"
   - 选择GitHub仓库
   - 选择分支（main）
   - 点击"Deploy site"

3. **自定义域名（可选）**
   - 在站点设置中可以添加自定义域名
   - 例如：scl90-test.yourdomain.com

### 方法三：Vercel（免费托管）

1. **注册Vercel账号**
   - 访问 https://vercel.com
   - 使用GitHub账号登录

2. **导入项目**
   - 点击"New Project"
   - 选择GitHub仓库
   - 点击"Deploy"

### 方法四：本地服务器

1. **使用Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

2. **使用Node.js**
   ```bash
   # 安装http-server
   npm install -g http-server
   
   # 启动服务器
   http-server -p 8000
   ```

3. **访问地址**
   ```
   http://localhost:8000
   ```

## 📱 分享方式

### 1. 直接分享链接
```
https://你的域名.com/
```

### 2. 生成二维码
- 使用在线二维码生成器
- 输入网页地址
- 下载二维码图片分享

### 3. 嵌入到其他网站
```html
<iframe src="https://你的域名.com/" 
        width="100%" 
        height="600px" 
        frameborder="0">
</iframe>
```

### 4. 创建桌面快捷方式
- 在浏览器中打开网页
- 右键选择"创建快捷方式"
- 发送给其他人

## 🔧 自定义配置

### 修改网站标题和描述
编辑 `index.html` 中的meta标签：
```html
<title>SCL-90心理测试量表</title>
<meta name="description" content="专业的SCL-90心理健康自评系统">
```

### 添加网站图标
1. 准备favicon.ico文件
2. 放在项目根目录
3. 在HTML中添加：
```html
<link rel="icon" href="favicon.ico" type="image/x-icon">
```

### 自定义样式
修改 `styles/main.css` 中的颜色和样式：
```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #6366f1;
    --background-color: #667eea;
}
```

## 📊 使用统计

### 添加Google Analytics
1. 注册Google Analytics账号
2. 获取跟踪代码
3. 在HTML的head部分添加：
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 隐私和安全

### 数据保护
- 所有数据仅保存在用户本地
- 不收集任何个人信息
- 不向服务器发送数据

### HTTPS部署
- 使用HTTPS协议确保安全
- 大多数托管平台自动提供SSL证书

## 📞 技术支持

### 常见问题
1. **页面无法加载**
   - 检查文件路径是否正确
   - 确认所有文件都已上传

2. **样式显示异常**
   - 清除浏览器缓存
   - 检查CSS文件是否正确加载

3. **功能无法使用**
   - 检查JavaScript控制台错误
   - 确认浏览器支持ES6+

### 联系方式
- 提交GitHub Issue
- 发送邮件至维护者

## 🎯 推广建议

### 社交媒体分享
- 在微信、微博等平台分享链接
- 制作宣传图片和视频
- 使用相关话题标签

### 专业机构合作
- 联系心理咨询机构
- 与学校心理健康部门合作
- 参与心理健康宣传活动

### SEO优化
- 添加相关关键词
- 优化页面加载速度
- 提供有价值的内容

---

**注意**：部署前请确保遵守相关法律法规，特别是关于心理健康服务的相关规定。 