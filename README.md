# movies-as-code

Famous movies retold as tiny code snippets, one file per film.

This repository continues the old *moviesascode.net*: each movie is summed up
by a few lines in a programming language, usually its most famous line, plot
twist or running gag. The code is a joke, not a program: most snippets are not
meant to compile, and none of them should be run.

## Guess the movie

Cover the file names, read the code and guess the film. Two examples:

```sh
#!/bin/sh
find / -name "nemo"
```

```rust
let ring = Ring;
let frodo = ring;   // one owner to rule them all
// let gollum = ring; // error[E0382]: use of moved value: `ring`
mount_doom(frodo);
```

## The movies

| Movie | Language | File |
|---|---|---|
| 300 | SQL | [threeHundred.sql](movies/threeHundred.sql) |
| Avatar | Java | [avatar.java](movies/avatar.java) |
| Back to the Future | Python | [backToTheFuture.py](movies/backToTheFuture.py) |
| Fast & Furious | SQL | [fastAndFurious.sql](movies/fastAndFurious.sql) |
| Fight Club | PHP | [fightClub.php](movies/fightClub.php) |
| Finding Nemo | Shell | [findingNemo.sh](movies/findingNemo.sh) |
| Forrest Gump | JavaScript | [forrestGump.js](movies/forrestGump.js) |
| Frozen | JavaScript | [frozen.js](movies/frozen.js) |
| Groundhog Day | Shell | [groundhogDay.sh](movies/groundhogDay.sh) |
| Inception | Python | [inception.py](movies/inception.py) |
| Jackass | PHP | [jackass.php](movies/jackass.php) |
| Memento | JavaScript | [memento.js](movies/memento.js) |
| Mission: Impossible | Shell | [missionImpossible.sh](movies/missionImpossible.sh) |
| Saw | C | [saw.c](movies/saw.c) |
| Scarface | C | [scarface.c](movies/scarface.c) |
| Star Wars | C# | [starWars.cs](movies/starWars.cs) |
| Tenet | JavaScript | [tenet.js](movies/tenet.js) |
| The Godfather | JavaScript (jQuery) | [godFather.js](movies/godFather.js) |
| The Lord of the Rings | Rust | [lordOfTheRings.rs](movies/lordOfTheRings.rs) |
| The Martian | Python | [theMartian.py](movies/theMartian.py) |
| The Matrix | Assembly | [matrix.asm](movies/matrix.asm) |
| The Shining | Java | [theShining.java](movies/theShining.java) |
| The Terminator | Shell | [terminator.sh](movies/terminator.sh) |
| Titanic | SCSS | [titanic.scss](movies/titanic.scss) |
| Toy Story | TypeScript | [toyStory.ts](movies/toyStory.ts) |

## Add a movie

Pull requests are welcome:

1. Add one file to `movies/`, named after the movie in camelCase, with the
   extension of the language you chose (`movies/theMovie.ext`).
2. Keep it short: a few lines that a programmer who saw the film recognizes.
3. Pick the language that makes the joke work (ownership in Rust, `find` for
   Nemo, `Object.freeze` for Frozen).
4. Add the movie to the table above, in alphabetical order.
5. No real secrets, nothing that harms more than the snippet itself, no
   spoilers for films still in cinemas.

If you like the idea, a ⭐ helps other people find it.
