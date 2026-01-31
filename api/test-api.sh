#!/bin/bash

# 测试API并保存结果到HTML文件

# 测试用的JSON文件
cat > test-request.json << 'EOF'
{
  "markdown": "# 微信公众号排版测试\n\n这是一篇测试文章，用于展示WeChat Format API的排版效果。\n\n## 功能特点\n\n- 支持标题、段落、列表等基本元素\n- 自动处理外部链接，生成脚注\n- 支持代码高亮\n- 支持表格\n- 支持注音符号\n\n## 列表示例\n\n### 无序列表\n\n- 项目一\n- 项目二\n- 项目三\n\n### 有序列表\n\n1. 第一步\n2. 第二步\n3. 第三步\n\n## 链接示例\n\n[Google](https://google.com) 是一个搜索引擎，\n[GitHub](https://github.com) 是一个代码托管平台。\n\n## 代码示例\n\n```javascript\nfunction hello() {\n  console.log(\"Hello, World!\");\n}\n```\n\n## 表格示例\n\n| 名称 | 描述 |\n|------|------|\n| WeChat Format | 微信公众号排版工具 |\n| API | 应用程序接口 |\n\n## 注音符号示例\n\n世界【せかい】\n小夜時雨【さ・よ・しぐれ】\n上海【Shàng・hǎi】",
  "options": {
    "theme": "default"
  }
}
EOF

# 输入参数
THEME=${1:-"default"}
OUTPUT_FILE=${2:-"output.html"}

# 更新主题
if [[ "$THEME" != "default" ]]; then
  sed -i '' "s/\"theme\": \"default\"/\"theme\": \"$THEME\"/g" test-request.json
fi

# 调用API
echo "Calling API..."
echo "Using theme: $THEME"
RESPONSE=$(curl -s -X POST http://localhost:3000/convert \
  -H "Content-Type: application/json" \
  -d @test-request.json)

# 检查响应
if [[ $RESPONSE == *"error"* ]]; then
  echo "Error: $RESPONSE"
  exit 1
fi

# 保存响应以便调试
echo "$RESPONSE" > response.json

# 提取HTML部分（使用更简单的方法）
# 这里直接使用字符串操作，假设响应格式正确
HTML=$(echo "$RESPONSE" | grep -o '"html":"[^"]*"' | sed 's/"html":"//' | sed 's/"$//' | sed 's/\\n/\n/g' | sed 's/\\"/"/g')

# 保存到HTML文件
cat > "$OUTPUT_FILE" << EOF
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WeChat Format Test</title>
  <style>
    body {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
    }
    .content {
      background-color: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <div class="content">
    $HTML
  </div>
</body>
</html>
EOF

# 清理临时文件
rm test-request.json response.json

echo "HTML saved to $OUTPUT_FILE"
echo "File size: $(ls -l "$OUTPUT_FILE" | awk '{print $5}') bytes"
echo "You can open this file in a browser to preview the formatting."
