# create-agent-skill

> 🚀 Create Agent Skills with one command for Cursor, Windsurf, Claude and more

[![npm version](https://img.shields.io/npm/v/create-agent-skill.svg)](https://www.npmjs.com/package/create-agent-skill)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)

<p align="center">
  <img src="https://agentskills.help/og-image.png" alt="create-agent-skill" width="600">
</p>

## ✨ Features

- 📦 **One Command Setup** - Create a fully configured Agent Skill project instantly
- 🎯 **Multiple Platforms** - Support for Cursor, Windsurf, Claude, GitHub Copilot
- 📝 **Interactive CLI** - Guided prompts for easy configuration
- 🏗️ **Best Practices** - Generated projects follow established conventions
- 🔧 **Customizable** - Templates designed for easy modification

## 🚀 Quick Start

```bash
npx create-agent-skill my-awesome-skill
```

That's it! The CLI will guide you through the setup process.

## 📖 Usage

### Interactive Mode (Recommended)

```bash
npx create-agent-skill my-skill-name
```

You'll be prompted for:
- **Skill name** - The name of your skill
- **Description** - Brief description of what your skill does
- **Author** - Your name or organization
- **Platforms** - Target AI assistants (Cursor, Windsurf, Claude, etc.)
- **Category** - Type of skill (Code Generation, Code Review, Testing, etc.)
- **License** - Open source license

### Quick Mode

Skip prompts with default values:

```bash
npx create-agent-skill my-skill-name --yes
```

### Options

| Option | Description |
|--------|-------------|
| `--yes`, `-y` | Skip prompts and use defaults |
| `--no-git` | Skip git initialization |
| `--template <name>` | Use a specific template |
| `--version`, `-v` | Show version number |
| `--help`, `-h` | Show help |

## 📁 Generated Project Structure

```
my-awesome-skill/
├── SKILL.md              # Core skill configuration (YAML + Markdown)
├── README.md             # Project documentation
├── prompts/              # AI prompts directory
│   └── main.md           # Main skill prompt
├── examples/             # Usage examples (optional)
│   └── example.md        # Example interactions
├── .gitignore           
└── LICENSE               # Your chosen license
```

### SKILL.md Format

The generated `SKILL.md` follows the standard Agent Skill format:

```yaml
---
name: my-awesome-skill
description: A skill that helps with code review
author: John Doe
version: 1.0.0
category: code-review
platforms:
  - cursor
  - windsurf
  - claude
tags:
  - code-review
  - best-practices
---

# My Awesome Skill

## Description
Your skill description here...

## Usage
How to use this skill...
```

## 🎯 Supported Platforms

| Platform | Status |
|----------|--------|
| Cursor | ✅ Supported |
| Windsurf | ✅ Supported |
| Claude | ✅ Supported |
| GitHub Copilot | ✅ Supported |

## 📂 Skill Categories

- 🔨 **Code Generation** - Generate code from descriptions
- 🔍 **Code Review** - Automated code review and suggestions
- 🧪 **Testing** - Generate and improve tests
- 📝 **Documentation** - Generate docs and comments
- ♻️ **Refactoring** - Code improvement suggestions
- 🐛 **Debugging** - Help identify and fix bugs
- 🏗️ **Architecture** - Design pattern guidance
- 🔒 **Security** - Security best practices
- ⚡ **Performance** - Performance optimization

## 📤 Publish Your Skill

Once you've created your skill, submit it to the Agent Skills Directory to reach thousands of AI coding enthusiasts:

👉 **[Submit to agentskills.help](https://agentskills.help/submit)**

Your skill will be discoverable by developers using Cursor, Windsurf, Claude, and more!

## 🤝 Contributing

We love contributions! Here's how you can help:

1. **Report Bugs** - [Open an issue](https://github.com/AuroraHuang22/create-agent-skill/issues)
2. **Suggest Features** - [Start a discussion](https://github.com/AuroraHuang22/create-agent-skill/discussions)
3. **Submit PRs** - Fork, create a branch, and submit a pull request

### Development

```bash
# Clone the repository
git clone https://github.com/AuroraHuang22/create-agent-skill.git
cd create-agent-skill

# Install dependencies
npm install

# Build
npm run build

# Run locally
npm start -- my-test-skill
```

## 📄 License

MIT © [agentskills.help](https://agentskills.help)

---

## 🌐 Discover More Skills

Browse hundreds of Agent Skills at **[agentskills.help](https://agentskills.help)** - The Open Directory for AI Agent Skills.

<p align="center">
  <a href="https://agentskills.help">
    <img src="https://img.shields.io/badge/Browse%20Skills-agentskills.help-blue?style=for-the-badge" alt="Browse Skills">
  </a>
</p>

---

<p align="center">
  Made with ❤️ for the AI coding community
</p>
