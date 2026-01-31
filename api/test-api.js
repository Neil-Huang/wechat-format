// 测试API并保存结果到HTML文件
const fs = require('fs');
const http = require('http');

// 丰富的测试Markdown内容（使用普通字符串并转义）
const markdown = '# 微信公众号排版测试\n\n这是一篇测试文章，用于展示WeChat Format API的排版效果。\n\n## 功能特点\n\n- 支持标题、段落、列表等基本元素\n- 自动处理外部链接，生成脚注\n- 支持代码高亮\n- 支持表格\n- 支持注音符号\n\n## 列表示例\n\n### 无序列表\n\n- 项目一\n- 项目二\n- 项目三\n\n### 有序列表\n\n1. 第一步\n2. 第二步\n3. 第三步\n\n## 链接示例\n\n[Google](https://google.com) 是一个搜索引擎，\n[GitHub](https://github.com) 是一个代码托管平台。\n\n## 代码示例\n\n```javascript\nfunction hello() {\n  console.log(\"Hello, World!\");\n}\n```\n\n## 表格示例\n\n| 名称 | 描述 |\n|------|------|\n| WeChat Format | 微信公众号排版工具 |\n| API | 应用程序接口 |\n\n## 注音符号示例\n\n世界【せかい】\n小夜時雨【さ・よ・しぐれ】\n上海【Shàng・hǎi】';

// 输入参数
const theme = process.argv[2] || 'default';
const outputFile = process.argv[3] || 'output.html';

// 构建请求数据
const requestData = JSON.stringify({
  markdown,
  options: { theme }
});

// 构建请求选项
const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/convert',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(requestData)
  }
};

console.log('Calling API...');
console.log('Using theme:', theme);

// 发送请求
const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      if (response.error) {
        console.error('Error:', response.error);
        process.exit(1);
      }
      
      const html = response.html;
      
      // 保存到HTML文件
      const htmlContent = '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>WeChat Format Test</title>\n  <style>\n    body {\n      max-width: 800px;\n      margin: 0 auto;\n      padding: 20px;\n      font-family: Arial, sans-serif;\n      background-color: #f5f5f5;\n    }\n    .content {\n      background-color: white;\n      padding: 40px;\n      border-radius: 8px;\n      box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n    }\n  </style>\n</head>\n<body>\n  <div class="content">\n    ' + html + '\n  </div>\n</body>\n</html>';
      
      fs.writeFileSync(outputFile, htmlContent);
      
      console.log('HTML saved to', outputFile);
      console.log('File size:', fs.statSync(outputFile).size, 'bytes');
      console.log('You can open this file in a browser to preview the formatting.');
    } catch (error) {
      console.error('Error processing response:', error);
      console.error('Response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('Error sending request:', error);
});

// 发送请求体
req.write(requestData);
req.end();
