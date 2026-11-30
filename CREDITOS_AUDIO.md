# Audio del portafolio

Los cuatro archivos fueron elegidos y proporcionados por Sofía. Se integran como parte de esta experiencia web.

| Uso | Pista | Autor | Fuente |
|---|---|---|---|
| Fondo, después del glitch | Bossa Nova Jazz · 4:09 | HitsLab | https://pixabay.com/music/bossa-nova-bossa-nova-jazz-637865/ |
| Bienvenida | Glitch Sound Effect HD · 0:03 | Virtual_Vibes | https://pixabay.com/sound-effects/film-special-effects-glitch-sound-effect-hd-379466/ |
| Cambio de pestaña superior | Turn a Page · 0:01 | CreatorsHome | https://pixabay.com/sound-effects/film-special-effects-turn-a-page-336933/ |
| Giro del disco | Cassette Eject · 0:01 | SoundReality | https://pixabay.com/sound-effects/film-special-effects-cassette-eject-172757/ |

Las páginas de los cuatro recursos indican uso bajo la licencia de contenido de Pixabay. Consulta sus condiciones en https://pixabay.com/service/license-summary/ y https://pixabay.com/service/terms/. Los archivos de audio no se ofrecen como biblioteca ni como descargas independientes dentro del portafolio.

## Funcionamiento

El sitio intenta reproducir el glitch automáticamente una sola vez por carga. Si el navegador bloquea el audio automático, el primer clic o toque en cualquier parte, o Enter/Espacio al usar el teclado, lo activa sin pedir un clic específico en el reproductor. Al terminar, el jazz empieza desde 0:00 y se repite en bucle. La música no se reinicia al cambiar de proyecto o idioma. Si navegas durante la bienvenida, el último efecto solicitado espera al final del glitch.

La música está habilitada por defecto en cada carga. El botón del cassette silencia únicamente el jazz durante esa visita. La página y el disco siguen sonando. Durante los efectos, la ganancia del jazz baja de 0.12 a 0.02 y luego vuelve suavemente. Los picos de los efectos se controlan con una mezcla separada y un limitador suave.

Para probar, usa Live Server o GitHub Pages. Al abrir index.html como archivo local se usa un respaldo con volumen HTMLAudio; el navegador puede aplicar restricciones adicionales al audio local.

Los audios están en assets/audio/, y los controles y mezcla en audio.js. La animación del cassette está en theme-noche.css.
