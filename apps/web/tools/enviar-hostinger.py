"""Envia o site montado (dist/apps/web) para a Hostinger, por FTP com criptografia.

A ordem evita página quebrada no meio do envio: primeiro os arquivos de /assets, por último
o index.html, trocado de uma vez. Fora de /assets, nada é apagado do servidor.

Variáveis: FTP_SERVIDOR, FTP_USUARIO, FTP_SENHA, FTP_PASTA (padrão public_html), FTP_PORTA (21).
FTP_NOME: nome conferido no certificado quando FTP_SERVIDOR é um número (na Hostinger, hstgr.io).
Com --limpar, apaga de /assets o que não faz parte desta versão.
"""
import os
import ssl
import sys
from ftplib import FTP_TLS, error_perm
from pathlib import Path

SITE = Path(__file__).resolve().parents[3] / "dist/apps/web"


class Ftp(FTP_TLS):
    # Alguns servidores só aceitam o envio se ele reaproveitar a sessão segura do login.
    def ntransfercmd(self, cmd, rest=None):
        conn, tamanho = super(FTP_TLS, self).ntransfercmd(cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(conn, server_hostname=self.host, session=self.sock.session)
        return conn, tamanho


def enviar(ftp, arquivo, destino):
    with arquivo.open("rb") as f:
        ftp.storbinary(f"STOR {destino}", f)


def criar(ftp, pasta):
    try:
        ftp.mkd(pasta)
    except error_perm:
        pass  # já existe; se não existir de verdade, a listagem logo abaixo falha


def principal():
    limpar = "--limpar" in sys.argv[1:]
    if not (SITE / "index.html").is_file() or not (SITE / "assets").is_dir():
        sys.exit(f"Não há site montado em {SITE}")

    ftp = Ftp(context=ssl.create_default_context(cafile=os.environ.get("FTP_CERTIFICADO")), timeout=60)
    servidor = os.environ["FTP_SERVIDOR"].strip().removeprefix("ftp://").rstrip("/")
    ftp.connect(servidor, int(os.environ.get("FTP_PORTA") or 21))
    ftp.host = os.environ.get("FTP_NOME") or servidor  # é este nome que o certificado precisa ter
    ftp.login(os.environ["FTP_USUARIO"], os.environ["FTP_SENHA"])
    ftp.prot_p()
    ftp.cwd(os.environ.get("FTP_PASTA") or "public_html")

    locais = {a.relative_to(SITE).as_posix(): a for a in SITE.rglob("*") if a.is_file()}
    # as pastas de cima vêm antes das de dentro
    for pasta in sorted(p.relative_to(SITE).as_posix() for p in SITE.rglob("*") if p.is_dir()):
        criar(ftp, pasta)

    no_ar = {nome: int(f.get("size", -1)) for nome, f in ftp.mlsd("assets", ["type", "size"]) if f["type"] == "file"}

    enviados = 0
    for nome, arquivo in sorted(locais.items()):
        if not nome.startswith("assets/"):
            continue
        # o nome já identifica o conteúdo; o tamanho pega envio interrompido
        if arquivo.name != ".htaccess" and no_ar.get(nome.removeprefix("assets/")) == arquivo.stat().st_size:
            continue
        enviar(ftp, arquivo, nome)
        enviados += 1

    for nome, arquivo in sorted(locais.items()):
        if not nome.startswith("assets/") and nome != "index.html":
            enviar(ftp, arquivo, nome)
            enviados += 1

    enviar(ftp, locais["index.html"], "index.novo.html")
    ftp.rename("index.novo.html", "index.html")
    enviados += 1

    apagados = 0
    if limpar:
        for nome in no_ar:
            if f"assets/{nome}" not in locais:
                ftp.delete(f"assets/{nome}")
                apagados += 1

    ftp.quit()
    print(f"{enviados} arquivos enviados, {len(locais) - enviados} já estavam lá, {apagados} antigos apagados")


principal()
