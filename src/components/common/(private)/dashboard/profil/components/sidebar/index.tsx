'use client';

import { Link } from '@/i18n/navigation';

import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

import {
  MdTerrain,
  MdSettings,
  MdLogout,
  MdKeyboardArrowRight,
  MdAdd,
  MdExplore,
  MdClose,
} from 'react-icons/md';

import { IoMenuSharp } from 'react-icons/io5';

import { navigation } from './data/navigation.data';
import { useState } from 'react';

interface SideBarProps {
  activePath?: string;
}

export default function SideBar({
  activePath = '/dashboard/profil',
}: SideBarProps) {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      {/* MENU TOGGLE - TOP RIGHT */}
      {!openSidebar && (
        <IconButton
          onClick={() => setOpenSidebar(true)}
          sx={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 10001,
            width: 48,
            height: 48,
            bgcolor: '#102A35',
            color: '#FFF',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            '&:hover': {
              bgcolor: '#16836F',
            },
          }}
        >
          <IoMenuSharp size={24} />
        </IconButton>
      )}

      {/* SIDEBAR */}
      <Stack
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 270,
          minWidth: 270,
          height: '100dvh',
          boxSizing: 'border-box',
          bgcolor: '#102A35',
          color: '#FFF',
          px: 2.5,
          py: 3,
          overflowY: 'auto',
          scrollbarWidth: 'thin',
          scrollbarColor: '#31515A transparent',
          zIndex: 10000,

          transform: openSidebar ? 'translateX(0)' : 'translateX(-100%)',

          transition: 'transform 0.3s ease-in-out',
        }}
      >
        {/* CLOSE */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton
            onClick={() => setOpenSidebar(false)}
            sx={{
              color: '#FFF',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            <MdClose size={24} />
          </IconButton>
        </Box>

        {/* BRAND */}
        <Stack
          spacing={1.5}
          sx={{
            alignItems: 'center',
            flexDirection: 'row',
            px: 1,
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: '14px',
              bgcolor: '#16836F',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <MdTerrain size={25} color="#FFF" />
          </Box>

          <Typography
            sx={{ fontSize: 19, fontWeight: 900, letterSpacing: -0.6 }}
          >
            PARKI{' '}
            <Box component="span" sx={{ color: '#51C6A5' }}>
              TREK
            </Box>
          </Typography>
        </Stack>

        {/* NEW TREK */}
        <Button
          component={Link}
          href="/dashboard/treks/new"
          startIcon={<MdAdd size={20} />}
          onClick={() => setOpenSidebar(false)}
          sx={{
            mt: 4,
            py: 1.4,
            borderRadius: '13px',
            bgcolor: '#16836F',
            color: '#FFF',
            fontWeight: 800,
            textTransform: 'none',
            '&:hover': { bgcolor: '#1A9A82' },
          }}
        >
          Créer un nouveau trek
        </Button>

        {/* NAVIGATION */}
        <Stack spacing={3.5} sx={{ mt: 4 }}>
          {navigation.map((group) => (
            <Box key={group.title}>
              <Typography
                sx={{
                  px: 1.5,
                  mb: 1.5,
                  fontSize: 10,
                  fontWeight: 800,
                  color: '#77939B',
                  letterSpacing: 1.5,
                }}
              >
                {group.title}
              </Typography>

              <Stack spacing={0.6}>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePath === item.href;

                  return (
                    <Box
                      key={item.label}
                      component={Link}
                      href={item.href}
                      onClick={() => setOpenSidebar(false)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 1.5,
                        py: 1.35,
                        borderRadius: '11px',
                        color: active ? '#FFFFFF' : '#A8BBC0',
                        bgcolor: active
                          ? 'rgba(42,183,146,0.16)'
                          : 'transparent',
                        textDecoration: 'none',
                        borderLeft: active
                          ? '3px solid #42C5A0'
                          : '3px solid transparent',
                        transition: 'all .2s ease',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.07)',
                          color: '#FFF',
                        },
                      }}
                    >
                      <Icon
                        size={20}
                        color={active ? '#51D2AE' : 'currentColor'}
                      />

                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: active ? 800 : 500,
                          flex: 1,
                        }}
                      >
                        {item.label}
                      </Typography>

                      {active && (
                        <MdKeyboardArrowRight size={19} color="#51D2AE" />
                      )}
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          ))}
        </Stack>

        {/* INSPIRATION CARD */}
        <Box
          sx={{
            mt: 'auto',
            mb: 3,
            p: 2,
            borderRadius: '16px',
            background: 'linear-gradient(145deg, #194B4B, #173641)',
            border: '1px solid rgba(255,255,255,0.09)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              right: -15,
              top: -20,
              opacity: 0.12,
            }}
          >
            <MdExplore size={100} />
          </Box>

          <Typography
            sx={{
              fontSize: '16px',
              color: '#65D8B5',
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            L&apos;ESPRIT PARKI TREK
          </Typography>

          <Typography sx={{ fontSize: '16px', fontWeight: 800 }}>
            Chaque pas compte.
          </Typography>

          <Typography
            sx={{ fontSize: '16px', color: '#B5CDCD', lineHeight: 1.6 }}
          >
            Avancer à son rythme, repousser ses limites et sensibiliser.
          </Typography>
        </Box>

        {/* BOTTOM USER */}
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mb: 2 }} />

        <Stack
          spacing={1.3}
          sx={{
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          <Avatar
            sx={{
              width: 39,
              height: 39,
              bgcolor: '#D9EFE8',
              color: '#16836F',
              fontWeight: 800,
            }}
          >
            Y
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: '16px', fontWeight: 800 }}>
              Mon espace
            </Typography>

            <Typography sx={{ fontSize: '16px', color: '#9CB1B7' }}>
              Membre Parki Trek
            </Typography>
          </Box>

          <Box
            component={Link}
            href="/dashboard/settings"
            sx={{ color: '#A8BBC0', display: 'flex' }}
          >
            <MdSettings size={20} />
          </Box>

          <Box
            component={Link}
            href="/logout"
            sx={{ color: '#A8BBC0', display: 'flex' }}
          >
            <MdLogout size={19} />
          </Box>
        </Stack>
      </Stack>
    </>
  );
}
