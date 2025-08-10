@echo off
echo ========================================
echo SCL-90项目快速修复工具
echo ========================================
echo.

echo 正在检查项目文件...
echo.

REM 检查并创建必要的目录
if not exist "styles" (
    echo 创建 styles 目录...
    mkdir styles
)

if not exist "js" (
    echo 创建 js 目录...
    mkdir js
)

if not exist "js\data" (
    echo 创建 js\data 目录...
    mkdir js\data
)

if not exist "js\components" (
    echo 创建 js\components 目录...
    mkdir js\components
)

if not exist "js\utils" (
    echo 创建 js\utils 目录...
    mkdir js\utils
)

echo.
echo 检查完成！
echo.
echo 现在请按照以下步骤操作：
echo.
echo 1. 确保所有文件都在正确位置
echo 2. 双击运行 deploy.bat 启动本地服务器
echo 3. 在浏览器中访问 http://localhost:8000
echo 4. 如果仍有问题，打开 debug.html 进行诊断
echo.
echo 按任意键退出...
pause >nul 