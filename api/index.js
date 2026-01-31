const express = require('express');
const cors = require('cors');
const WxRenderer = require('./src/renderers/wx-renderer');
const defaultTheme = require('./src/themes/default');
const lupengTheme = require('./src/themes/lupeng');

const app = express();
const port = 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 主题映射
const styleThemes = {
  default: defaultTheme,
  lupeng: lupengTheme
};

// 默认配置
const defaultOptions = {
  theme: 'default',
  fonts: "Optima-Regular, Optima, PingFangSC-light, PingFangTC-light, 'PingFang SC', Cambria, Cochin, Georgia, Times, 'Times New Roman', serif",
  size: '16px'
};

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'WeChat Format API is running' });
});

// 转换Markdown到微信公众号格式
app.post('/convert', (req, res) => {
  try {
    const { markdown, options = {} } = req.body;
    
    if (!markdown) {
      return res.status(400).json({ error: 'Markdown content is required' });
    }
    
    // 合并选项
    const mergedOptions = {
      ...defaultOptions,
      ...options
    };
    
    // 验证主题
    if (!styleThemes[mergedOptions.theme]) {
      return res.status(400).json({ error: 'Invalid theme' });
    }
    
    // 创建渲染器
    const wxRenderer = new WxRenderer({
      theme: styleThemes[mergedOptions.theme],
      fonts: mergedOptions.fonts,
      size: mergedOptions.size
    });
    
    // 渲染内容
    const html = wxRenderer.render(markdown);
    
    res.json({
      success: true,
      html,
      options: mergedOptions
    });
  } catch (error) {
    console.error('Error during conversion:', error);
    res.status(500).json({ error: 'Internal server error', message: error.message });
  }
});

// 获取可用主题
app.get('/themes', (req, res) => {
  res.json({
    success: true,
    themes: Object.keys(styleThemes).map(key => ({
      name: key,
      label: key.charAt(0).toUpperCase() + key.slice(1)
    }))
  });
});

// 启动服务器
app.listen(port, () => {
  console.log('WeChat Format API listening at http://localhost:' + port);
  console.log('Available endpoints:');
  console.log('  GET  /health      - Health check');
  console.log('  GET  /themes      - Get available themes');
  console.log('  POST /convert     - Convert Markdown to WeChat format');
  console.log('');
  console.log('Example usage:');
  console.log('  Use POST /convert with JSON body containing markdown field');
  console.log('  Example: {"markdown": "# Hello World"}');
});