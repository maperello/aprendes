# Raonar amb fletxes

**Bases del raonament i la demostració des del punt de vista estructural**

Miquel Àngel Perelló · versió 1.2 · novembre de 2026 · projecte [aprendes](https://aprendes.com)

Monografia per a estudiants i professors de batxillerat atrets pels fonaments
de la matemàtica. Aplega en un sol recorregut els continguts dels projectes
*Lògica, raonament i demostració* i *Conjunts, relacions i aplicacions*, i
n'és una alternativa estructural: el punt de partida són les aplicacions
(les fletxes), i els elements, els parells, els valors de veritat, les parts,
els quantificadors i els nombres naturals es construeixen amb elles.

És la porta d'entrada a la col·lecció *logcat*: segueix l'ordre, el vocabulari
i la notació de *Teoria de conjunts. Una visió categòrica sense categories*
(citat com *Conjunts*).

## Contingut

| | Capítols |
|---|---|
| Les fletxes i els elements | 1 Fletxes · 2 Aplicacions · 3 Parts |
| Les construccions i la lògica | 4 Productes i sumes · 5 Parts, característiques i sumes · 6 La lògica de les fletxes · 7 Raonar i demostrar |
| Relacions, quocients i imatges | 8 Relacions i equivalències · 9 Quocients i particions · 10 Imatges i factoritzacions |
| Els conjunts d'aplicacions | 11 Conjunts d'aplicacions · 12 El conjunt de parts · 13 Els quantificadors com a fletxes |
| Els nombres i l'infinit | 14 Els nombres naturals · 15 Relacions d'ordre · 16 Comptar, els cardinals i l'infinit · 17 Teories axiomàtiques |

Cada capítol té teoria, exemples, una lectura clàssica, exercicis resolts i
exercicis proposats. La teoria té disset axiomes; el capítol 17 en fa el
balanç i la compara amb ETCS i amb ZFC.

## Fitxers

- `monografia/main.tex`: document principal (prefaci i ordre dels capítols).
- `monografia/metadata.tex`: títol, autor i metadades del PDF.
- `monografia/estil/monografia.tex`: caixes, notació i estils propis.
- `monografia/latexmkrc` i `monografia/comprova.sh`: configuració de la compilació i comprovació del registre.
- `monografia/caps/`: els disset capítols i l'interludi «Com llegir una demostració».
- `common/`: estil comú d'aprendes i macros matemàtiques necessàries per a la monografia.

Els PDF imprimible i digital i l’edició HTML es distribueixen per separat a Aprendes. Aquest paquet conté només les fonts i els fitxers necessaris per compilar-les.

## Compilació

Cal una distribució TeX amb XeLaTeX, els paquets requerits pel preàmbul
i les fonts Latin Modern (per exemple, TeX Live o MiKTeX). `latexmk`
és recomanable per automatitzar les passades. **Compileu sempre des de `monografia/`**, amb
`common/` al costat: les rutes dels fitxers d'estil són relatives a aquest
directori.

```bash
cd monografia
latexmk main.tex        # el fitxer latexmkrc fixa XeLaTeX i les opcions
```

També podeu obrir `monografia/main.tex` amb WinEdt o TeXstudio i executar
XeLaTeX fins que les referències i l’índex siguin estables. L’edició
imprimible és la predeterminada; per a la lectura en pantalla, canvieu
`\imprimibletrue` per `\imprimiblefalse` al fitxer `main.tex`.

En un entorn amb Bash i `pdfinfo` (Poppler), per compilar i comprovar alhora que el registre final és net (cap referència
indefinida ni duplicada, cap caixa desbordada):

```bash
cd monografia
./comprova.sh
```

El PDF imprimible de referència s'ha generat amb `XeTeX 3.141592653-2.6-0.999995 (TeX Live 2023/Debian)` i `Latexmk, John Collins, 31 Jan. 2024. Version 4.83`, i té 253
pàgines. Amb una altra versió de TeX Live o de les fonts, la partició de
línies pot variar i el nombre de pàgines pot diferir en unes poques; el
contingut és el mateix. L'avís «You have requested package
`../common/aprendes'» és inofensiu: ve de carregar l'estil per la ruta
relativa.

## Errates i suggeriments

Obriu una incidència a <https://github.com/maperello/aprendes/issues>,
indicant la versió i la pàgina.

## Llicència

© 2026 Miquel Àngel Perelló. Creative Commons Reconeixement-CompartirIgual 4.0
Internacional ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ca)).
Vegeu `LICENSE.md`.
