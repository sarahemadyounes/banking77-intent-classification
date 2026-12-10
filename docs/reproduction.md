# Clean installation and execution check

A fresh copy of the project source ZIP was extracted into an empty folder on Windows. Python 3.12.14 ran from a new virtual environment without shared site packages. The CPU PyTorch package and the project requirements were installed before the check. The verification environment also installed `ipykernel` and `nbclient` to execute the notebook.

| Check | Result |
| --- | --- |
| `pip check` | Passed |
| FastAPI startup | Loaded the six selected archives with their SHA-256 checks |
| Health, model selection, and prediction | Passed for all six models |
| Invalid requests | Rejected blank text, oversized input, and unknown models |
| Quantization notebook | Executed 6 code cells. Reloaded INT8 matched all 328 validation predictions |

Core versions used were PyTorch `2.9.1+cpu`, Transformers `5.24.1`, Datasets `5.2.0`, FastAPI `0.166.0`, and ONNX Runtime `1.32.0`. The check took approximately 96 seconds after dependency installation.

## Tested file hashes

- `api/app.py` · `4f68b9bda31691b3b92b5501b77659c715d70c13160b58a7e150e4ae770a7dec`
- `notebooks/09_bert_quantization.ipynb` · `44a8519281c8eb4a93b7e67b1cd0228868be6d9e22fead4221788d9f8e55c68f`
- `requirements.txt` · `34110fb8740383e0be8f0cfb8b7bfaac04e05fe46b8100af4537ce0d5d1d9eb0`
