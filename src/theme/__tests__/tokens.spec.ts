// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC = resolve(__dirname, '../..');
const THEME_DIR = join(SRC, 'theme');
const COMPONENTS_DIR = join(SRC, 'components');

const themeCss = readdirSync(THEME_DIR)
  .filter((file) => file.endsWith('.css'))
  .map((file) => readFileSync(join(THEME_DIR, file), 'utf8'))
  .join('\n');

const definedTokens = new Set([...themeCss.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((match) => match[1]));

function tokenValue(name: string): string | undefined {
  return new RegExp(`${name}:\\s*([^;]+);`).exec(themeCss)?.[1]?.trim();
}

function passThroughSources(): { file: string; source: string }[] {
  return readdirSync(COMPONENTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(COMPONENTS_DIR, entry.name, 'passThroughOptions.ts'))
    .filter((file) => existsSync(file))
    .map((file) => ({ file, source: readFileSync(file, 'utf8') }));
}

const TOKEN_NAMESPACES: Record<string, string[]> = {
  bg: ['--color-'],
  ring: ['--color-'],
  outline: ['--color-'],
  border: ['--color-'],
  text: ['--color-', '--text-'],
  shadow: ['--shadow-'],
  h: ['--spacing-'],
  px: ['--spacing-'],
  py: ['--spacing-'],
  gap: ['--spacing-'],
};

const TOKEN_NAME = /^(button|input|badge|checkbox|toggle|notice|menu-item|background|border|text|ui|body|heading)-/;

describe('design tokens', () => {
  it('defines every token another token refers to', () => {
    const referenced = [...themeCss.matchAll(/var\((--[a-z0-9-]+)/g)].map((match) => match[1]);
    const missing = [...new Set(referenced)].filter((name) => !definedTokens.has(name as string));

    expect(missing).toEqual([]);
  });

  it('mirrors the Figma palette', () => {
    expect(tokenValue('--color-teal-500')).toBe('#3ed9cc');
    expect(tokenValue('--color-navy-900')).toBe('#08141e');
    expect(tokenValue('--color-gray-100')).toBe('#e8e8e9');
    expect(tokenValue('--color-red-500')).toBe('#ef4444');
    expect(tokenValue('--color-blue-500')).toBe('#2135cc');
    expect(tokenValue('--color-orange-500')).toBe('#f59e0b');
    expect(tokenValue('--color-green-500')).toBe('#10b981');
  });

  it('points semantic and button tokens at palette tokens, never at raw values', () => {
    expect(tokenValue('--color-border-default')).toBe('var(--color-gray-100)');
    expect(tokenValue('--color-background-canvas')).toBe('var(--color-navy-50)');
    expect(tokenValue('--color-text-muted')).toBe('var(--color-gray-500)');
    expect(tokenValue('--color-button-primary-bg-default')).toBe('var(--color-teal-500)');
    expect(tokenValue('--color-button-secondary-bg-default')).toBe('var(--color-navy-900)');
    expect(tokenValue('--color-button-soft-bg-default')).toBe('var(--color-gray-100)');
    expect(tokenValue('--color-button-ghost-fg-default-icon')).toBe('var(--color-navy-400)');
    expect(tokenValue('--color-button-danger-fg-default')).toBe('var(--color-red-500)');
  });

  it('defines the 46 button colour tokens', () => {
    const buttonColours = [...definedTokens].filter((name) => name.startsWith('--color-button-'));

    expect(buttonColours).toHaveLength(46);
  });

  it('defines every token a component class uses', () => {
    const missing: string[] = [];

    for (const { file, source } of passThroughSources()) {
      const classNames = [...source.matchAll(/'([^']*)'/g)].flatMap((match) => (match[1] as string).split(/\s+/));

      for (const className of classNames) {
        const utility = (className.split(':').pop() as string).replace(/\/\d+$/, '');
        const [, prefix, name] = /^([a-z]+)-(.+)$/.exec(utility) ?? [];
        const namespaces = prefix ? TOKEN_NAMESPACES[prefix] : undefined;

        if (!namespaces || !name || !TOKEN_NAME.test(name)) continue;
        if (!namespaces.some((namespace) => definedTokens.has(`${namespace}${name}`))) {
          missing.push(`${className} (${file.replace(SRC, 'src')})`);
        }
      }
    }

    expect(missing).toEqual([]);
  });
});
