@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
cls

echo ================================================
echo    ACTUALIZADOR DE ORDENES - GMAO
echo ================================================
echo.

rem =================================================
rem  MANEJO DE RUTA UNC
rem  pushd mapea temporalmente la ruta de red a una unidad
rem =================================================
pushd "%~dp0"
if errorlevel 1 (
    echo ERROR: No se pudo acceder a la carpeta del proyecto.
    echo Ruta esperada: %~dp0
    pause
    exit /b 1
)

set "ROOT=%CD%"
set "DATA_DIR=%ROOT%\data"
set "OUT_DIR=%DATA_DIR%\ordenes"
set "DBF_FILE=%DATA_DIR%\ordenes.dbf"
set "FPT_FILE=%DATA_DIR%\ordenes.fpt"
set "INPUT_FILE=%DATA_DIR%\temp_input.txt"
set "LOG_FILE=%ROOT%\proceso_log.txt"
set "PY_SCRIPT=%ROOT%\src\python\procesador_dbf.py"

echo Ruta del proyecto: %ROOT%
echo.

rem =================================================
rem  VALIDACIONES
rem =================================================
if not exist "%DATA_DIR%" (
    echo ERROR: No existe la carpeta data
    echo Ruta esperada: %DATA_DIR%
    popd
    pause
    exit /b 1
)

if not exist "%DBF_FILE%" (
    echo ERROR: No se encontro ordenes.dbf
    echo Ruta esperada: %DBF_FILE%
    echo Copie ordenes.dbf y ordenes.fpt en la carpeta data
    popd
    pause
    exit /b 1
)

if not exist "%FPT_FILE%" (
    echo ERROR: No se encontro ordenes.fpt
    echo Ruta esperada: %FPT_FILE%
    echo Copie ordenes.dbf y ordenes.fpt en la carpeta data
    popd
    pause
    exit /b 1
)

if not exist "%PY_SCRIPT%" (
    echo ERROR: No se encontro el script de procesamiento
    echo Ruta esperada: %PY_SCRIPT%
    popd
    pause
    exit /b 1
)

where python >nul 2>nul
if errorlevel 1 (
    echo ERROR: Python no esta disponible en PATH.
    echo Instale Python o agreguelo al PATH del servidor.
    popd
    pause
    exit /b 1
)

echo OK: Archivos DBF encontrados
echo.

if not exist "%OUT_DIR%" mkdir "%OUT_DIR%"

rem =================================================
rem  PEDIR MES Y ANIO
rem =================================================
echo Ingrese los datos:
echo.

for /f "usebackq delims=" %%a in (`powershell -NoProfile -Command "$m = Read-Host 'Mes (1-12)'; if ($m -match '^\d+$' -and [int]$m -ge 1 -and [int]$m -le 12) { '{0:D2}' -f [int]$m } else { 'ERROR' }"`) do set "MES=%%a"

if /i "%MES%"=="ERROR" (
    echo ERROR: Mes invalido. Debe ser entre 1 y 12.
    popd
    pause
    exit /b 1
)

for /f "usebackq delims=" %%a in (`powershell -NoProfile -Command "$a = Read-Host 'Anio (ej: 2026)'; if ($a -match '^\d+$' -and [int]$a -ge 2020 -and [int]$a -le 2035) { $a } else { 'ERROR' }"`) do set "ANIO=%%a"

if /i "%ANIO%"=="ERROR" (
    echo ERROR: Anio invalido. Debe ser entre 2020 y 2035.
    popd
    pause
    exit /b 1
)

set "OUT_FILE=%OUT_DIR%\ordenes_%ANIO%_%MES%.json"

echo.
echo Mes : %MES%
echo Anio: %ANIO%
echo.
echo Procesando ordenes de trabajo...
echo.

rem =================================================
rem  CREAR INPUT PARA EL SCRIPT PYTHON
rem =================================================
(
    echo ordenes.dbf
    echo %MES%
    echo %ANIO%
) > "%INPUT_FILE%"

if exist "%LOG_FILE%" del "%LOG_FILE%" >nul 2>nul

rem =================================================
rem  EJECUTAR PROCESO
rem =================================================
pushd "%DATA_DIR%"
python "..\src\python\procesador_dbf.py" < "temp_input.txt" > "%LOG_FILE%" 2>&1
set "EXITCODE=%ERRORLEVEL%"
popd

del "%INPUT_FILE%" >nul 2>nul

echo ================================================
if "%EXITCODE%"=="0" (
    if exist "%OUT_FILE%" (
        echo PROCESO COMPLETADO
        echo Archivo generado:
        echo %OUT_FILE%
    ) else (
        echo Proceso terminado, pero no se encontro el archivo esperado.
        echo Carpeta de salida: %OUT_DIR%
        echo.
        dir "%OUT_DIR%\ordenes_*.json" /b 2>nul
    )
) else (
    echo ERROR EN EL PROCESAMIENTO
    echo Revise el log:
    echo %LOG_FILE%
    echo.
    if exist "%LOG_FILE%" (
        type "%LOG_FILE%"
    )
)
echo ================================================
echo.

popd
pause
exit /b %EXITCODE%