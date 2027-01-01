"""Cifras a palabras (0–9999), para comparar lo que oye Whisper ("29") con el guion ("veintinueve")."""
import re
U = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split()
D = "treinta cuarenta cincuenta sesenta setenta ochenta noventa".split()
H = "ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos".split()
def num(n):
    if n < 30: return U[n]
    if n < 100: return D[n // 10 - 3] + (" y " + U[n % 10] if n % 10 else "")
    if n == 100: return "cien"
    if n < 1000: return H[n // 100 - 1] + (" " + num(n % 100) if n % 100 else "")
    return ("" if n < 2000 else num(n // 1000) + " ") + "mil" + (" " + num(n % 1000) if n % 1000 else "")
letras = lambda s: re.sub(r"\d{1,4}", lambda m: " " + num(int(m[0])) + " ", s)
