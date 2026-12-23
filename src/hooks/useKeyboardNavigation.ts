import { useEffect, useCallback, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const slides = [
  '/title',
  '/problem',
  '/market',
  '/solution',
  '/testing',
  '/ycsb',
  '/market-analysis',
  '/market-analysis/trends-deep-dive',
  '/dataset-selection',
  '/dataset-selection/details',
  '/mongodb-preparation',
  '/postgresql-preparation',
  '/cassandra-preparation',
  '/test-environment',
  '/technical-implementation',
  '/technical-optimization',
  '/ycsb-configuration',
  '/automation',
  '/visualization',
  '/main-results',
  '/main-results/radar',
  '/scalability-delays',
  '/publications',
  '/recommendations',
  '/conclusion',
  '/goodbye'
];

// Matches both the page's own fullscreen (F key, button) and the browser's one (F11, menu).
// document.fullscreenElement knows only about the first.
const fullscreenQuery = window.matchMedia('(display-mode: fullscreen)');
const isAnyFullscreen = () => !!document.fullscreenElement || fullscreenQuery.matches;

const FULLSCREEN_HINT_MS = 3000;

export const useKeyboardNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();
  const [isHelpVisible, setIsHelpVisible] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(isAnyFullscreen);
  const [isFullscreenHintVisible, setIsFullscreenHintVisible] = useState(false);

  const getCurrentSlideIndex = useCallback(() => {
    // The router also matches '/problem/' and '/PROBLEM'; normalize so the keys keep working there
    const path = location.pathname.replace(/\/+$/, '').toLowerCase();
    return slides.indexOf(path);
  }, [location.pathname]);

  const navigateToSlide = useCallback((slideIndex: number) => {
    if (slideIndex >= 0 && slideIndex < slides.length) {
      navigate(slides[slideIndex]);
    }
  }, [navigate]);

  const toggleHelp = useCallback(() => {
    setIsHelpVisible(prev => !prev);
  }, []);

  const closeHelp = useCallback(() => {
    setIsHelpVisible(false);
  }, []);

  // Fullscreen functionality
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (fullscreenQuery.matches) {
        // The browser's own fullscreen: a page is not allowed to close it
        setIsFullscreenHintVisible(true);
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn('Fullscreen not supported or denied:', error);
    }
  }, []);

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(isAnyFullscreen());
      setIsFullscreenHintVisible(false);
    };

    handleFullscreenChange();
    fullscreenQuery.addEventListener('change', handleFullscreenChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      fullscreenQuery.removeEventListener('change', handleFullscreenChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (!isFullscreenHintVisible) return;
    const timer = window.setTimeout(() => setIsFullscreenHintVisible(false), FULLSCREEN_HINT_MS);
    return () => window.clearTimeout(timer);
  }, [isFullscreenHintVisible]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    // Prevent navigation if user is typing in an input field
    if (event.target && (event.target as HTMLElement).matches('input, textarea, [contenteditable]')) {
      return;
    }
    // Leave browser shortcuts alone: Ctrl+P (print), Ctrl+F (find), Alt+Left (back), Cmd+...
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const currentIndex = getCurrentSlideIndex();
    if (currentIndex === -1) return;

    switch (event.code) {
      case 'Space':
      case 'Enter':
      case 'ArrowRight':
        // Don't navigate if help is visible
        if (isHelpVisible) return;
        event.preventDefault();
        if (currentIndex < slides.length - 1) {
          navigateToSlide(currentIndex + 1);
        }
        break;
      case 'ArrowLeft':
        // Don't navigate if help is visible
        if (isHelpVisible) return;
        event.preventDefault();
        if (currentIndex > 0) {
          navigateToSlide(currentIndex - 1);
        }
        break;
      // P key for toggling print/color theme
      case 'KeyP':
        // Don't toggle theme if help is visible
        if (isHelpVisible) return;
        event.preventDefault();
        toggleTheme();
        break;
      // F key for fullscreen
      case 'KeyF':
        // Don't toggle fullscreen if help is visible
        if (isHelpVisible) return;
        event.preventDefault();
        toggleFullscreen();
        break;
      // F11: use the page's fullscreen instead of the browser's, so that the button and F can close it
      case 'F11':
        if (!document.fullscreenElement && fullscreenQuery.matches) return;
        event.preventDefault();
        if (!event.repeat) toggleFullscreen();
        break;
      // H key for help (avoiding Firefox Quick Find conflict with ?)
      case 'KeyH':
        event.preventDefault();
        toggleHelp();
        break;
      // Escape key to close help
      case 'Escape':
        if (isHelpVisible) {
          event.preventDefault();
          closeHelp();
        }
        break;
      // Number keys for direct slide navigation
      case 'Digit1':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(0); // Slide 1
        break;
      case 'Digit2':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(1); // Slide 2
        break;
      case 'Digit3':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(2); // Slide 3
        break;
      case 'Digit4':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(3); // Slide 4
        break;
      case 'Digit5':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(4); // Slide 5
        break;
      case 'Digit6':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(5); // Slide 6
        break;
      case 'Digit7':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(6); // Slide 7
        break;
      case 'Digit8':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(7); // Slide 8
        break;
      case 'Digit9':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(8); // Slide 9
        break;
      case 'Digit0':
        if (isHelpVisible) return;
        event.preventDefault();
        navigateToSlide(9); // Slide 10
        break;
    }
  }, [getCurrentSlideIndex, navigateToSlide, toggleTheme, toggleFullscreen, isHelpVisible, toggleHelp, closeHelp]);

  // Add keyboard event listeners
  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  return {
    currentSlideIndex: getCurrentSlideIndex(),
    totalSlides: slides.length,
    navigateToSlide,
    isHelpVisible,
    toggleHelp,
    closeHelp,
    isFullscreen,
    isFullscreenHintVisible,
    toggleFullscreen
  };
}; 