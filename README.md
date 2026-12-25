<div align="center">

<img src="docs/marca/logo.webp" alt="Logo: Pedacinho do Céu" width="120" />

# Pedacinho do Céu: protótipo do site do restaurante

**Uma proposta de site institucional com cardápio, galeria, números e reservas, em tema claro e escuro.**

Protótipo em React e Vite, iniciado no Bolt. **O conteúdo é de demonstração**: preços, depoimentos, números e até a cidade não são os do restaurante, e a reserva só mostra uma confirmação na tela, sem enviar nada. O site oficial é outro projeto.

🔗 **Site oficial:** [www.restpedacinhodoceu.com.br](https://www.restpedacinhodoceu.com.br) · **Cardápio oficial:** [cardapio.restpedacinhodoceu.com.br](https://cardapio.restpedacinhodoceu.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** Não publique este protótipo como se fosse o site da casa sem trocar o conteúdo de demonstração (o texto fala em Ipanema; o restaurante fica no Pântano do Sul, em Florianópolis).

<br/>

![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Seções](#-seções)
5. [Arquitetura](#-arquitetura)
6. [Como rodar localmente](#-como-rodar-localmente)
7. [Estrutura de pastas](#-estrutura-de-pastas)
8. [Perguntas frequentes](#-perguntas-frequentes)
9. [Licença](#-licença)

---

## 🎯 O que é

Protótipo de site para o restaurante Pedacinho do Céu, com conteúdo de demonstração: cardápio, galeria, números, depoimentos e reservas, em tema claro e escuro. React 19, Vite, TypeScript e Tailwind CSS 4.

---

## 🏷 É um SaaS ou Micro-SaaS?

Protótipo de site. Não tem servidor, conta nem cobrança.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 91 |
| Linhas de código | 8.183 |
| Linguagens principais | TypeScript (telas), CSS, TypeScript, HTML |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## 🧩 Seções

| Componente | O que mostra |
|---|---|
| `Navbar` | menu e troca de tema |
| `HeroSection` | abertura com foto da praia |
| `AboutSection` | história |
| `MenuSection` | pratos e bebidas de exemplo |
| `GallerySection` | fotos |
| `StatsSection` | números de exemplo |
| `TestimonialsSection` | depoimentos de exemplo |
| `ReservationSection` | formulário de reserva, sem envio |
| `Footer` | rodapé |

---

## 🧠 Arquitetura

```text
src/main.tsx ──► src/App.tsx ──► seções ──► components/ui (shadcn/ui)
```

Tudo roda no navegador. Não há API, banco nem variável de ambiente.

---

## 💻 Como rodar localmente

```bash
npm install
npm run dev         # http://localhost:5173
npm run typecheck
npm run build && npm run preview
```

---

## 📁 Estrutura de pastas

```text
src/components/        as seções da página
src/components/ui/     peças do shadcn/ui
src/hooks/ e src/lib/  utilitários
public/                fotos
.bolt/                 configuração do Bolt
```

---

## ❓ Perguntas frequentes

**A reserva chega ao restaurante?**
Não. Reserve pelo site oficial.

**Os preços valem?**
Não. Os preços da casa estão no cardápio oficial.

---

## 📄 Licença

Sem arquivo de licença neste repositório: até que uma seja incluída, valem os direitos do autor. Fale com [Estevam Souza](https://www.estevamsouza.com.br/contact) antes de reutilizar.

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
