import React from 'react'
import { Box, Container, Typography, Button, Stack } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { usePageMeta } from '../utils/usePageMeta'
import AboutSection from '../components/AboutSection'
import ProjectsSection from '../components/ProjectsSection'

const Home: React.FC = () => {
  const theme = useTheme()
  usePageMeta('/')
  const heroBackground = `linear-gradient(100deg, ${alpha(theme.palette.background.default, 0.92)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 48%, ${alpha(theme.palette.primary.main, 0.28)} 100%), url('/img/hero-bg.webp') center center / cover no-repeat`

  return (
    <Box sx={{ overflowX: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          background: heroBackground,
          position: 'relative',
          overflowX: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '80px',
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <Typography
            variant="h1"
            sx={{
              color: 'text.primary',
              mb: 4,
              fontSize: { xs: '30px', md: '48px' },
            }}
          >
            Senior Applied Scientist | LLMs, RAG, Computer Vision
          </Typography>
          <Typography
            variant="h6"
            component="p"
            sx={{
              color: 'text.primary',
              maxWidth: '80%',
              mx: 'auto',
              fontSize: { xs: '16px', md: '18px' },
            }}
          >
            I'm Kevin, a Senior Applied Scientist at a stealth NYC startup building production ML systems. Specializing in LLMs, GraphRAG, geospatial computer vision with SAM 3, and MCP tools. Former USMC Intelligence Officer. Active TS/SCI clearance. UC Berkeley MIDS.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, justifyContent: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              href="https://github.com/kkuc100"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub
            </Button>
            <Button
              variant="outlined"
              color="primary"
              sx={{
                color: 'primary.light',
                borderColor: 'primary.main',
                backgroundColor: alpha(theme.palette.background.default, 0.55),
                backdropFilter: 'blur(6px)',
                '&:hover': { backgroundColor: alpha(theme.palette.background.default, 0.75) },
              }}
              href="https://www.linkedin.com/in/kevinkuc"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </Button>
          </Stack>
        </Container>
      </Box>

      <AboutSection />

      <ProjectsSection />
    </Box>
  )
}

export default Home
