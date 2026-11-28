import React, { useState } from 'react'
import { AppBar, Toolbar, Typography, Box, IconButton, Drawer, List, ListItemButton, ListItemText, useTheme, useMediaQuery } from '@mui/material'
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material'
import { Link, useLocation, useNavigate } from 'react-router-dom'

// The site is one page; nav items scroll to its sections.
const sections = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const handleDrawerToggle = () => {
    setMobileOpen((open) => !open)
  }

  // On the home page, scroll smoothly to the section (or the top). Elsewhere
  // (the 404 page), navigate home; App's ScrollToTop then jumps to the hash.
  // The mobile drawer locks page scrolling while open, so close it first.
  const goTo = (id: string | null) => (event: React.MouseEvent) => {
    event.preventDefault()
    const scroll = () => {
      if (location.pathname !== '/') {
        navigate(id ? `/#${id}` : '/')
      } else if (id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    if (mobileOpen) {
      setMobileOpen(false)
      window.setTimeout(scroll, theme.transitions.duration.leavingScreen + 50)
    } else {
      scroll()
    }
  }

  const drawer = (
    <Box sx={{ textAlign: 'center' }}>
      <IconButton
        aria-label="close menu"
        onClick={handleDrawerToggle}
        sx={{ position: 'absolute', right: 8, top: 8, color: 'text.primary' }}
      >
        <CloseIcon />
      </IconButton>
      <List sx={{ pt: 6 }}>
        {sections.map((section) => (
          <ListItemButton
            key={section.id}
            component="a"
            href={`/#${section.id}`}
            onClick={goTo(section.id)}
            sx={{ justifyContent: 'center', py: 1.5 }}
          >
            <ListItemText
              primary={section.label}
              primaryTypographyProps={{ sx: { textAlign: 'center', fontWeight: 500, color: 'text.primary' } }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )

  return (
    <>
      <AppBar position="fixed" color="default" enableColorOnDark>
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontFamily: 'Inter, sans-serif',
              fontSize: { xs: '16px', sm: '20px' },
              fontWeight: 700,
              letterSpacing: '-0.02em',
              minWidth: 0,
            }}
          >
            <Link to="/" onClick={goTo(null)} style={{ textDecoration: 'none', color: 'inherit' }}>
              Kevin Kuc
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, color: 'primary.light' }}>
                {' · Senior Applied Scientist'}
              </Box>
            </Link>
          </Typography>

          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open menu"
              aria-expanded={mobileOpen}
              edge="end"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box component="nav" aria-label="Sections" sx={{ display: 'flex', gap: 3, flexShrink: 0 }}>
              {sections.map((section) => (
                <Typography
                  key={section.id}
                  component="a"
                  href={`/#${section.id}`}
                  onClick={goTo(section.id)}
                  sx={{
                    color: 'text.primary',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 500,
                    '&:hover': { color: 'secondary.light' },
                  }}
                >
                  {section.label}
                </Typography>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  )
}

export default Header
