# Model archives

The local submission bundle includes the archives listed below. Keep their exact filenames under `models/` for the demo. The server verifies the [SHA-256 manifest](manifest.json) before loading the selected model weights.

| Model | Archive filename | SHA-256 | Original checkpoint |
| --- | --- | --- | --- |
| Bert-base | `bert_base_banking77_12_8ep.zip` | `843ac2a13b4219fea88ffd45b4571175919dcb7bbf28fcd549624e26b6cb1015` | [Pinned upstream checkpoint](https://huggingface.co/google-bert/bert-base-uncased/tree/86b5e0934494bd15c9632b12f734a8a67f723594) |
| DistilBert | `distilbert_banking77_12_8ep.zip` | `2d7073453b691e37f9326e39cd5a8df61f9511adb7bd9b15e165a87635cc59b6` | [Pinned upstream checkpoint](https://huggingface.co/distilbert/distilbert-base-uncased/tree/12040accade4e8a0f71eabdb258fecc2e7e948be) |
| RoBERTa-base | `roberta_banking77_12_8ep_lr3em05.zip` | `06b9683d6160f6a6431b59a2f52f2cfee773bdf3091f288342ae93c4aed01fde` | [Pinned upstream checkpoint](https://huggingface.co/FacebookAI/roberta-base/tree/e2da8e2f811d1448a5b465c236feacd80ffbac7b) |
| ELECTRA-small | `electra_banking77_12_8ep_lr1em04.zip` | `f71865c49545ad9025b7fa6a8269a377020920abfffbd27cc0424a8ca8cb21fc` | [Pinned upstream checkpoint](https://huggingface.co/google/electra-small-discriminator/tree/fa8239aadc095e9164941d05878b98afe9b953c3) |
| DeBERTa-v3-small | `deberta_banking77_12_8ep.zip` | `e2830d7b667de2ac5fd206bfa78d3fe35e2cdce8e14eda71ec212a7cb935b363` | [Pinned upstream checkpoint](https://huggingface.co/microsoft/deberta-v3-small/tree/a36c739020e01763fe789b4b85e2df55d6180012) |
| MiniLM | `minilm_banking77_12_8ep_lr1em04.zip` | `e9c86d338004e7610316aec2a1c28ac7c7c7c419506d38bffe63ddad1fee1bde` | [Pinned upstream checkpoint](https://huggingface.co/nreimers/MiniLM-L6-H384-uncased/tree/3276f0fac9d818781d7a1327b3ff818fc4e643c0) |
| Bert-base INT8 | `bert-base-int8.zip` | `e82ef0672388a7dbe15d3fd58f1d42423f3bd34931a8cd369f3323f5151bfa97` | Quantized from the selected Bert-base |

The first test used `electra_banking77_12_8ep.zip` and `minilm_banking77_12_8ep.zip`. Its saved notebook and selection file preserve the results and checksums for those earlier checkpoints.

`bert-base-int8.zip` contains the ONNX INT8 model, tokenizer, label order and benchmark metadata. The quantization notebook records how to load and verify it.
