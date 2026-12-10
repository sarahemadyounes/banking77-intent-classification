# Banking77 Intent Classification

[GitHub repository](https://github.com/sarahemadyounes/banking77-intent-classification)

Team 22 · DSC 311 · NLP track

The project classifies English banking messages into 12 intents about cards, PINs, and transfers. The chosen intents include closely related customer requests such as card arrival and delivery estimates. The [shared data notebook](notebooks/00_data_and_baseline.ipynb) documents the data preparation, exploratory analysis, baseline and stopword experiment. [Banking77 dataset](https://huggingface.co/datasets/PolyAI/banking77)

**Selected intents (12)**

`card_arrival`, `card_delivery_estimate`, `activate_my_card`, `card_not_working`, `lost_or_stolen_card`, `change_pin`, `pin_blocked`, `cancel_transfer`, `pending_transfer`, `failed_transfer`, `transfer_not_received_by_recipient`, `transfer_fee_charged`.

## Setup

Install Python 3.12 and open a terminal in the project root. Create a virtual environment, install the CPU PyTorch build for the demo, and install the rest of the dependencies.

```bash
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS or Linux: source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu
python -m pip install -r requirements.txt
```

The local package contains the [model archives](models/README.md) and the [data archive](data/README.md). For the API, keep the six selected ZIP files in `models/`. Launch the server from the project root.

```bash
python -m uvicorn api.app:app --host 127.0.0.1 --port 8000
```

Open [the demo](http://127.0.0.1:8000/) or [Swagger UI](http://127.0.0.1:8000/docs) after startup completes. Windows users can open `Start Banking77.cmd`. The server uses the local archives and the bundled Swagger assets once the dependencies are installed. For Colab training, open one notebook, enable a GPU and upload `data/banking77_12_splits.zip` when asked. The saved outputs allow the results to be read directly.

[Clean installation and execution check](docs/reproduction.md)


## Notebooks

- [DistilBert](notebooks/01_distilbert.ipynb)
- [Bert-base](notebooks/02_bert_base.ipynb)
- [RoBERTa-base](notebooks/03_roberta_base.ipynb)
- [ELECTRA-small](notebooks/04_electra_small.ipynb)
- [DeBERTa-v3-small](notebooks/05_deberta_v3_small.ipynb)
- [MiniLM](notebooks/06_minilm.ipynb)
- [All-model validation comparison](notebooks/07_all_models_validation.ipynb)
- [Held-out test comparison](notebooks/07_final_test.ipynb)
- [LIME for Bert-base and RoBERTa](notebooks/08_lime_selected_model.ipynb)
- [Bert-base INT8 experiment](notebooks/09_bert_quantization.ipynb)

## Results for the selected versions

The six classifiers share 1,312 training, 328 validation and 480 held-out test requests. The fixed training configuration used seed 42, batch size 16, learning rate `2e-5`, up to eight epochs, and checkpoint selection by validation macro F1. RoBERTa already led validation at the common learning rate (0.9533). Its additional trial at `3e-5` reached 0.9586. For TF-IDF + Logistic Regression, the English stopword filter improved validation macro F1 from 0.9077 to 0.9209. Both decisions were frozen before the first held-out evaluation. [Initial selection and archive hashes](docs/final_selection.json)

The table uses the selected checkpoints from the follow-up. Its test scores are exploratory because the same test set was used in the first evaluation.

| Model | Follow-up test accuracy | Follow-up test macro F1 | Size (MB) | Approx. CPU latency (ms/request) |
| --- | ---: | ---: | ---: | ---: |
| Bert-base | 94.38% | 0.9436 | 438.71 | 63.87 (58.13–66.38) |
| RoBERTa-base | 94.17% | 0.9422 | 502.21 | 62.80 (61.74–68.26) |
| DistilBert | 93.96% | 0.9395 | 268.58 | 30.84 (28.38–32.72) |
| ELECTRA-small | 93.12% | 0.9310 | 54.95 | 11.76 (10.34–12.58) |
| MiniLM | 92.71% | 0.9269 | 91.60 | 10.03 (9.27–10.89) |
| DeBERTa-v3-small | 91.46% | 0.9149 | 575.98 | 99.22 (96.87–101.45) |
| TF-IDF + Logistic Regression | 91.04% | 0.9103 | 0.09 | 0.30 (0.30–0.31) |

Latency is approximate. The table gives the median and the range of 5 round medians on the same 64 validation requests, one CPU thread, with AC power and the Performance plan. Timing includes tokenization and inference. [Round-by-round timing](docs/latency_benchmark.csv) · [Benchmark metadata](docs/latency_benchmark.json)

![Selected checkpoints by macro F1, CPU latency, and model size](docs/followup/model-comparison.png)

The two compact transformers provide low latency with small archives. TF-IDF + Logistic Regression remains the lightest and quickest option. Bert-base, RoBERTa and DistilBert remain close in macro F1. These trade-offs describe the measured laptop and workload.

## Learning-rate follow-up

The initial ELECTRA-small and MiniLM runs reached their best validation macro F1 at epoch 8. After inspecting the first test report, we tried `1e-4` with the same seed, batch size, epoch cap, and early-stopping rule. Each checkpoint was frozen using validation macro F1 before re-evaluating the same 480 test messages. This follow-up is exploratory. The history section preserves the first evaluation.

| Model | Validation F1 at 2e-5 | Validation F1 at 1e-4 | Chosen rate |
| --- | ---: | ---: | ---: |
| ELECTRA-small | 0.5913 | 0.9354 | 1e-4 |
| MiniLM | 0.6703 | 0.9493 | 1e-4 |

The follow-up leader by macro F1 was Bert-base (0.9436). MiniLM achieved 0.9269 at 91.6 MB. ELECTRA-small achieved 0.9310 at 55.0 MB.

[Follow-up validation notebook](notebooks/07_all_models_validation_followup.ipynb) · [Follow-up test notebook](notebooks/07_final_test_followup.ipynb) · [Follow-up metrics](docs/followup/test/model_comparison.csv) · [Follow-up performance graph](docs/followup/model-comparison.png) · [Follow-up archive hashes](docs/followup_selection.json)

## History and first evaluation

| Model | First test accuracy | First test macro F1 |
| --- | ---: | ---: |
| Bert-base | 94.38% | 0.9436 |
| RoBERTa-base | 94.17% | 0.9422 |
| DistilBert | 93.96% | 0.9395 |
| DeBERTa-v3-small | 91.46% | 0.9149 |
| TF-IDF + Logistic Regression | 91.04% | 0.9103 |
| MiniLM | 73.75% | 0.7173 |
| ELECTRA-small | 62.50% | 0.5740 |

Bert-base, RoBERTa and DistilBert got 453, 452 and 451 of 480 requests right in the first test. The top three were close and the ordering differed from validation. DeBERTa stopped after epoch 5 and used the checkpoint from epoch 3. [Initial validation metrics](docs/validation/model_comparison.csv) · [First test metrics and timings](docs/test/model_comparison.csv) · [Bert-base confusion matrix](docs/test/bert_base_confusion.png)

The earlier DistilBert validation run on Colab scored 0.9295 and the RTX 5050 run scored 0.9412. This illustrates run-to-run variation across environments. Isolating a hardware effect would require a controlled replication. Training wall time includes evaluation and checkpoint writing.

Most Bert-base test errors involved pending transfers and transfers the recipient had not received, with nine mistakes across the two directions. The correct RoBERTa LIME example has a weak local fit (R² = 0.267), and the word splitter can separate contractions. The two high-confidence errors concern phrasing that can reasonably suggest multiple labels. These examples illustrate possible annotation ambiguity while remaining errors against the reference labels. [LIME examples and limitations](notebooks/08_lime_selected_model.ipynb)

## Bonus features

- **FastAPI.** Six models are loaded once at startup. `/health` shows the service is ready, `/models` lists the classifiers, and `POST /predict` returns an intent with confidence and alternatives. The OpenAPI schema and local Swagger UI support trying each endpoint.
- **Web interface and real-time prediction.** Choose a model and enter an English banking request. The default live mode requests an update after a short typing pause. The interface also has a manual mode and a predict button.
- **INT8 quantization.** The selected Bert-base checkpoint was exported to ONNX. Dynamic INT8 changed model size from 438.2 MB to 110.7 MB and validation accuracy from 94.82% to 93.90%. The median of three round medians was 29.54 ms (range 25.51–37.48 ms) for FP32 and 12.24 ms (range 11.47–16.83 ms) for INT8. Both used the same ONNX Runtime backend and validation examples. [Quantization notebook](notebooks/09_bert_quantization.ipynb) · [Quantization results](docs/quantization_results.json)

[Desktop demo](docs/demo/interface.png) · [Mobile demo](docs/demo/mobile.png) · [Swagger example](docs/demo/swagger.png)

Example request body for `/predict`:

```json
{"text":"My card still hasn't arrived.","model":"bert-base"}
```

## Team 22

| Name | Student ID | Discussion topic |
| --- | --- | --- |
| Sarah Emad El-Deen | 931250655 | Team lead, project overview, TF-IDF baseline, and Bert-base |
| Nada Shaban Rabie | 931230333 | Dataset preparation, splits, and MiniLM |
| Malak Mohamed Abdelalym | 931240369 | DistilBert training and validation |
| Youssef Ashraf Samir | 931250618 | RoBERTa and the evaluation protocol |
| Omar Mohamed El-Nabil | 931260042 | ELECTRA and its learning-rate experiment |
| Kyrillos Milad Fahim | 931240270 | DeBERTa, LIME, and the live demo |

These topics organize the team discussion. Individual contribution records belong in the team's commit history.
