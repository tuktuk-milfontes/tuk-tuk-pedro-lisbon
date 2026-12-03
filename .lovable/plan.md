# Tuktukpedrolisbon — Lisbon Premium Private Tours

Site completo, premium, azul e branco, em 4 idiomas (PT predefinido, EN, ES, FR), com pedidos de reserva e contacto que chegam realmente ao Pedro.

## Direção visual
- Estilo editorial de hotel boutique: muito branco, azul profundo como cor principal, azul-marinho e cinzento suave como apoio.
- Títulos numa serifa elegante (ex.: Cormorant Garamond), texto numa sans moderna (ex.: Inter).
- Fotografias grandes em destaque, animações discretas ao fazer scroll, galeria com lightbox.
- Enquanto não houver fotos reais, imagens de Lisboa geradas e marcadas como "foto provisória"; nunca imagens de outros modelos de tuk-tuk apresentadas como o veículo real.

## Páginas (cada uma nos 4 idiomas, com URL própria)
1. Início — hero "Lisbon Premium Private Tours", selos de confiança (guia certificado, RNAAT 67/2026, privado, elétrico, até 6 pessoas), a experiência, passeio em destaque (Alfama, Mouraria & Graça, 1h30, 150 €), porquê escolher, conheça o guia, avaliações (5★ · 43, indicado pelo operador, com link para o Google), galeria, chamada final.
2. Sobre nós — Pedro, ligação a Lisboa, filosofia, secção de certificação/RNAAT.
3. Passeios — cartões; páginas individuais: Alfama, Mouraria & Graça; Personalizados (formulário próprio); Experiências especiais (sob consulta, sem preços).
4. Frota — TukTuk Factory Limo, elétrico, 6 passageiros, proteção chuva/vento, revisões trimestrais.
5. Galeria — categorias, lightbox, espaço para vídeos.
6. Avaliações — dados indicados pelo operador + link para avaliações originais; sem testemunhos inventados.
7. Reservas — formulário com os 11 campos, validação e anti-spam; mensagem clara de "pedido enviado, o Pedro confirma disponibilidade e pagamento"; condições de reserva, pagamentos aceites, nota sobre crianças 3–10 anos (valor a definir).
8. Contactos — telefone, WhatsApp, email, Instagram, mapa do ponto de encontro (Rua do Comércio, 39), botão "Ver localização no mapa", formulário de contacto.
- Páginas legais: Termos, Privacidade, Cookies (texto-base marcado para validação) e link para o Livro de Reclamações Eletrónico.
- Em todas: cabeçalho fixo compacto com seletor de idioma e "Reservar agora", menu mobile, rodapé institucional, botão flutuante de WhatsApp com a mensagem sugerida, aviso de cookies simples.

## Pedidos de reserva e contacto
- Ativar Lovable Cloud; cada pedido (reserva, personalizado, contacto) fica guardado numa tabela, consultável em More → Database.
- Email de aviso ao Pedro só quando houver um domínio de email verificado; até lá, os pedidos ficam guardados e indico o passo em falta.
- Estrutura preparada para, no futuro, calendário, pagamentos Stripe e área de administração (não incluídos agora).

## SEO
- Title, description, Open Graph e H1 únicos por página e idioma, hreflang e canonical, sitemap e robots, dados estruturados LocalBusiness/TouristTrip (sem dados de avaliações).

## A confirmar com o Pedro (aparecem como notas provisórias)
- Se os 150 € são por passeio (grupo) ou por pessoa.
- Fotografias reais (TukTuk, Pedro, passeios) e texto pessoal da biografia.
- Link do Google Business Profile e valor para crianças.

## Detalhes técnicos
- TanStack Start: rotas com prefixo de idioma (`/` PT, `/en/...`, `/es/...`, `/fr/...`) com slugs traduzidos; dicionários de tradução por idioma num módulo `i18n`.
- Tabelas `booking_requests`, `custom_tour_requests`, `contact_messages` com RLS ativo, inserção apenas via server function com validação Zod e honeypot + limite simples anti-spam.
- Mapa via iframe do OpenStreetMap/Google Maps embed (sem chave).
- Tokens de cor e fontes em `src/styles.css`; imagens com lazy loading.
