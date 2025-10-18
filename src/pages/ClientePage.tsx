// src/pages/ClientePage.tsx

import { useEffect, useState } from 'react';
import { DataGrid, type GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, Box, Alert, Typography 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

import { type Cliente, getClientes, createCliente, updateCliente, deleteCliente } from '../services/clienteApi';
import { ClienteForm } from '../components/ClienteForm'; 

import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const ClientePage = () => {
  // ... (Todos tus 'useState', 'fetchClientes', 'handle...', etc. se quedan igual) ...
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [clienteToEdit, setClienteToEdit] = useState<Cliente | null>(null);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await getClientes();
      setClientes(response.data || []); 
      setError(null);
    } catch (err) {
      setError('Error al cargar los clientes.');
      console.error(err);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleOpenModal = (cliente: Cliente | null = null) => {
    setClienteToEdit(cliente); 
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setClienteToEdit(null);
  };

  const handleSubmitForm = async (data: Cliente) => {
    try {
      if (clienteToEdit && clienteToEdit.id) {
        await updateCliente(clienteToEdit.id, data);
      } else {
        await createCliente(data);
      }
      fetchClientes(); 
      handleCloseModal(); 
    } catch (err) {
      setError('Error al guardar el cliente.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de que desea eliminar este cliente?')) {
      try {
        await deleteCliente(id);
        fetchClientes(); 
      } catch (err) {
        setError('Error al eliminar el cliente.');
      }
    }
  };

  const handleExportExcel = () => {
    const dataToExport = clientes.map(c => ({
      ID: c.id,
      Nombre: c.nombre,
      Apellido: c.apellido,
      Correo: c.correo,
      Teléfono: c.telefono,
      Dirección: c.direccion,
    }));
    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Clientes");
    XLSX.writeFile(wb, "listado_clientes.xlsx");
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();
    const columns = ["ID", "Nombre", "Apellido", "Correo", "Teléfono"];
    // CORRECCIÓN de 'undefined': Usamos '??' para dar un valor por defecto
    const rows = clientes.map(c => [
      c.id ?? '', 
      c.nombre ?? '',
      c.apellido ?? '',
      c.correo ?? '',
      c.telefono ?? ''
    ]);

    autoTable(doc, {
      head: [columns],
      body: rows,
    });
    doc.save("listado_clientes.pdf");
  };


  // CAMBIO: Definición de columnas con 'flex' y 'minWidth' para responsividad
  const columns: GridColDef[] = [
    // ID: Ancho fijo y pequeño
    { field: 'id', headerName: 'ID', width: 90 },
    
    // Nombre y Apellido: Flexibles, toman espacio proporcional
    { 
      field: 'nombre', 
      headerName: 'Nombre', 
      flex: 1, // 'flex: 1' permite que la columna crezca
      minWidth: 150 // Ancho mínimo para que no se colapse
    },
    { 
      field: 'apellido', 
      headerName: 'Apellido', 
      flex: 1,
      minWidth: 150 
    },
    
    // Correo: Más flexible (el doble que nombre)
    { 
      field: 'correo', 
      headerName: 'Correo', 
      flex: 2, 
      minWidth: 200 
    },
    { 
      field: 'telefono', 
      headerName: 'Teléfono', 
      flex: 1, 
      minWidth: 120 
    },
    
    // Acciones: Ancho fijo, alineado a la derecha
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Acciones',
      width: 100,
      headerAlign: 'center', // Alinea el título
      align: 'center',       // Alinea el contenido (iconos)
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Editar"
          onClick={() => handleOpenModal(params.row as Cliente)}
        />,
        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Eliminar"
          onClick={() => handleDelete(params.row.id as number)}
        />,
      ],
    },
  ];

  return (
    // CAMBIO: El 'Box' principal ahora solo define el ancho.
    // La altura se la daremos directamente al DataGrid.
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Gestión de Clientes
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => handleOpenModal(null)}
        >
          Nuevo Cliente
        </Button>
    
        <Button
          startIcon={<FileDownloadIcon />}
          variant="outlined"
          onClick={handleExportExcel}
          disabled={loading || clientes.length === 0}
        >
          Exportar Excel
        </Button>
    
        <Button
          startIcon={<PictureAsPdfIcon />}
          variant="outlined"
          color="secondary"
          onClick={handleExportPdf}
          disabled={loading || clientes.length === 0}
        >
          Exportar PDF
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* CAMBIO: Aplicamos la altura (height) directamente al DataGrid.
          Esto es crucial. Ahora el DataGrid sabe exactamente cuán alto
          debe ser y manejará sus propios scrollbars (vertical Y horizontal)
          internamente, sin mover la paginación. */}
      <DataGrid
        rows={clientes}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10, 20]}
        sx={{ height: 600 }} // <-- ESTE ES EL CAMBIO PRINCIPAL
        autoHeight={false} // Nos aseguramos que no intente ajustar su altura al contenido
      />

      {/* El modal no cambia */}
      <Dialog open={open} onClose={handleCloseModal}>
        <DialogTitle>{clienteToEdit ? 'Editar Cliente' : 'Crear Cliente'}</DialogTitle>
        <DialogContent>
          <ClienteForm
            onSubmit={handleSubmitForm}
            initialData={clienteToEdit}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancelar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};