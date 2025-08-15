'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { Container, Box, TextField, Button, MenuItem, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student' });
  const router = useRouter();

  const submit = async () => {
    try {
      await api('/api/auth/register', { method:'POST', body: JSON.stringify(form) });
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={8} display="grid" gap={2}>
        <Typography variant="h5">Create account</Typography>
        <TextField label="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <TextField label="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <TextField label="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        <TextField select label="Role" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
          <MenuItem value="student">Student</MenuItem>
          <MenuItem value="teacher">Teacher</MenuItem>
        </TextField>
        <Button variant="contained" onClick={submit}>Register</Button>
      </Box>
    </Container>
  );
}

