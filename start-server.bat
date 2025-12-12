@echo off
REM Simple test server for Sigmatic Labs website (Windows)

echo ==========================================
echo Sigmatic Labs Website Test Server
echo ==========================================
echo.
echo Starting local web server...
echo.

REM Change to website directory
cd /d "%~dp0website"

REM Try Python 3 first
where python >nul 2>&1
if %errorlevel% == 0 (
    echo Using Python
    echo.
    echo Server running at: http://localhost:8080
    echo Press Ctrl+C to stop
    echo.
    python -m http.server 8080
    goto :end
)

REM Try PHP
where php >nul 2>&1
if %errorlevel% == 0 (
    echo Using PHP
    echo.
    echo Server running at: http://localhost:8080
    echo Press Ctrl+C to stop
    echo.
    php -S localhost:8080
    goto :end
)

REM No suitable server found
echo Error: No suitable web server found
echo.
echo Please install one of the following:
echo   - Python: https://www.python.org/downloads/
echo   - PHP: https://windows.php.net/download/
echo   - Node.js: https://nodejs.org/ (then: npx http-server)
echo.
echo Or use Firebase:
echo   firebase serve
pause
goto :end

:end
