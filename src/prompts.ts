import prompts from 'prompts';
import chalk from 'chalk';
import { validateProjectName } from './utils/helpers.js';

export interface UserInput {
    name: string;
    description: string;
    author: string;
    platforms: string[];
    category: string;
    includeExamples: boolean;
    license: string;
}

export interface CliOptions {
    template?: string;
    yes?: boolean;
    git?: boolean;
    install?: boolean;
}

const PLATFORMS = [
    { title: 'Cursor', value: 'cursor' },
    { title: 'Windsurf', value: 'windsurf' },
    { title: 'Claude', value: 'claude' },
    { title: 'GitHub Copilot', value: 'github-copilot' },
    { title: 'All platforms', value: 'all' },
];

const CATEGORIES = [
    { title: '🔨 Code Generation', value: 'code-generation' },
    { title: '🔍 Code Review', value: 'code-review' },
    { title: '🧪 Testing', value: 'testing' },
    { title: '📝 Documentation', value: 'documentation' },
    { title: '♻️ Refactoring', value: 'refactoring' },
    { title: '🐛 Debugging', value: 'debugging' },
    { title: '🏗️ Architecture', value: 'architecture' },
    { title: '🔒 Security', value: 'security' },
    { title: '⚡ Performance', value: 'performance' },
    { title: '📦 Other', value: 'other' },
];

const LICENSES = [
    { title: 'MIT', value: 'MIT' },
    { title: 'Apache 2.0', value: 'Apache-2.0' },
    { title: 'GPL 3.0', value: 'GPL-3.0' },
    { title: 'BSD 3-Clause', value: 'BSD-3-Clause' },
    { title: 'None', value: 'UNLICENSED' },
];

export async function collectUserInput(
    projectName: string | undefined,
    options: CliOptions
): Promise<UserInput> {
    // Handle cancellation
    const onCancel = () => {
        throw new Error('USER_CANCELLED');
    };

    // Use defaults if --yes flag is provided
    if (options.yes && projectName) {
        return {
            name: projectName,
            description: 'An Agent Skill for AI coding assistants',
            author: '',
            platforms: ['cursor', 'windsurf', 'claude'],
            category: 'other',
            includeExamples: true,
            license: 'MIT',
        };
    }

    console.log(chalk.blue('\n📋 Let\'s set up your Agent Skill!\n'));

    const questions: prompts.PromptObject[] = [];

    // Project name (only ask if not provided as argument)
    if (!projectName) {
        questions.push({
            type: 'text',
            name: 'name',
            message: 'What is your skill name?',
            initial: 'my-awesome-skill',
            validate: (value: string) => {
                const result = validateProjectName(value);
                return result.valid ? true : result.message || 'Invalid name';
            },
        });
    }

    // Description
    questions.push({
        type: 'text',
        name: 'description',
        message: 'Describe your skill in one sentence:',
        initial: 'An Agent Skill that helps with...',
    });

    // Author
    questions.push({
        type: 'text',
        name: 'author',
        message: 'Author name:',
        initial: '',
    });

    // Target platforms
    questions.push({
        type: 'multiselect',
        name: 'platforms',
        message: 'Select target platforms:',
        choices: PLATFORMS,
        min: 1,
        hint: '- Space to select. Return to submit',
        instructions: false,
    });

    // Category
    questions.push({
        type: 'select',
        name: 'category',
        message: 'Select skill category:',
        choices: CATEGORIES,
    });

    // Include examples
    questions.push({
        type: 'confirm',
        name: 'includeExamples',
        message: 'Include example prompts?',
        initial: true,
    });

    // License
    questions.push({
        type: 'select',
        name: 'license',
        message: 'Choose a license:',
        choices: LICENSES,
    });

    const answers = await prompts(questions, { onCancel });

    // Normalize platforms selection
    let platforms = answers.platforms || [];
    if (platforms.includes('all')) {
        platforms = ['cursor', 'windsurf', 'claude', 'github-copilot'];
    }

    return {
        name: projectName || answers.name,
        description: answers.description,
        author: answers.author,
        platforms,
        category: answers.category,
        includeExamples: answers.includeExamples,
        license: answers.license,
    };
}
