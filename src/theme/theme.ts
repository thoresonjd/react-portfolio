import { createTheme, Theme } from '@mui/material/styles';
import { colors } from './colors';
import { Palette } from './palettes';

/** MUI needs real color values (not CSS variables), so its theme is rebuilt per palette */
export const createAppTheme = (palette: Palette): Theme => createTheme({
	palette: {
		mode: 'dark',
		primary: {
			main: palette.accent
		},
		background: {
			default: palette.background,
			paper: palette.background
		},
		text: {
			primary: colors.White
		}
	}
});
