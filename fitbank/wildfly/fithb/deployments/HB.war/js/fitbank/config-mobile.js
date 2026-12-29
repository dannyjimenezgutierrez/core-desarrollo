Mobile = true;

include("lib.jquery");
include("lib.jquerynoconflicts");

include("fitbank.util");
include("fitbank.proc.parametros");
include("fitbank.entorno");

document.disableContextMenu();

WIDTH_SPACE_NORMAL = 0;
HEIGHT_SPACE_NORMAL = 100;

if (Parametros['fitbank.config.DOMAIN']) {
    document.domain = Parametros['fitbank.config.DOMAIN'];
}
