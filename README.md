# 🖨️ Detetor de Impressora na Rede Local (Epson ET-2750 Series)

Painel web simples alojado na Vercel para encontrar e aceder rapidamente à página de configuração da impressora **Epson ET-2750 Series (ET-2751)** na rede Wi-Fi local.

🔗 **Acesso online:** [impressora-et-2751.vercel.app/printer.html](https://vercel.app)
Site mais detalhado: https://printer-pearl.vercel.app/
---

## ✨ Funcionalidades

* **Verificação instantânea:** Testa primeiro o IP conhecido da impressora (`192.168.1.65`) ao abrir a página.
* **Deteção automática na rede:** Caso o router atribua um novo endereço IP (DHCP), faz uma varredura rápida na gama `192.168.1.2` a `192.168.1.253` e atualiza o link automaticamente.
* **Acesso direto:** Botão de atalho para abrir a interface web interna da impressora num novo separador.

---

## 📂 Estrutura do Projeto

* `index.html` — Página principal do projeto.
* `printer.html` — Painel atualizado com deteção automática de IP para a Epson ET-2750 Series.
* `CSS/` & `js/` — Estilos e scripts auxiliares.
* `vercel.json` — Configuração de alojamento na Vercel.

---

## ⚠️ Nota sobre permissões no navegador (HTTPS vs HTTP)

Como o site está alojado em **HTTPS** (`vercel.app`) e a impressora na rede local comunica por **HTTP** (`http://192.168.1.x`), alguns navegadores bloqueiam a deteção automática por defeito (*Mixed Content*).

**Para ativar a deteção no Chrome / Edge / Brave:**
1. Abre o link do site na Vercel.
2. Toca no ícone de **cadeado / definições** junto à barra de endereço.
3. Entra em **Definições do site** → **Conteúdo não seguro** (*Insecure content*) e muda para **Permitir**.
4. Recarrega a página.
