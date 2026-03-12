# 单词学习应用 - 部署指南

## 项目结构

```
word-learning-web/
├── index.html          # 主页面
├── style.css           # 样式文件
├── app.js              # 业务逻辑
├── reward.mp4          # 奖励视频（约2.5MB）
├── video-poster.svg    # 视频封面图
├── error.svg           # 错误提示图片
├── error.png           # 错误提示图片备用
├── nginx.conf.example  # Nginx 配置示例
└── DEPLOYMENT.md       # 本部署指南
```

---

## 一、本地测试

### 方法1：Python HTTP 服务器

```bash
cd word-learning-web
python3 -m http.server 8080
```

访问：`http://localhost:8080`

### 方法2：Node.js 服务器

```bash
npx serve .
```

### 方法3：VS Code Live Server

安装 Live Server 扩展，右键 `index.html` 选择 "Open with Live Server"

---

## 二、生产环境部署

### 方案A：Nginx 部署（推荐）

#### 1. 安装 Nginx

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx

# CentOS/RHEL
sudo yum install nginx
```

#### 2. 上传项目文件

```bash
# 创建目录
sudo mkdir -p /var/www/word-learning-web

# 复制项目文件
sudo cp -r ./* /var/www/word-learning-web/

# 设置权限
sudo chown -R www-data:www-data /var/www/word-learning-web
sudo chmod -R 755 /var/www/word-learning-web
```

#### 3. 配置 Nginx

```bash
# 复制配置文件
sudo cp nginx.conf.example /etc/nginx/sites-available/word-learning-web

# 创建软链接
sudo ln -s /etc/nginx/sites-available/word-learning-web /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重载配置
sudo systemctl reload nginx
```

#### 4. 修改配置中的域名

编辑 `/etc/nginx/sites-available/word-learning-web`，将 `your-domain.com` 改为你的实际域名。

---

### 方案B：Apache 部署

#### 1. 创建 .htaccess 文件

```apache
# 启用压缩
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml
</IfModule>

# 设置缓存
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType video/mp4 "access plus 30 days"
    ExpiresByType image/svg+xml "access plus 30 days"
    ExpiresByType text/css "access plus 7 days"
    ExpiresByType application/javascript "access plus 7 days"
</IfModule>

# 设置 MIME 类型
<IfModule mod_mime.c>
    AddType video/mp4 .mp4
    AddType video/webm .webm
    AddType image/svg+xml .svg
</IfModule>
```

#### 2. 上传到 Web 目录

```bash
sudo cp -r ./* /var/www/html/word-learning-web/
```

---

### 方案C：Docker 部署

#### 1. 创建 Dockerfile

```dockerfile
FROM nginx:alpine

COPY . /usr/share/nginx/html
COPY nginx.conf.example /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### 2. 构建并运行

```bash
docker build -t word-learning-web .
docker run -d -p 80:80 word-learning-web
```

---

### 方案D：静态托管平台

#### Vercel

```bash
npx vercel
```

#### Netlify

1. 登录 [Netlify](https://netlify.com)
2. 拖拽项目文件夹到上传区域
3. 自动部署完成

#### GitHub Pages

1. 推送代码到 GitHub 仓库
2. Settings → Pages → Source: main branch
3. 访问 `https://username.github.io/repo-name`

---

## 三、视频资源优化建议

### 问题：视频文件过大（2.5MB）

### 解决方案：

#### 1. 视频压缩

```bash
# 使用 FFmpeg 压缩
ffmpeg -i reward.mp4 -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 128k reward_compressed.mp4
```

#### 2. 转换为 WebM 格式（更小体积）

```bash
ffmpeg -i reward.mp4 -c:v libvpx-vp9 -crf 30 -b:a 128k reward.webm
```

#### 3. 使用 CDN 加速

将视频上传到 CDN（如阿里云 OSS、腾讯云 COS），修改 HTML 中的视频路径：

```html
<source src="https://your-cdn.com/reward.mp4" type="video/mp4">
```

---

## 四、常见问题排查

### 问题1：视频无法播放

**检查项：**
1. 确认服务器返回正确的 MIME 类型 `video/mp4`
2. 检查浏览器控制台是否有 404 错误
3. 确认视频文件权限正确（644）

**解决方案：**
```bash
# 检查 MIME 类型
file reward.mp4

# 设置正确权限
chmod 644 reward.mp4
```

### 问题2：图片无法显示

**检查项：**
1. 确认 SVG 文件路径正确
2. 检查服务器是否支持 SVG MIME 类型

**解决方案：**
在 Nginx 配置中添加：
```nginx
types {
    image/svg+xml svg svgz;
}
```

### 问题3：跨域问题

如果资源部署在不同域名，需要配置 CORS：

```nginx
add_header Access-Control-Allow-Origin *;
```

### 问题4：HTTPS 混合内容

如果网站使用 HTTPS，确保所有资源都使用 HTTPS：

```html
<source src="https://your-domain.com/reward.mp4" type="video/mp4">
```

---

## 五、性能优化清单

- [ ] 启用 Gzip 压缩
- [ ] 设置静态资源缓存
- [ ] 视频添加 poster 封面
- [ ] 使用 preload="metadata" 延迟加载
- [ ] 考虑使用 CDN 加速大文件
- [ ] 压缩视频文件大小

---

## 六、验证部署成功

1. 访问网站首页能正常显示
2. 选择正确答案后视频能播放
3. 选择错误答案后图片能显示
4. 浏览器控制台无错误信息
5. 网络请求状态码均为 200

---

如有问题，请检查浏览器开发者工具（F12）的 Console 和 Network 面板。
