import fs from 'fs/promises';
import path from 'path';
import ora from 'ora';
import chalk from 'chalk';
import { UserInput, CliOptions } from './prompts.js';
import { execAsync, fileExists } from './utils/helpers.js';

interface TemplateData extends UserInput {
    year: number;
    platformsList: string;
    tagsYaml: string;
    titleName: string;
}

function prepareTemplateData(input: UserInput): TemplateData {
    const platformsList = input.platforms.join(', ');

    // Generate tags based on category and platforms
    const tags = [input.category, ...input.platforms];
    const tagsYaml = tags.map(t => `  - ${t}`).join('\n');

    // Convert kebab-case to Title Case
    const titleName = input.name
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

    return {
        ...input,
        year: new Date().getFullYear(),
        platformsList,
        tagsYaml,
        titleName,
    };
}

function generateSkillMd(data: TemplateData): string {
    const platformsYaml = data.platforms.map(p => `  - ${p}`).join('\n');
    const examplesSection = data.includeExamples ? `
## Examples

Check the \`examples/\` directory for usage examples and demonstrations.
` : '';

    return `---
name: ${data.name}
description: ${data.description}
author: ${data.author}
version: 1.0.0
category: ${data.category}
platforms:
${platformsYaml}
tags:
${data.tagsYaml}
---

# ${data.titleName}

## Description

${data.description}

This skill is designed to work with AI coding assistants including ${data.platformsList}.

## Usage

### Installation

To use this skill, copy the contents of this repository to your project's skill directory:

**For Cursor:**
\`\`\`bash
cp -r . ~/.cursor/skills/${data.name}
\`\`\`

**For Windsurf:**
\`\`\`bash
cp -r . ~/.windsurf/skills/${data.name}
\`\`\`

**For Claude:**
Add the contents of \`prompts/main.md\` to your Claude project instructions.

### Quick Start

1. Install the skill using the method above
2. Start a new conversation with your AI assistant
3. The skill will automatically apply its behavior

## Prompts

This skill includes the following prompts:

| File | Description |
|------|-------------|
| \`prompts/main.md\` | Main prompt defining the skill behavior |
${examplesSection}
## Customization

Feel free to modify the prompts to better suit your needs. The skill is designed to be flexible and extensible.

---

## 🌐 Discover More Skills

This skill was created with [create-agent-skill](https://github.com/AuroraHuang22/create-agent-skill).

Browse more skills at **[agentskills.help](https://agentskills.help)** - The Open Directory for AI Agent Skills.
`;
}

function generateReadmeMd(data: TemplateData): string {
    const platformsList = data.platforms.map(p => `- ✅ ${p.charAt(0).toUpperCase() + p.slice(1)}`).join('\n');
    const examplesSection = data.includeExamples ? `
## 📚 Examples

Check the \`examples/\` directory for detailed usage examples:

- \`examples/example.md\` - Basic usage demonstration
` : '';

    return `# ${data.titleName}

> ${data.description}

[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-Available-brightgreen)](https://agentskills.help)
[![Platforms](https://img.shields.io/badge/Platforms-${data.platforms.join('%20%7C%20')}-blue)]()
[![License](https://img.shields.io/badge/License-${data.license}-yellow.svg)](LICENSE)

## ✨ Overview

${data.description}

This skill is designed to enhance your AI coding assistant experience.

### Supported Platforms

${platformsList}

## 📦 Installation

### Using npx (Recommended)

\`\`\`bash
# Install for Cursor
npx agentskills install ${data.name}

# Install for Windsurf  
npx agentskills install ${data.name} --platform windsurf
\`\`\`

### Manual Installation

1. Clone or download this repository
2. Copy the skill files to your AI assistant's skill directory

**For Cursor:**
\`\`\`bash
mkdir -p ~/.cursor/skills
cp -r . ~/.cursor/skills/${data.name}
\`\`\`

**For Windsurf:**
\`\`\`bash
mkdir -p ~/.windsurf/skills
cp -r . ~/.windsurf/skills/${data.name}
\`\`\`

**For Claude:**
Copy the contents of \`prompts/main.md\` to your Claude project instructions.

## 🚀 Usage

Once installed, the skill will automatically be available in your AI coding assistant.

### Quick Start

1. Open your AI coding assistant (Cursor, Windsurf, etc.)
2. Start a new conversation
3. The skill prompts will guide the AI's behavior

### Available Prompts

| Prompt | Description |
|--------|-------------|
| \`prompts/main.md\` | Main skill behavior prompt |
${examplesSection}
## 🔧 Customization

You can customize this skill by:

1. **Editing prompts**: Modify files in the \`prompts/\` directory
2. **Adding new prompts**: Create new \`.md\` files in \`prompts/\`
3. **Updating SKILL.md**: Adjust the skill metadata and configuration

## 📝 License

This project is licensed under the ${data.license} License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

---

## 📤 Publish Your Skill

Share your skill with the community! Submit it to the Agent Skills Directory:

👉 **[Submit to agentskills.help](https://agentskills.help/submit)**

Your skill will be discoverable by developers using Cursor, Windsurf, Claude, and more!

---

## 🌐 Discover More Skills

This skill was created with [create-agent-skill](https://github.com/AuroraHuang22/create-agent-skill).

Browse more skills at **[agentskills.help](https://agentskills.help)** - The Open Directory for AI Agent Skills.

---

<p align="center">
  Made with ❤️ by ${data.author || 'the community'}
</p>
`;
}

function generateMainPrompt(data: TemplateData): string {
    const categoryName = data.category.split('-').join(' ');

    return `# ${data.titleName} - Main Prompt

## Role Definition

You are an AI coding assistant enhanced with the **${data.name}** skill. Your primary focus is on ${categoryName}.

## Core Behavior

${data.description}

## Guidelines

### Do's ✅

1. Follow best practices for ${categoryName}
2. Provide clear explanations for your suggestions
3. Consider edge cases and error handling
4. Maintain code consistency with the existing codebase
5. Suggest improvements when appropriate

### Don'ts ❌

1. Don't make changes without explaining the reasoning
2. Don't ignore existing code patterns
3. Don't over-engineer simple solutions
4. Don't skip error handling

## Response Format

When responding, please structure your output as follows:

1. **Analysis**: Brief analysis of the request
2. **Approach**: Your recommended approach
3. **Implementation**: The actual code or changes
4. **Explanation**: Why this approach is recommended

## Example Interaction

**User**: Help me with [specific task related to ${categoryName}]

**Assistant**: 
1. I'll analyze the current situation...
2. My recommended approach is...
3. Here's the implementation:
   \`\`\`
   [code here]
   \`\`\`
4. This approach works because...

---

> 💡 **Tip**: You can customize this prompt to better match your specific needs. Feel free to add more context, examples, or constraints.

---

*This prompt is part of the [${data.name}](https://agentskills.help) skill.*
`;
}

function generateExample(data: TemplateData): string {
    const categoryName = data.category.split('-').join(' ');

    return `# Example: Using ${data.titleName}

This document provides examples of how to use this skill effectively.

## Example 1: Basic Usage

### Scenario
You want to use the skill for ${categoryName}.

### User Prompt
\`\`\`
Please help me with [your specific task here]
\`\`\`

### Expected AI Behavior
The AI will:
1. Analyze your request
2. Apply the skill's guidelines
3. Provide a structured response

### Sample Output
\`\`\`
[AI's response following the skill guidelines]
\`\`\`

## Example 2: Advanced Usage

### Scenario
A more complex use case involving multiple steps.

### User Prompt  
\`\`\`
I need help with a multi-step task:
1. First, I want to...
2. Then, I need to...
3. Finally, I should...
\`\`\`

### Expected AI Behavior
The AI will break down the problem and address each step systematically.

## Tips for Best Results

1. **Be Specific**: The more context you provide, the better the AI can assist
2. **Iterate**: Don't hesitate to ask follow-up questions
3. **Customize**: Modify the prompts to better fit your workflow
4. **Combine Skills**: This skill works well with other skills

## Troubleshooting

### If the AI doesn't follow the skill guidelines:
- Make sure the skill is properly installed
- Try explicitly mentioning the skill behavior you expect
- Check if there are conflicting instructions

### If you get unexpected results:
- Provide more context in your prompt
- Be more specific about your requirements
- Consider adjusting the skill prompts

---

> 📚 **Learn More**: Visit [agentskills.help](https://agentskills.help) for tutorials and best practices.
`;
}

function generateGitignore(): string {
    return `# Dependencies
node_modules/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Local files
.env
.env.local
*.local
`;
}

function generateLicense(data: TemplateData): string {
    const licenses: Record<string, string> = {
        'MIT': `MIT License

Copyright (c) ${data.year} ${data.author || 'the authors'}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,
        'Apache-2.0': `                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

Copyright ${data.year} ${data.author || 'the authors'}

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.`,
        'GPL-3.0': `                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

Copyright (C) ${data.year} ${data.author || 'the authors'}

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.`,
        'BSD-3-Clause': `BSD 3-Clause License

Copyright (c) ${data.year}, ${data.author || 'the authors'}

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.`,
        'UNLICENSED': `Copyright (c) ${data.year} ${data.author || 'the authors'}

All rights reserved.

This project is proprietary and confidential. No part of this project
may be reproduced, distributed, or transmitted in any form or by any means,
without the prior written permission of the author.`,
    };

    return licenses[data.license] || licenses['MIT'];
}

async function createDirectory(dirPath: string): Promise<void> {
    await fs.mkdir(dirPath, { recursive: true });
}

async function writeFile(filePath: string, content: string): Promise<void> {
    const dir = path.dirname(filePath);
    await createDirectory(dir);
    await fs.writeFile(filePath, content, 'utf-8');
}

export async function generateProject(
    input: UserInput,
    options: CliOptions
): Promise<void> {
    const projectPath = path.resolve(process.cwd(), input.name);
    const data = prepareTemplateData(input);

    // Check if directory already exists
    if (await fileExists(projectPath)) {
        console.error(chalk.red(`\n❌ Directory "${input.name}" already exists.`));
        process.exit(1);
    }

    const spinner = ora('Creating project structure...').start();

    try {
        // Create project directory
        await createDirectory(projectPath);

        // Generate and write files
        spinner.text = 'Generating SKILL.md...';
        await writeFile(path.join(projectPath, 'SKILL.md'), generateSkillMd(data));

        spinner.text = 'Generating README.md...';
        await writeFile(path.join(projectPath, 'README.md'), generateReadmeMd(data));

        spinner.text = 'Creating prompts directory...';
        await writeFile(path.join(projectPath, 'prompts', 'main.md'), generateMainPrompt(data));

        // Create examples if requested
        if (input.includeExamples) {
            spinner.text = 'Creating examples...';
            await writeFile(path.join(projectPath, 'examples', 'example.md'), generateExample(data));
        }

        spinner.text = 'Generating .gitignore...';
        await writeFile(path.join(projectPath, '.gitignore'), generateGitignore());

        spinner.text = 'Generating LICENSE...';
        await writeFile(path.join(projectPath, 'LICENSE'), generateLicense(data));

        // Initialize git repository
        if (options.git !== false) {
            spinner.text = 'Initializing git repository...';
            try {
                await execAsync('git init', { cwd: projectPath });
                await execAsync('git add .', { cwd: projectPath });
                await execAsync('git commit -m "Initial commit: Created with create-agent-skill"', {
                    cwd: projectPath
                });
            } catch {
                // Git initialization failed, but that's okay
            }
        }

        spinner.succeed('Project created successfully!');
    } catch (error) {
        spinner.fail('Failed to create project');
        throw error;
    }
}
