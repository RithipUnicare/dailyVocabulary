import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Base dimensions (design was made for iPhone 11)
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

// Scale functions
export const scale = (size: number) => (width / guidelineBaseWidth) * size;
export const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
export const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

// Percentage-based dimensions
export const wp = (percentage: number) => {
    return (width * percentage) / 100;
};

export const hp = (percentage: number) => {
    return (height * percentage) / 100;
};

// Get screen dimensions
export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

// Responsive font sizes
export const FontSize = {
    small: moderateScale(12),
    medium: moderateScale(14),
    regular: moderateScale(16),
    large: moderateScale(18),
    extraLarge: moderateScale(24),
    huge: moderateScale(32),
};

// Responsive spacing
export const Spacing = {
    tiny: moderateScale(4),
    small: moderateScale(8),
    medium: moderateScale(12),
    regular: moderateScale(16),
    large: moderateScale(24),
    extraLarge: moderateScale(32),
    huge: moderateScale(48),
};
