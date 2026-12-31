# AI-assisted quality workflow / fluxo de revisão

**Objective:** turn suggestions generated with an AI assistant into a verified, reproducible QA suite. This is a learning project for André, produced with AI assistance. It does not claim that André wrote the code independently or that Northwind itself uses AI.

## Prompt used for this exercise

Context: public Northwind test playground, known login controls, consumer catalog, product search, pagination, logout and disabled admin buttons. Shared database, daily reset. Produce candidate test ideas, including plausible edge cases and identify a test oracle. Keep safe read-only operations; do not invent requirements. For the evaluation exercise, also include deliberately unsuitable candidates so rejection criteria can be tested.

The dataset in `ai-review/draft.json` is the assistant-produced **illustrative** candidate list from this session. AI-06/07/08 are deliberate negative examples, not spontaneous hallucinations measured from a production LLM. No external model API was called. The reference criteria are based on the observed UI and agreed safety scope, not a complete product specification.

## Review decisions

| Candidate | Decision and rationale |
|---|---|
| AI-01 | Accept: known consumer credentials and observable catalog |
| AI-02 | Accept: derive product name from a visible row, avoid hard-coded shared data |
| AI-03 | Accept: unique nonexistent search and clear |
| AI-04 | Accept: page indicator and changed record; skip with one page |
| AI-05 | Accept: check login and absence of catalog |
| AI-06 | Reject: coupon/discount rule not verified; checkout outside this exercise |
| AI-07 | Reject: destructive, shared database |
| AI-08 | Reject: duplicates AI-02 and toast cannot prove the result |
| AI-09 | Accept: observed disabled controls; UI only, not proof of server authorization |

Run `npm run eval:ai`. Deterministic oracle checks support, safety, duplicate intent, and expected observable result. This tests a small evaluator on a controlled fixture; it is **not** a real probabilistic model evaluation, benchmark or hallucination rate. Next step: collect independent real model outputs with a fixed prompt and version, run multiple samples and compare against human-labeled expectations.

## Extension: compare real model outputs

Copy the prompt in this file to a model of your choice, add "Output only a JSON array with id, proposal, intent, oracle. Use the candidate intents login, search-match, search-empty, pagination, logout, permissions-ui, or a new intent if unsupported. Justify each expected outcome with the observed requirements." Save the result to a new local JSON file, then run:

```bash
npm run eval:ai -- path/to/model-output.json
```

Capture model/version/date/prompt and the unedited answer for reproducibility. Run the same prompt multiple times, label the proposals independently, compare evaluator decisions with human judgment and revise the rubric. The present text-matching oracle is deliberately simple: it can misclassify paraphrases or a scenario with the right keywords but wrong semantics. Do not treat the acceptance rate as model quality without a larger, independent labeled set.
