import { Command } from 'commander';
import chalk from 'chalk';
import { collectUserInput } from './prompts.js';
import { generateProject } from './generator.js';
import { validateProjectName, getVersion } from './utils/helpers.js';

const banner = `
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║       ${chalk.cyan.bold('create-agent-skill')}                                      ║
║       ${chalk.gray('Create Agent Skills for AI Coding Assistants')}               ║
║                                                                   ║
║       ${chalk.blue('https://agentskills.help')}                                  ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
`;

export async function run(): Promise<void> {
    const program = new Command();

    program
        .name('create-agent-skill')
        .description('Create Agent Skills with one command for Cursor, Windsurf, Claude and more')
        .version(getVersion())
        .argument('[project-name]', 'Name of the skill project')
        .option('-t, --template <template>', 'Use a specific template (default, minimal)')
        .option('-y, --yes', 'Skip prompts and use defaults')
        .option('--no-git', 'Skip git initialization')
        .option('--no-install', 'Skip npm install')
        .action(async (projectName: string | undefined, options) => {
            console.log(banner);

            // Validate project name if provided
            if (projectName) {
                const validation = validateProjectName(projectName);
                if (!validation.valid) {
                    console.error(chalk.red(`\n❌ Invalid project name: ${validation.message}`));
                    process.exit(1);
                }
            }

            try {
                // Collect user input through interactive prompts
                const answers = await collectUserInput(projectName, options);

                // Generate the project
                await generateProject(answers, options);

                // Success message
                console.log('');
                console.log(chalk.green.bold('✨ Success!') + ' Created ' + chalk.cyan(answers.name));
                console.log('');
                console.log('Next steps:');
                console.log(chalk.gray('  1.') + ' cd ' + chalk.cyan(answers.name));
                console.log(chalk.gray('  2.') + ' Edit ' + chalk.yellow('SKILL.md') + ' to customize your skill');
                console.log(chalk.gray('  3.') + ' Add prompts to the ' + chalk.yellow('prompts/') + ' directory');
                console.log('');
                console.log(chalk.blue.bold('📤 Ready to share your skill?'));
                console.log('   Submit it to ' + chalk.underline('https://agentskills.help/submit'));
                console.log('');
                console.log(chalk.gray('Happy coding! 🚀'));
            } catch (error) {
                if ((error as Error).message === 'USER_CANCELLED') {
                    console.log(chalk.yellow('\n👋 Cancelled. See you next time!'));
                    process.exit(0);
                }
                throw error;
            }
        });

    program.parse();
}
