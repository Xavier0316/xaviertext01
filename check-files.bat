@echo off
echo ========================================
echo SCL-90项目文件结构检查
echo ========================================
echo.

echo 检查必需文件...
echo.

REM 检查主要文件
if exist "index.html" (
    echo ✅ index.html - 存在
) else (
    echo ❌ index.html - 缺失（必需文件）
)

if exist "styles\main.css" (
    echo ✅ styles\main.css - 存在
) else (
    echo ❌ styles\main.css - 缺失
)

if exist "styles\responsive.css" (
    echo ✅ styles\responsive.css - 存在
) else (
    echo ❌ styles\responsive.css - 缺失
)

if exist "js\app.js" (
    echo ✅ js\app.js - 存在
) else (
    echo ❌ js\app.js - 缺失
)

if exist "js\data\scl90-questions.js" (
    echo ✅ js\data\scl90-questions.js - 存在
) else (
    echo ❌ js\data\scl90-questions.js - 缺失
)

if exist "js\components\test-engine.js" (
    echo ✅ js\components\test-engine.js - 存在
) else (
    echo ❌ js\components\test-engine.js - 缺失
)

if exist "js\components\result-analyzer.js" (
    echo ✅ js\components\result-analyzer.js - 存在
) else (
    echo ❌ js\components\result-analyzer.js - 缺失
)

if exist "js\utils\pdf-generator.js" (
    echo ✅ js\utils\pdf-generator.js - 存在
) else (
    echo ❌ js\utils\pdf-generator.js - 缺失
)

if exist "js\utils\storage.js" (
    echo ✅ js\utils\storage.js - 存在
) else (
    echo ❌ js\utils\storage.js - 缺失
)

echo.
echo ========================================
echo 检查结果
echo ========================================

REM 检查是否有缺失文件
findstr /C:"❌" temp_check.txt >nul 2>&1
if %errorlevel% == 0 (
    echo.
    echo ⚠️  发现缺失文件！
    echo 请确保所有文件都存在后再上传到GitHub
    echo.
    echo 正确的文件结构应该是：
    echo scl90-test/
    echo ├── index.html
    echo ├── styles/
    echo │   ├── main.css
    echo │   └── responsive.css
    echo ├── js/
    echo │   ├── app.js
    echo │   ├── data/
    echo │   │   └── scl90-questions.js
    echo │   ├── components/
    echo │   │   ├── test-engine.js
    echo │   │   └── result-analyzer.js
    echo │   └── utils/
    echo │       ├── pdf-generator.js
    echo │       └── storage.js
    echo └── README.md
) else (
    echo.
    echo ✅ 所有必需文件都存在！
    echo 可以安全地上传到GitHub了
)

echo.
echo 按任意键退出...
pause >nul 