import { TextField, Button, Box } from '@mui/material';
import { useForm, type SubmitHandler, Controller } from 'react-hook-form';
import type { Cliente } from '../services/clienteApi';

// Simple validación (para una mejor validación, usa Yup o Zod)
const defaultValues: Cliente = {
  nombre: '',
  apellido: '',
  direccion: '',
  correo: '',
  telefono: '',
};

interface ClienteFormProps {
  onSubmit: SubmitHandler<Cliente>;
  initialData?: Cliente | null;
}

export const ClienteForm = ({ onSubmit, initialData }: ClienteFormProps) => {
  const { control, handleSubmit, reset } = useForm<Cliente>({
    defaultValues: initialData || defaultValues,
    // Resetea el formulario si initialData cambia (al editar)
    values: initialData || defaultValues,
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: 400, pt: 1 }}
    >
      <Controller
        name="nombre"
        control={control}
        rules={{ required: 'El nombre es requerido' }}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            label="Nombre"
            variant="outlined"
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="apellido"
        control={control}
        rules={{ required: 'El apellido es requerido' }}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            label="Apellido"
            variant="outlined"
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="correo"
        control={control}
        rules={{ required: 'El correo es requerido', pattern: /^\S+@\S+$/i }}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            label="Correo"
            type="email"
            variant="outlined"
            error={!!fieldState.error}
            helperText={fieldState.error ? 'Correo inválido' : ''}
          />
        )}
      />
      <Controller
        name="direccion"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Dirección" variant="outlined" />
        )}
      />
      <Controller
        name="telefono"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Teléfono" variant="outlined" />
        )}
      />

      <Button type="submit" variant="contained" color="primary">
        Guardar
      </Button>
    </Box>
  );
};