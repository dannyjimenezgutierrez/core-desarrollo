Mobile = false;

include("lib.jquery");
include("lib.jquerynoconflicts");

include("fitbank.util");
include("fitbank.proc.parametros");
include("fitbank.entorno");

document.disableContextMenu();

if (Parametros['fitbank.config.DOMAIN']) {
    document.domain = Parametros['fitbank.config.DOMAIN'];
}
