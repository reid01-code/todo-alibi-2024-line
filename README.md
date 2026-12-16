# todo-alibi-2024-line

One line explaining why the 2024 TODO is still in the code: it is a load-bearing comment that three services parse at startup while a dashboard graphs its age. Running the program validates the line (single sentence, plain ASCII, exactly one colon, stock excuses banned), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back to verify it is byte-identical, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
