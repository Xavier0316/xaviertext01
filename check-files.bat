@echo off
echo ========================================
echo SCL-90心理测试系统 - 文件完整性检查
echo ========================================
echo.

echo 检查主要文件...
if exist "index.html" (
    echo ✓ index.html - 主页面文件
) else (
    echo ✗ index.html - 缺失
)

if exist "js\app.js" (
    echo ✓ js\app.js - 主应用逻辑
) else (
    echo ✗ js\app.js - 缺失
)

if exist "js\data\scl90-questions.js" (
    echo ✓ js\data\scl90-questions.js - 问题数据
) else (
    echo ✗ js\data\scl90-questions.js - 缺失
)

if exist "js\components\test-engine.js" (
    echo ✓ js\components\test-engine.js - 测试引擎
) else (
    echo ✗ js\components\test-engine.js - 缺失
)

if exist "js\components\result-analyzer.js" (
    echo ✓ js\components\result-analyzer.js - 结果分析器
) else (
    echo ✗ js\components\result-analyzer.js - 缺失
)

if exist "styles\main.css" (
    echo ✓ styles\main.css - 主样式文件
) else (
    echo ✗ styles\main.css - 缺失
)

echo.
echo ========================================
echo 检查完成！
echo ========================================
echo.
echo 如果所有文件都显示 ✓，说明项目文件完整
echo 如果有文件显示 ✗，请检查文件是否存在
echo.
pause 