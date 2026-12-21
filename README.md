# Byte Golf: Sort TSV Rows by Column Two

Entry for the make.fun competition "Byte Golf: Sort TSV Rows by Column Two":
https://make.fun/c/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/brianwang1226/tsv-sort-golf/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/brianwang1226/tsv-sort-golf/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Sorts TSV rows by the second field in numeric-aware order: each digit run
in the key is padded to 99 digits, so plain string order then matches
numeric value at any length, leading zeros compare equal, and every other
character keeps its ASCII order. JavaScript's stable sort keeps equal keys
in input order.
