# Slurm AI Web App

Create a web app to render the Slurm OpenAPI specification.
The intention is to create a `Slurm Cluster Administration Dashboard` that uses the schemas from the OpenAPI file as its structural data model for the frontend components.

Investigate two approaches, from scratch (`skeleton`) or after scaffolding the app using standard tools (`scaffold`).

Review various products.
I have ordered them by how well I thought they performed:

- Commercial
  - Claude Code
  - Qwen Code
  - Cursor 3
  - OpenAI Codex
  - Zen with OpenCode
  - Google Antigravity
  - GitHub Copilot
- OSS
  - llama.cpp & OpenCode
  - llama.cpp & llama-vscode
  - Ollama & Continue

> A note on evaluating local models: I used a machine with an Nvidia 3060 12GB GPU.
This is not enough for running local inference for coding.
People have reported good results running local models when using a powerful machine, albeit paired with a commercial coding harness, see [Local LLMs](https://pchalasani.github.io/claude-code-tools/integrations/local-llms/).
OpenCode is an excellent MIT licensed coding harness.

## TLDR

> AI assisted coding is not only about having a good model, it requires a good model, a good tool to drive it and good tools it can use: [Agent, Agent harness, Coding harness, Search, etc](https://magazine.sebastianraschka.com/p/components-of-a-coding-agent).
Organisations using open models, and companies with their own models, don't automatically create good products even if they have a lot of experience in software engineering.
`Claude Code`, `Qwen Code`, `Cursor 3` and `OpenCode` are excellent coding harnesses, `Codex` is OK.
I found using products via their CLI is better than via an IDE.

## Commercial

Note in this section I asked the model to create a summary `Summary.md` of what it did and to include a rough estimate of the effort in terms of tokens.
Take the model's reponse with a pinch of salt :)

### Claude Code - CLI & VS Code Plugin

The file [Comparison.md](Comparison.md) compares the pros/cons of the two approaches.

In the directories of the final apps `*_created`, file `Summary.md` gives the AI effort to create the UI `Summary.mp4`.

- `scaffold`
  - Web assets - Svelte web app scaffolded using
    - `https://svelte.dev/docs/kit/creating-a-project`
    - `https://www.shadcn-svelte.com/docs/installation/sveltekit`
  - Minimum assets to help render the Slurm API
- `claude_scaffold_created`
  - Created using Claude Code based on `scaffold`
  - [Summary.md](claude_scaffold_created/Summary.md)
  - [Summary.mp4](claude_scaffold_created/Summary.mp4)
- `skeleton`
  - Web assets - None
  - Minimum assets to help render the Slurm API
- `claude_skeleton_created`
  - Created using Claude Code based on `skeleton`
  - [Summary.md](claude_skeleton_created/Summary.md)
  - [Summary.mp4](claude_skeleton_created/Summary.mp4)

### Qwen Code - CLI

- `qwen_scaffold_created`
  - Created using Qwen Code CLI based on `scaffold`
  - [Summary.mp4](qwen_scaffold_created/Summary.mp4)

### Cursor 3 - App

- `cursor_scaffold_created`
  - Created using Cursor 3 App based on `scaffold`
  - [Summary.md](cursor_scaffold_created/Summary.md)
  - [Summary.mp4](cursor_scaffold_created/Summary.mp4)

### OpenAI Codex - VS Code Plugin

- `codex_scaffold_created`
  - Created using OpenAI Codex VS Code plugin based on `scaffold`
  - [Summary.md](codex_scaffold_created/Summary.md)
  - [Summary.mp4](codex_scaffold_created/Summary.mp4)

### Zen with OpenCode - CLI & VS Code Plugin

- `opencode-zen_scaffold_created`
  - Created using OpenCode VS Code plugin based on `scaffold`
  - [Summary.md](opencode-zen_scaffold_created/Summary.md)
  - [Summary.mp4](opencode-zen_scaffold_created/Summary.mp4)

### Google Antigravity - App

- `antigravity_scaffold_created`
  - Created using Google Antigravity App based on `scaffold`
  - [Summary.mp4](antigravity_scaffold_created/Summary.mp4)

### GitHub Copilot - VS Code Plugin

- `copilot_scaffold_created`
  - Created using GitHub Copilot VS Code plugin based on `scaffold`
  - [Summary.mp4](copilot_scaffold_created/Summary.mp4)

## OSS

Models sourced from `Hugging Face` e.g. `https://huggingface.co/unsloth/collections`.

```text
Q4_0 - Maximum speed and have limited VRAM, accepting lower quality
Q4_1 - Improvement over Q4_0 with minimal speed penalty
Q4_K_S - Solid default balancing speed, quality, and file size well
Q4_K_M - Better quality and can tolerate slightly slower inference
IQ4_NL - Quality is your priority and you're willing to accept slower speeds for the best 4-bit representation
UD-Q4_K_XL - Maximum fidelity and have plenty of time/resources for inference
```

### llama.cpp & OpenCode - CLI & VS Code Plugin

The tool use was excellent.
The `Svelte` scaffold failed.
I didn't try a scaffold based on `React and React Router`.

```shell
./build/bin/llama-server \
    -m models/gemma-4-E4B-it-UD-Q8_K_XL.gguf \
    --host 0.0.0.0 \
    --port 8080 \
    --temp 1.0 \
    --top-p 0.95 \
    --top-k 64 \
    -ngl 99
```

### llama.cpp & llama-vscode - VS Code Plugin

The tool use was buggy and the final app only got as far as generating the navigation.
The `Svelte` scaffold failed and a scaffold based on `React and React Router` needed to be used.

```shell
./build/bin/llama-server \
    -m models/Qwen3.5-9B-Q4_K_M.gguf \
    --host 0.0.0.0 \
    --port 8080 \
    --temp 0.6 \
    --top-p 0.95 \
    --top-k 20 \
    --min-p 0.0 \
    --presence-penalty 0 \
    -ngl 99
```

### Ollama & Continue - VS Code Plugin

Ollama & Continue VS Code plugin had good tool use but could not complete either a `Svelte` task or a `React and React Router` task.

```yaml
schema: v1
models:
  - name: Nomic Embed
    provider: ollama
    model: nomic-embed-text:latest
    roles:
      - embed
  - name: Gemma 4
    provider: ollama
    model: gemma4:e4b
    roles:
      - chat
      - edit
      - apply
    capabilities:
      - tool_use
    defaultCompletionOptions:
      temperature: 1.0
      topP: 0.95
      topK: 64
  - name: Qwen 2.5 Coder 7b
    provider: ollama
    model: qwen2.5-coder:7b
    roles:
      - chat
      - edit
      - apply
    capabilities:
      - tool_use
  - name: Qwen 3.5 9b
    provider: ollama
    model: qwen3.5:9b
    roles:
      - chat
      - edit
      - apply
    capabilities:
      - tool_use
    defaultCompletionOptions:
      temperature: 0.6
      topP: 0.95
      topK: 20
```
