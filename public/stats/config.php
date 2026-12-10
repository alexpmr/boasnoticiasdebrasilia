<?php
// Configuração do painel /stats deste site. É o único arquivo que muda de um site para outro.
return [
    'nome'        => 'Boas Notícias de Brasília',     // aparece no topo do painel; também é tirado do fim dos títulos das páginas
    'dominio'     => 'boasnoticiasdebrasilia.com.br', // sem www; visitas vindas do próprio site não contam como origem
    'pasta_dados' => 'bndb-stats',                    // pasta criada ao lado do public_html para o banco e a base de localização
    'chave_local' => 'stats_nostats',                 // localStorage que marca "não contar este navegador" (igual ao de beacon.js)
    'cor'         => '#f2c12e',                       // cor de destaque: ipê-amarelo do site (barra do topo, período escolhido)
    'cor_borda'   => '#d6a412',                       // tom mais escuro do ipê-amarelo
    'cor_link'    => '#1e4fa0',                       // azul dos links do site (contraste 7,8:1 sobre branco)
    'icone'       => '/favicon.svg',                   // ícone da aba do painel (caminho no site; '' = nenhum)
];
