import { Button, TextField, Container, Box, Typography, CssBaseline, Paper } from '@mui/material';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    login();
    navigate('/'); // Redirige al dashboard
  };

  return (
    // Contenedor principal que ocupa toda la pantalla y centra su contenido
    <Container 
      component="main" 
      maxWidth={false} // Ocupa todo el ancho
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh', // 100% de la altura de la ventana
        backgroundColor: (theme) => 
          theme.palette.mode === 'dark' ? '#121212' : '#f0f2f5', // Un fondo suave
      }}
    >
      {/* CssBaseline arregla los estilos base y el modo oscuro/claro */}
      <CssBaseline />

      {/* Paper crea el efecto de "tarjeta" elevada */}
      <Paper 
        elevation={6} 
        sx={{
          padding: 4, // Espaciado interno
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: '400px', // Ancho máximo del formulario
        }}
      >
        <Typography component="h1" variant="h5">
          Iniciar Sesión
        </Typography>
        <Box 
          component="form" 
          onSubmit={handleSubmit} 
          sx={{ mt: 1, width: '100%' }} // El formulario ocupa todo el ancho de la tarjeta
        >
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo Electrónico"
            name="email"
            autoComplete="email"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Contraseña"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Acceder
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};