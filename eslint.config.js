import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

export default defineConfig(
	{ ignores: ['build/'] },
	{
		files: ['src/**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			eslintReact.configs['recommended-typescript']
		],
		languageOptions: {
			globals: globals.browser
		},
		plugins: {
			'@stylistic': stylistic
		},
		rules: {
			'@stylistic/indent': ['error', 'tab'],
			'@stylistic/quotes': ['error', 'single'],
			'@stylistic/semi': ['error', 'always'],
			'@stylistic/comma-dangle': ['error', 'never'],
			'@stylistic/no-trailing-spaces': 'error',
			'@stylistic/multiline-comment-style': ['error', 'starred-block'],
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-inferrable-types': 'off'
		}
	}
);
