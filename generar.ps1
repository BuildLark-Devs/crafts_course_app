<#
.SYNOPSIS
    Genera una imagen (o vídeo) con la API de Higgsfield, la descarga,
    la registra en generaciones.json y reconstruye el índice de la galería.

.EXAMPLE
    .\generar.ps1 "Una flor de fondant lila sobre fondo blanco"

.EXAMPLE
    .\generar.ps1 "Cupcake decorado con porcelanicrón" -Resolucion 2k -Aspecto 9:16 -Cantidad 2

.EXAMPLE
    .\generar.ps1 "prueba" -Simular      # no llama a la API, solo muestra qué haría

.NOTES
    La credencial se lee de .env en tiempo de ejecución y nunca se imprime.
#>

[CmdletBinding()]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]   $Prompt,

    [ValidateSet('muse-image','muse-image-edit')]
    [string]   $Modelo = 'muse-image',

    [ValidateSet('1k','2k')]
    [string]   $Resolucion = '1k',

    [ValidateSet('auto','1:1','16:9','9:16','4:3','3:4','3:2','2:3','4:5','5:4','21:9')]
    [string]   $Aspecto = '1:1',

    [ValidateRange(1, 10)]
    [int]      $Cantidad = 1,

    [string]   $Nombre,
    [string]   $SubCarpeta = 'Imágenes y Videos',
    [string]   $Notas,
    [hashtable]$Extra,
    [string]   $Endpoint,
    [double]   $CostePorSalida = -1,

    [switch]   $Si,
    [switch]   $Simular,
    [switch]   $NoIndexar
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$raiz = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

# ---------------------------------------------------------------- catálogo
$catalogo = @{
    'muse-image'      = @{ endpoint = 'meta/muse-image-2.0/text-to-image'; nombre = 'Muse Image 2.0';             coste = 0.01 }
    'muse-image-edit' = @{ endpoint = 'meta/muse-image-2.0/edit';          nombre = 'Muse Image 2.0 (edición)';   coste = 0.01 }
}
$def   = $catalogo[$Modelo]
$ruta  = if ($Endpoint) { $Endpoint } else { $def.endpoint }
$marca = if ($Endpoint) { $Endpoint } else { $def.nombre }
$coste = if ($CostePorSalida -ge 0) { $CostePorSalida } elseif ($Endpoint) { -1 } else { $def.coste }

# ---------------------------------------------------------------- credencial
$rutaEnv = Join-Path $raiz '.env'
if (-not (Test-Path $rutaEnv)) { throw "No se encontró .env en $raiz" }
$clave = (Select-String -LiteralPath $rutaEnv -Pattern '^\s*HIGGSFIELD_API_KEY\s*=\s*(.+)$' |
          Select-Object -First 1).Matches.Groups[1].Value
if ($clave) { $clave = $clave.Trim().Trim('"').Trim("'") }
if (-not $clave) { throw "HIGGSFIELD_API_KEY no está definida en .env" }
if ($clave -notmatch ':') { Write-Warning "La credencial no tiene el formato key_id:secret; la API puede rechazarla." }

function Protege([string]$t) { if ($t -and $clave) { $t -replace [regex]::Escape($clave), '<REDACTADO>' } else { $t } }

# ---------------------------------------------------------------- resumen y confirmación
$costeTotal = if ($coste -ge 0) { $coste * $Cantidad } else { $null }
Write-Host ""
Write-Host "  Modelo      : $marca"
Write-Host "  Endpoint    : $ruta"
Write-Host "  Resolución  : $Resolucion    Aspecto: $Aspecto    Cantidad: $Cantidad"
Write-Host "  Prompt      : $Prompt"
if ($null -ne $costeTotal) {
    Write-Host ("  Coste       : {0} USD ({1} x {2})" -f $costeTotal.ToString('0.###'), $Cantidad, $coste.ToString('0.###')) -ForegroundColor Yellow
} else {
    Write-Host "  Coste       : desconocido para este endpoint (consúltalo en console.higgsfield.ai)" -ForegroundColor Yellow
}
Write-Host ""

if ($Simular) { Write-Host "Modo simulación: no se ha llamado a la API." -ForegroundColor Cyan; return }
if (-not $Si) {
    $r = Read-Host "¿Lanzar la generación? Se cobrará a tu saldo de la API [s/N]"
    if ($r -notmatch '^[sSyY]') { Write-Host "Cancelado."; return }
}

# ---------------------------------------------------------------- utilidades
function Nuevo-Nombre([string]$texto, [int]$i) {
    if ($Nombre) {
        $base = [IO.Path]::GetFileNameWithoutExtension($Nombre)
    } else {
        $limpio = $texto.ToLower() -replace '[áàä]','a' -replace '[éèë]','e' -replace '[íìï]','i' `
                                   -replace '[óòö]','o' -replace '[úùü]','u' -replace 'ñ','n'
        $limpio = ($limpio -replace '[^a-z0-9]+','-').Trim('-')
        if ($limpio.Length -gt 40) { $limpio = $limpio.Substring(0, 40).Trim('-') }
        if (-not $limpio) { $limpio = 'generacion' }
        $base = '{0}-{1}' -f $limpio, (Get-Date -Format 'yyyyMMdd-HHmmss')
    }
    if ($Cantidad -gt 1) { $base = '{0}-{1}' -f $base, $i }
    return $base
}

function Invoca($metodo, $url, $cuerpoJson, $idem) {
    $cab = @{ 'Authorization' = "Key $clave" }
    if ($idem) { $cab['Idempotency-Key'] = $idem }
    $p = @{ Method = $metodo; Uri = $url; Headers = $cab; UseBasicParsing = $true; TimeoutSec = 90 }
    if ($cuerpoJson) {
        $p.Body        = [Text.Encoding]::UTF8.GetBytes($cuerpoJson)
        $p.ContentType = 'application/json; charset=utf-8'
    }
    try {
        return (Invoke-WebRequest @p).Content | ConvertFrom-Json
    } catch {
        $detalle = ''
        if ($_.Exception.Response) {
            try {
                $sr = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream())
                $detalle = Protege $sr.ReadToEnd()
            } catch { }
        }
        throw ("La API respondió con error. {0} {1}" -f (Protege $_.Exception.Message), $detalle)
    }
}

# ---------------------------------------------------------------- generación
$nuevas = @{}
for ($i = 1; $i -le $Cantidad; $i++) {

    $cuerpo = @{ prompt = $Prompt; resolution = $Resolucion; aspect_ratio = $Aspecto }
    if ($Extra) { foreach ($k in $Extra.Keys) { $cuerpo[$k] = $Extra[$k] } }
    $json = $cuerpo | ConvertTo-Json -Depth 6 -Compress

    Write-Host ("[{0}/{1}] Enviando…" -f $i, $Cantidad) -NoNewline
    $env_ = Invoca 'POST' "https://api.higgsfield.ai/$ruta" $json ([guid]::NewGuid().ToString())
    $id   = $env_.request_id
    Write-Host (" request_id {0}" -f $id)

    # --- sondeo ---
    $estado = $env_.status; $res = $env_; $espera = 3; $limite = (Get-Date).AddMinutes(10)
    while ($estado -in @('queued','in_progress','processing') -and (Get-Date) -lt $limite) {
        Start-Sleep -Seconds $espera
        $res    = Invoca 'GET' "https://api.higgsfield.ai/requests/$id/status" $null $null
        $estado = $res.status
        Write-Host ("        estado: {0}" -f $estado)
        if ($espera -lt 10) { $espera++ }
    }
    if ($estado -ne 'completed') { throw "La generación terminó en estado '$estado' (request_id $id)." }

    # --- localizar la salida ---
    $url = $null
    if     ($res.images -and $res.images.Count) { $url = $res.images[0].url }
    elseif ($res.videos -and $res.videos.Count) { $url = $res.videos[0].url }
    elseif ($res.video)                         { $url = $res.video.url }
    elseif ($res.url)                           { $url = $res.url }
    if (-not $url) { throw "La respuesta no contiene ninguna URL de salida (request_id $id)." }

    $ext     = [IO.Path]::GetExtension(([uri]$url).AbsolutePath); if (-not $ext) { $ext = '.png' }
    $archivo  = (Nuevo-Nombre $Prompt $i) + $ext
    $carpetaMedios = if ($SubCarpeta) { Join-Path $raiz $SubCarpeta } else { $raiz }
    if (-not (Test-Path $carpetaMedios)) { New-Item -ItemType Directory -Path $carpetaMedios -Force | Out-Null }
    $destino  = Join-Path $carpetaMedios $archivo
    $claveReg = if ($SubCarpeta) { "$SubCarpeta/$archivo" } else { $archivo }
    Invoke-WebRequest -Uri $url -OutFile $destino -UseBasicParsing -TimeoutSec 180
    Write-Host ("        descargado: {0} ({1:N0} B)" -f $claveReg, (Get-Item $destino).Length) -ForegroundColor Green

    $reg = [ordered]@{
        modelo       = $marca
        endpoint     = $ruta
        prompt       = $Prompt
        resolucion   = $Resolucion
        aspect_ratio = $Aspecto
        request_id   = $id
        generado_en  = (Get-Date).ToString('o')
        estado       = $estado
    }
    if ($coste -ge 0)  { $reg.coste_usd = $coste }
    if ($res.expires_at) { $reg.expira = $res.expires_at }
    if ($Notas)        { $reg.notas = $Notas }
    $nuevas[$claveReg] = $reg
}

# ---------------------------------------------------------------- registro
$rutaReg = Join-Path $raiz 'generaciones.json'
$doc = if (Test-Path $rutaReg) { Get-Content -LiteralPath $rutaReg -Raw -Encoding UTF8 | ConvertFrom-Json }
       else { [pscustomobject]@{ _formato = 'Metadatos de cada generación, por nombre de archivo.' } }
foreach ($k in $nuevas.Keys) {
    $doc | Add-Member -NotePropertyName $k -NotePropertyValue ([pscustomobject]$nuevas[$k]) -Force
}
[IO.File]::WriteAllText($rutaReg, ($doc | ConvertTo-Json -Depth 6), (New-Object Text.UTF8Encoding($false)))
Write-Host ("Registradas {0} entrada(s) en generaciones.json" -f $nuevas.Count)

# ---------------------------------------------------------------- índice
if (-not $NoIndexar) {
    $idx = Join-Path $raiz 'actualizar-galeria.ps1'
    if (Test-Path $idx) { & $idx } else { Write-Warning "No se encontró actualizar-galeria.ps1" }
}
