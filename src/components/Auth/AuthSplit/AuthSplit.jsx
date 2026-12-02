import { Box } from '@mui/material';
import AuthBrandPanel from '../AuthBrandPanel/AuthBrandPanel';
import AuthLogo from '../AuthLogo/AuthLogo';

export default function AuthSplit({ brandTitle, brandDescription, children }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.paper' }}>
      {/* اليسار: ديسكتوب بس */}
      <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' } }}>
        <AuthBrandPanel title={brandTitle} description={brandDescription} />
      </Box>

      {/* اليمين: الفورم */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: { xs: 3, md: 5 } }}>
        {/* الشعار: موبايل بس */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, color: 'primary.dark' }}>
          <AuthLogo />
        </Box>

        {/* الفورم بالنص */}
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{ width: '100%', maxWidth: 400 }}>{children}</Box>
        </Box>
      </Box>
    </Box>
  );
}