import fs from 'fs/promises';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const execAsync = promisify(exec);

export interface ValidationResult {
    valid: boolean;
    message?: string;
}

/**
 * Validate project name according to npm naming conventions
 */
export function validateProjectName(name: string): ValidationResult {
    if (!name || name.trim().length === 0) {
        return { valid: false, message: 'Project name cannot be empty' };
    }

    // Check length
    if (name.length > 214) {
        return { valid: false, message: 'Project name must be less than 214 characters' };
    }

    // Check for valid npm package name
    const validNameRegex = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/;
    if (!validNameRegex.test(name)) {
        return {
            valid: false,
            message: 'Project name must be lowercase and can only contain letters, numbers, hyphens, and underscores',
        };
    }

    // Check for reserved names
    const reservedNames = ['node_modules', '.git', 'package', 'npm'];
    if (reservedNames.includes(name.toLowerCase())) {
        return { valid: false, message: `"${name}" is a reserved name` };
    }

    return { valid: true };
}

/**
 * Check if a file or directory exists
 */
export async function fileExists(filePath: string): Promise<boolean> {
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
}

/**
 * Get the package version from package.json
 */
export function getVersion(): string {
    try {
        // Try multiple paths to find package.json
        const possiblePaths = [
            path.join(__dirname, '..', '..', 'package.json'),
            path.join(__dirname, '..', 'package.json'),
        ];

        for (const p of possiblePaths) {
            try {
                // Use require for sync loading during CLI startup
                const pkg = require(p);
                return pkg.version || '1.0.0';
            } catch {
                continue;
            }
        }
        return '1.0.0';
    } catch {
        return '1.0.0';
    }
}

/**
 * Convert a string to kebab-case
 */
export function toKebabCase(str: string): string {
    return str
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .toLowerCase();
}

/**
 * Convert a string to title case
 */
export function toTitleCase(str: string): string {
    return str
        .split(/[-_\s]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

/**
 * Get current year
 */
export function getCurrentYear(): number {
    return new Date().getFullYear();
}
