import { useEffect } from 'react';

// material-ui
import { Box, Button, Stack, Theme, useTheme } from '@mui/material';

// project imports
import { LocaleLink, useLocale, useT } from 'i18n';

// JSX types of <cp0x-site-menu>; the element itself is registered in the browser only (see below)
import type {} from '@cp0x/site-menu/react';

// Menu button styling as an object for reuse
const menuButtonStyle = (theme: Theme) => ({
  color: theme.palette.text.primary,
  fontWeight: 500,
  fontSize: '15px',
  textTransform: 'none',
  padding: '6px 16px',
  borderRadius: '8px',
  '&:hover': {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.main
  }
});

export default function MenuItems() {
  const theme = useTheme();
  const t = useT();
  const { locale } = useLocale();

  // <cp0x-site-menu> is the menu every cp0x site shares: cp0x, Permissionless Interfaces and the More panel.
  // Registered after hydration: the element marks itself with attributes the server-rendered markup does not have.
  useEffect(() => {
    void import('@cp0x/site-menu');
  }, []);

  // below md the MobileMenu button replaces these links; CSS decides, so the server-rendered header fits any width
  return (
    <Box
      component="nav"
      aria-label={t('header.siteMenu')}
      sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', alignSelf: 'stretch', ml: 3 }}
    >
      <Stack direction="row" spacing={1} sx={{ mr: 2 }}>
        <Button component={LocaleLink} to="/updates" sx={menuButtonStyle(theme)}>
          {t('header.updates')}
        </Button>
      </Stack>
      {/* Its panel hangs under the toolbar. mobile-below matches md: where this nav is hidden, MobileMenu takes over,
          so the element never draws a burger of its own. */}
      <cp0x-site-menu locale={locale} mobile-below={899} compact />
    </Box>
  );
}
