<#
    actualizar-galeria.ps1
    Recorre esta carpeta, lee los metadatos técnicos de cada imagen o vídeo
    (con ffprobe si está disponible), los cruza con generaciones.json y
    escribe galeria-datos.js, que es lo que lee galeria.html.

    Uso:  powershell -ExecutionPolicy Bypass -File .\actualizar-galeria.ps1
#>

[CmdletBinding()]
param(
    [string] $Carpeta = $PSScriptRoot,
    [string] $Registro = "generaciones.json",
    [string] $Salida   = "galeria-datos.js"
)

$ErrorActionPreference = 'Stop'
if (-not $Carpeta) { $Carpeta = (Get-Location).Path }
$raiz = (Resolve-Path $Carpeta).Path

$extImagen = @('.png','.jpg','.jpeg','.webp','.gif','.avif','.bmp')
$extVideo  = @('.mp4','.webm','.mov','.m4v','.mkv','.avi')

# ---------- ffprobe ----------
$ffprobe = $null
$cmd = Get-Command ffprobe -ErrorAction SilentlyContinue
if ($cmd) { $ffprobe = $cmd.Source }
if (-not $ffprobe) {
    Write-Warning "ffprobe no encontrado: se omitiran dimensiones, duracion y codecs."
}

# ---------- registro de generaciones ----------
$meta = @{}
$rutaRegistro = Join-Path $raiz $Registro
if (Test-Path $rutaRegistro) {
    try {
        $json = Get-Content -LiteralPath $rutaRegistro -Raw -Encoding UTF8 | ConvertFrom-Json
        foreach ($p in $json.PSObject.Properties) {
            if ($p.Name -notlike '_*') { $meta[$p.Name] = $p.Value }
        }
        Write-Host ("Registro leido: {0} entrada(s) en {1}" -f $meta.Count, $Registro)
    } catch {
        Write-Warning ("No se pudo leer {0}: {1}" -f $Registro, $_.Exception.Message)
    }
} else {
    Write-Warning ("{0} no existe: solo se indexaran los datos del sistema de archivos." -f $Registro)
}

function Get-Aspecto([int]$w, [int]$h) {
    if ($w -le 0 -or $h -le 0) { return $null }
    $a = $w; $b = $h
    while ($b -ne 0) { $t = $b; $b = $a % $b; $a = $t }
    if ($a -eq 0) { return $null }
    return ('{0}:{1}' -f ($w / $a), ($h / $a))
}

# ---------- recorrido ----------
$items = @()
$archivos = Get-ChildItem -LiteralPath $raiz -File -Recurse |
            Where-Object { ($extImagen + $extVideo) -contains $_.Extension.ToLower() } |
            Sort-Object LastWriteTime -Descending

foreach ($f in $archivos) {
    $ext  = $f.Extension.ToLower()
    $tipo = if ($extVideo -contains $ext) { 'video' } else { 'imagen' }

    $rel = $f.FullName.Substring($raiz.Length).TrimStart('\','/') -replace '\\','/'
    $carpeta = Split-Path $rel -Parent
    if ($carpeta) { $carpeta = $carpeta -replace '\\','/' } else { $carpeta = '' }

    $it = [ordered]@{
        archivo    = $f.Name
        ruta       = $rel
        carpeta    = $carpeta
        tipo       = $tipo
        ext        = $ext.TrimStart('.')
        bytes      = [int64]$f.Length
        creado     = $f.CreationTime.ToString('o')
        modificado = $f.LastWriteTime.ToString('o')
    }

    # --- metadatos tecnicos ---
    if ($ffprobe) {
        try {
            $crudo = & $ffprobe -v quiet -print_format json -show_streams -show_format -- "$($f.FullName)" 2>$null
            if ($crudo) {
                $p = ($crudo -join '') | ConvertFrom-Json
                $v = $p.streams | Where-Object { $_.codec_type -eq 'video' } | Select-Object -First 1
                $a = $p.streams | Where-Object { $_.codec_type -eq 'audio' } | Select-Object -First 1
                if ($v) {
                    $it.ancho   = [int]$v.width
                    $it.alto    = [int]$v.height
                    $it.aspecto = if ($v.display_aspect_ratio -and $v.display_aspect_ratio -ne '0:1') { $v.display_aspect_ratio }
                                  else { Get-Aspecto ([int]$v.width) ([int]$v.height) }
                    $it.codec   = $v.codec_name
                    $it.pix_fmt = $v.pix_fmt
                    if ($tipo -eq 'video' -and $v.r_frame_rate -match '^(\d+)/(\d+)$' -and [int]$Matches[2] -ne 0) {
                        $it.fps = [math]::Round([int]$Matches[1] / [int]$Matches[2], 2)
                    }
                }
                if ($tipo -eq 'video') {
                    if ($p.format.duration) { $it.duracion = [math]::Round([double]$p.format.duration, 3) }
                    if ($p.format.bit_rate) { $it.bitrate  = [int64]$p.format.bit_rate }
                    $it.audio = [bool]$a
                }
            }
        } catch {
            Write-Warning ("ffprobe fallo con {0}: {1}" -f $f.Name, $_.Exception.Message)
        }
    }

    # --- metadatos de generacion ---
    $clave = if ($meta.ContainsKey($f.Name)) { $f.Name } elseif ($meta.ContainsKey($rel)) { $rel } else { $null }
    if ($clave) {
        foreach ($p in $meta[$clave].PSObject.Properties) {
            if ($null -ne $p.Value -and $p.Value -ne '') { $it[$p.Name] = $p.Value }
        }
    }

    $items += [pscustomobject]$it
}

# ---------- escritura ----------
if ($items.Count -eq 0) { $itemsJson = '[]' }
else {
    $itemsJson = ConvertTo-Json -InputObject @($items) -Depth 6
    if ($itemsJson -notmatch '^\s*\[') { $itemsJson = "[$itemsJson]" }
}

$cab = [ordered]@{
    generado = (Get-Date).ToString('o')
    carpeta  = $raiz
    ffprobe  = [bool]$ffprobe
}
$cabJson = ConvertTo-Json -InputObject $cab -Depth 3

$texto = @"
/* Generado por actualizar-galeria.ps1 — no editar a mano.
   Los metadatos de cada generación se escriben en $Registro */
window.GALERIA = $cabJson;
window.GALERIA.items = $itemsJson;
"@

$rutaSalida = Join-Path $raiz $Salida
[System.IO.File]::WriteAllText($rutaSalida, $texto, (New-Object System.Text.UTF8Encoding($false)))

$img = @($items | Where-Object { $_.tipo -eq 'imagen' }).Count
$vid = @($items | Where-Object { $_.tipo -eq 'video' }).Count
$conMeta = @($items | Where-Object { $_.modelo }).Count
Write-Host ""
Write-Host ("Indexados {0} archivo(s): {1} imagen(es), {2} video(s)." -f $items.Count, $img, $vid)
Write-Host ("Con metadatos de generacion: {0}. Sin ellos: {1}." -f $conMeta, ($items.Count - $conMeta))
Write-Host ("Escrito: {0}" -f $rutaSalida)
Write-Host "Abre galeria.html en el navegador."
