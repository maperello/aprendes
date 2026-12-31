# High school mathematics: earlier editions in Catalan

Textbook units for students and teachers of Batxillerat, the last two years of secondary school in Catalonia. The units are written in LaTeX, with theory, worked examples, solved and proposed exercises, and interactive tests in PDF. They exist only in Catalan. New editions in English and Catalan are in preparation.

## Contents

- `logica/`: logic, reasoning and proof.
- `conjunts/`: sets, relations and functions.
- `nombres/`: natural numbers and integers.
- `racionals/`: rational numbers.
- `reals/`: real numbers.
- `complexos/`: complex numbers.
- `polinomis/`: polynomials.
- `common/`: shared preamble, macros, environments, interactive tests and the aprendes style.

Each unit has this basic structure:

- `main.tex`: main document.
- `caps/`: theory, worked practice and exercises.
- `tests/`: interactive tests.
- `img/`: images, where the unit uses any.
- `main.pdf`: compiled document.

**Interactive tests.** The interactive tests in some PDF files work best in **Adobe Acrobat Reader**. PDF viewers built into web browsers may not run them correctly, so we recommend downloading the PDF and opening it in Acrobat Reader.

## Building

You need a LaTeX distribution. From the root of the repository, for example:

```bash
cd batxillerat/logica
latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
```

The result is `main.pdf` in the same folder. Some units need XeLaTeX. See the `README.md` of each unit.

## License

The units are published under the Creative Commons Attribution-ShareAlike 4.0 International license, as stated in the license file of each unit. The folder `complexos` does not state a license yet.
