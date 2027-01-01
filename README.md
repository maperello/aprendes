# aprendes

Mathematics textbooks, monographs and research articles by Miquel A. Perelló, from high school to research in foundations and logic.

Website: <https://aprendes.com>

Each work is published in English and Catalan, in HTML, PDF and TeX.

## Collections

| Collection | Status |
|---|---|
| [Research articles](https://github.com/maperello/research-articles) (separate repository) | Articles I and II published. The latest is *Admissibility and the Limits of Definable Returns in Three First-Order Foundations* |
| [Foundations and logic](https://aprendes.com/logcat/) | In preparation |
| [University mathematics](https://aprendes.com/universitat/) | In preparation |
| [High school mathematics](https://aprendes.com/batxillerat/) | In preparation |

## Earlier editions in Catalan

This repository also keeps the books and units published before the project became bilingual. They exist only in Catalan and remain available at their original addresses. See the [full list](https://aprendes.com/earlier-editions/).

### Foundations and logic

| Book | Edition |
|---|---|
| *Reasoning with Arrows* (*Raonar amb fletxes*) | Version 1.2: [HTML](https://aprendes.com/logcat/raonar-amb-fletxes/lectura/index.html) · [PDF](https://aprendes.com/logcat/raonar-amb-fletxes/main.pdf) · [print PDF](https://aprendes.com/logcat/raonar-amb-fletxes/imprimible.pdf) · [sources](logcat/raonar-amb-fletxes) |
| *Set Theory* (*Teoria de conjunts*) | Version 1.7.1: [PDF](https://aprendes.com/logcat/conjunts/main.pdf) · [print PDF](https://aprendes.com/logcat/conjunts/imprimible.pdf) · [sources](logcat/conjunts) |
| *An Introduction to Category Theory* (*Una introducció a la teoria de categories*) | Version 1.8: [PDF](https://aprendes.com/logcat/categories/main.pdf) · [print PDF](https://aprendes.com/logcat/categories/imprimible.pdf) · [sources](logcat/categories) |

### Repository structure

```
batxillerat/   high school units: logica, conjunts, nombres, racionals, reals, complexos, polinomis
universitat/   university units: alglin/espvec
logcat/        books on foundations and logic: raonar-amb-fletxes, conjunts, categories
```

Each book or unit has its own folder with the LaTeX sources, the PDF and a `README.md` with build instructions.

**Interactive tests.** The interactive tests in some PDF files work best in **Adobe Acrobat Reader**. PDF viewers built into web browsers may not run them correctly, so we recommend downloading the PDF and opening it in Acrobat Reader. In the books on foundations and logic, the answers and explanations for all tests are also in a final appendix, and there is a print edition.

## Contributing

Use [issues](https://github.com/maperello/aprendes/issues) to report errors or suggest improvements, and pull requests to send corrections to the LaTeX sources. For books, please give the title, version and page. You may write in English or Catalan. Before contributing, check the `README.md` and `CONTRIBUTING.md` files in the relevant folder.

### If you are a student

You can help by pointing out:

- typographical errors;
- steps that are hard to follow;
- exercises with incorrect solutions;
- explanations that need more examples.

You do not need to know LaTeX to report an error or suggest an improvement.

### If you are a teacher

You can contribute by suggesting:

- teaching improvements;
- new exercises;
- mathematical corrections;
- changes in the order of presentation;
- adaptations to the curriculum;
- comments on the level of difficulty.

### If you know LaTeX

You can also edit the `.tex` files directly and open a pull request.

## License

The earlier editions are distributed under the [Creative Commons Attribution-ShareAlike 4.0 International license](https://creativecommons.org/licenses/by-sa/4.0/) (CC BY-SA 4.0), as stated in the license file in each folder. The exception is `batxillerat/complexos`, whose folder does not state a license yet. Please ask for permission before reusing it. Research articles have their own licenses in their repository.
