# Banking77 data

`banking77_12_splits.zip` contains the shared 12-intent subset prepared in the [data notebook](../notebooks/00_data_and_baseline.ipynb). It contains **1,312 training**, **328 validation**, and **480 held-out test** requests in English. The validation split was made with a stratified 80/20 split of the selected official training rows using seed 42. The held-out split uses the matching classes from the official Banking77 test set.

Source: [PolyAI Banking77 dataset on Hugging Face](https://huggingface.co/datasets/PolyAI/banking77).

The preparatory audit found three pairs of matching texts across split boundaries after case and whitespace normalization. Their labels match. The shared split was frozen for these experiments, and the pairs are documented as a limitation in the data notebook.
