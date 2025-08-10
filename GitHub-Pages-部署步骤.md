# GitHub Pages 部署步骤详解

## 🚨 解决404错误的完整步骤

### 第一步：检查文件结构
确保您的项目文件夹结构如下：
```
scl90-test/
├── index.html              ← 必须存在且名称正确
├── styles/
│   ├── main.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── data/
│   │   └── scl90-questions.js
│   ├── components/
│   │   ├── test-engine.js
│   │   └── result-analyzer.js
│   └── utils/
│       ├── pdf-generator.js
│       └── storage.js
├── README.md
├── deploy-guide.md
├── 分享指南.md
└── deploy.bat
```

### 第二步：创建GitHub仓库

1. **访问GitHub**
   - 打开 https://github.com
   - 登录您的账号

2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - Repository name: `scl90-test`
   - Description: `SCL-90心理测试系统`
   - 选择 "Public"
   - **不要**勾选 "Add a README file"
   - 点击 "Create repository"

### 第三步：上传文件

#### 方法A：拖拽上传（推荐）
1. 在新建的仓库页面，点击 "uploading an existing file"
2. 将整个项目文件夹拖拽到上传区域
3. 在Commit changes中输入：`Initial commit: SCL-90心理测试系统`
4. 点击 "Commit changes"

#### 方法B：使用Git命令
```bash
# 在项目文件夹中打开命令提示符
git init
git add .
git commit -m "Initial commit: SCL-90心理测试系统"
git branch -M main
git remote add origin https://github.com/你的用户名/scl90-test.git
git push -u origin main
```

### 第四步：启用GitHub Pages

1. **进入仓库设置**
   - 在仓库页面点击 "Settings" 标签

2. **找到Pages设置**
   - 左侧菜单滚动到底部，点击 "Pages"

3. **配置Pages**
   - Source: 选择 "Deploy from a branch"
   - Branch: 选择 "main"
   - Folder: 选择 "/ (root)"
   - 点击 "Save"

4. **等待部署**
   - 通常需要1-5分钟
   - 页面会显示 "Your site is published at https://用户名.github.io/scl90-test/"

### 第五步：验证部署

1. **访问网站**
   - 点击提供的链接
   - 应该能看到SCL-90测试的欢迎页面

2. **如果仍然404错误**
   - 检查文件是否都上传成功
   - 确认`index.html`在根目录
   - 等待几分钟后重试

## 🔍 常见问题排查

### 问题1：文件未上传
**症状**：仓库为空或缺少文件
**解决**：
- 重新上传所有文件
- 确保包含所有子文件夹

### 问题2：index.html不在根目录
**症状**：404错误，提示找不到index.html
**解决**：
- 确保index.html在仓库根目录
- 不要放在子文件夹中

### 问题3：分支名称错误
**症状**：Pages设置中找不到main分支
**解决**：
- 检查仓库默认分支名称
- 可能是master而不是main

### 问题4：缓存问题
**症状**：修改后页面没有更新
**解决**：
- 强制刷新：Ctrl+F5
- 清除浏览器缓存
- 等待GitHub Pages重新构建

## 📱 测试分享功能

部署成功后，测试以下功能：

1. **基本功能**
   - 打开网页
   - 点击"开始测试"
   - 完成几道题目
   - 查看结果页面

2. **分享功能**
   - 在结果页面点击"分享给朋友"
   - 测试复制链接功能
   - 测试生成二维码功能

3. **移动端测试**
   - 用手机访问网站
   - 测试响应式布局
   - 测试触摸操作

## 🎯 成功部署后的分享

### 获取分享链接
```
https://你的用户名.github.io/scl90-test/
```

### 分享方式
1. **直接分享链接**
2. **生成二维码**
3. **社交媒体分享**
4. **嵌入其他网站**

## 📞 如果仍有问题

### 检查清单
- [ ] 所有文件都已上传
- [ ] index.html在根目录
- [ ] GitHub Pages已启用
- [ ] 选择了正确的分支
- [ ] 等待了足够的时间

### 获取帮助
- GitHub Issues
- GitHub Pages文档
- 社区论坛

---

**提示**：如果按照以上步骤操作后仍有问题，请检查GitHub仓库的具体设置和文件结构。 