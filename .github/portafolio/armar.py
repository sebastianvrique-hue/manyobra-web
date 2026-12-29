#!/usr/bin/env python3
"""Arma /portafolio/ y una página por rubro. Uso: python3 .github/portafolio/armar.py"""
import json, pathlib
RAIZ = pathlib.Path(__file__).resolve().parents[2] / "portafolio"
# clave, botón, título, foto del botón, videos [archivo, cliente, tema]
A, L, J, P = "Aguas al Sur del Mundo", "Landspace", "Construcciones Jardín Oriente", "Pedro Campos Carpintería"
B, I, S, Z = "My Beauty Soul", "IdeasPrint", "SSudamericana", "Áridos Lomas Blancas"
RUBROS = [
 ["estetica", "Estética y salud", "Videos para centros de estética y salud", "beauty-soul-hifu", [
  ["beauty-soul-hifu", B, "HIFU 12D"], ["beauty-soul-facial", B, "Tratamiento facial"], ["beauty-soul-depilacion", B, "Depilación láser"],
  ["beauty-soul-cuatro-laser", B, "Cuatro láser en un equipo"], ["beauty-soul-laser", B, "¿El láser duele?"], ["manuel-leal", "Manuel Leal, quiropráctico", "Su testimonio"]]],
 ["comida", "Comida y bebida", "Videos para negocios de comida y bebida", "tia-julia-pan", [
  ["tia-julia-pan", "Tía Julia", "Pan y empanadas"], ["tia-julia-carne", "Tía Julia", "La carne"], ["aguas-pov-perro", A, "Tu perro probando el agua"],
  ["aguas-perriton", A, "¿Cuánto pagas por tu bidón?"], ["aguas-familia", A, "Para toda la familia"], ["aguas-equipo", A, "El equipo"],
  ["aguas-lista", A, "La lista del 24"], ["aguas-24", A, "¿Ya tienes agua?"]]],
 ["construccion", "Construcción y obras", "Videos para empresas de construcción", "landspace-vitacura", [
  ["landspace-vitacura", L, "Segundo piso en Vitacura"], ["landspace-alvar-aalto", L, "Antes y después"], ["landspace-buin", L, "Casa nueva en Buin"], ["landspace-las-condes", L, "Las Condes, los detalles"],
  ["jardin-escalera", J, "Escalera, antes y después"], ["jardin-valle", J, "Así quedó esta casa"], ["jardin-catalogo", J, "Un piso real"],
  ["pedro-techos", P, "Techos y cobertizos"], ["pedro-obras", P, "Obras menores"], ["pavimentos-puente-alto", "Pavimentos MYC", "Obra en Puente Alto"], ["pavimentos-lampa", "Pavimentos MYC", "Obra en Lampa"],
  ["cj-construccion", "CJ Construcción", "Ampliaciones y terrazas"], ["jn-piscinas", "JN Construcción", "Piscinas"]]],
 ["tiendas", "Tiendas y productos", "Videos para tiendas y productos", "reptilia-cipres", [
  ["reptilia-cipres", "Reptilia Chile", "Así se prende la parrilla"], ["reptilia-asado", "Reptilia Chile", "Domingo de asado"], ["reptilia-navidad", "Reptilia Chile", "Navidad"],
  ["suples-unboxing", "Suples BioSport", "Llegó stock nuevo"], ["suples-creatinas", "Suples BioSport", "Creatinas"],
  ["ideasprint-letreros", I, "Letreros volumétricos"], ["ideasprint-3d", I, "Impresora 3D"], ["ideasprint-uv", I, "Impresión UV"], ["ideasprint-cnc", I, "Corte CNC"]]],
 ["turismo", "Turismo y propiedades", "Videos para turismo y propiedades", "peyta-camping", [
  ["peyta-camping", "Camping Peyta", "Un día de camping"], ["peyta-todo", "Camping Peyta", "Todo lo que hay"],
  ["peyta-arriendo", "Peyta Propiedades", "Arriendo por día en Iquique"], ["peyta-venta", "Peyta Propiedades", "Departamento en venta"]]],
 ["industria", "Industria y servicios", "Videos para industria y servicios", "sudamericana-solar", [
  ["sudamericana-solar", S, "Planta solar en Rengo"], ["sudamericana-padel", S, "Luces para pádel"], ["sudamericana-polo", S, "Canchas de noche"],
  ["aridos-planta", Z, "Áridos y maquinaria"], ["aridos-rey", Z, "Áridos para tu obra"], ["aridos-mapa", Z, "Despacho a tu obra"]]],
]
MEZCLA = ["beauty-soul-hifu", "tia-julia-pan", "landspace-vitacura", "reptilia-asado", "peyta-camping", "ideasprint-letreros", "sudamericana-solar", "aguas-pov-perro"]
TESTIMONIOS = [["testimonio-pedro-campos", "Pedro Campos", "Obras menores"], ["testimonio-gonzalo", "Gonzalo Osses", "Construcción"]]
GENERAL = "Videos para negocios como el tuyo"
molde = (pathlib.Path(__file__).parent / "molde.html").read_text()
datos = json.dumps({"r": RUBROS, "m": MEZCLA, "t": TESTIMONIOS, "g": GENERAL}, ensure_ascii=False, separators=(",", ":"))
for clave, boton, titulo in [["", "", GENERAL]] + [r[:3] for r in RUBROS]:
    ruta = f"{clave}/" if clave else ""
    desc = f"{boton}: mira lo que hemos hecho y elige tu rubro." if clave else "Elige tu rubro y mira lo que hemos hecho para negocios parecidos."
    h = molde
    for k, v in {"TITULO": titulo, "DESC": desc, "RUTA": ruta, "OG": clave or "general", "CLAVE": clave, "DATOS": datos}.items():
        h = h.replace("{{" + k + "}}", v)
    d = RAIZ / clave; d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(h)
