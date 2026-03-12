# 视频在线播放配置指南

## 当前配置状态

`index-standalone.html` 已配置好在线视频地址，视频将从以下地址加载：

1. **主地址**：Gitee 仓库
   ```
   https://gitee.com/mayyuttt_2289/trae-test-0312/raw/master/word-learning-web/reward.mp4
   ```

2. **备用地址**：GitHub 仓库（需同步推送）
   ```
   https://raw.githubusercontent.com/mayyuttt_2289/trae-test-0312/master/word-learning-web/reward.mp4
   ```

---

## 使用步骤

### 第一步：推送代码到 Gitee

在终端执行以下命令：

```bash
# 进入项目目录
cd /home/yuanxb/yxb/trace

# 添加所有更改
git add .

# 提交更改
git commit -m "添加在线视频支持"

# 推送到 Gitee
git push origin master
```

### 第二步：分享文件

推送完成后，将 `index-standalone.html` 文件发送给其他人即可。

---

## 视频加载机制

```
用户打开文件 → 尝试加载 Gitee 视频 → 成功则播放
                           ↓ 失败
                  尝试加载 GitHub 视频 → 成功则播放
                           ↓ 失败
                  显示错误提示
```

---

## 如何修改视频地址

如果需要使用其他视频托管服务，修改 `index-standalone.html` 中的配置：

```javascript
const CONFIG = {
    VIDEO_URLS: [
        '你的视频地址1',
        '你的视频地址2'  // 备用地址
    ]
};
```

---

## 免费视频托管方案

### 方案一：Gitee 仓库（当前使用）

**优点**：免费、国内访问快
**限制**：单文件 100MB 以内

### 方案二：GitHub 仓库

**优点**：免费、稳定
**限制**：单文件 100MB 以内，国内访问可能较慢

### 方案三：阿里云 OSS / 腾讯云 COS

**优点**：速度快、稳定
**限制**：需要付费（但很便宜）

### 方案四：七牛云 / 又拍云

**优点**：有免费额度
**限制**：需要实名认证

---

## 常见问题

### Q: 视频加载很慢怎么办？

A: 可以考虑：
1. 压缩视频文件
2. 使用 CDN 加速
3. 使用国内云存储服务

### Q: 视频无法播放？

A: 检查：
1. 视频文件是否已推送到仓库
2. 视频地址是否正确
3. 网络连接是否正常

### Q: 如何替换视频？

A: 
1. 替换 `reward.mp4` 文件
2. 重新推送到仓库
3. 无需修改 HTML 文件
