import { Stack, styled } from '@mui/material';
import type { StackProps } from '@mui/material';

export const FileExplorerContainer = styled(Stack)<StackProps>(() => ({
  background:
    'radial-gradient(circle at 65% 0%, rgba(65, 94, 77, 0.12), transparent 35%), #061015',
  flexDirection: 'row',
  minHeight: '100vh',
  width: '100vw',
}));

export const ContentContainer = styled(Stack)(({ theme }) => ({
  padding: '24px 16px',
  width: '100vw',
  [theme.breakpoints.up('md')]: {
    padding: '38px 48px',
  },
}));

export const FolderExplorerContainer = styled(Stack)<StackProps>(
  ({ theme }) => ({
    border: '4px solid #FFF',
    borderRadius: '25px',
    boxShadow:
      'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
    width: '100%',
    margin: '0 auto',
    padding: '20px',
    [theme.breakpoints.up('md')]: {
      padding: '50px',
    },
  }),
);
